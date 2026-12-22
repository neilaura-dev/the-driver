/* adegan.js — adegan The Driver 100% vektor Kanvas 2D: langit sesuai jam, ruko, pemandangan tema & ikon kota, interior kos/rumah, karakter, motor, dan mobil vektor dengan roda berputar. */
(function (g) {
  'use strict';
  var cv, cx, W = 360, H = 640, dpr = 1;
  var anim = { rolling: 0, pantulKedai: 0, pantulBarista: 0, kedip: 0, motor: [], tMotor: 0, pejalan: [], tPejalan: 0, angkat: 0, teks: [], cup: [] };
  var ruko = [];
  function hashNama(teks) {
    var h = 0, s = String(teks || '');
    for (var i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0;
    return h;
  }
  function pilihKunciChar(nama, gender, usia, peran) {
    var nm = String(nama || '').trim().toLowerCase();
    var cw = gender === 'cowok';
    if ((usia != null && usia < 12) || (peran === 'anak' && (usia == null || usia < 12))) return cw ? 'anak-cowok' : 'anak-cewek';
    if (usia != null && usia < 20) return cw ? 'remaja-cowok' : 'remaja-cewek';
    return (cw ? 'cowok-' : 'cewek-') + (hashNama(nm || (cw ? 'c' : 'p')) % 6);
  }
  var genderPemain = 'cewek';
  var IMG_CACHE = {};
  function muatImg(src) {
    if (!src || typeof Image === 'undefined') return null;
    var im = IMG_CACHE[src];
    if (im) return (im.complete && im.naturalWidth > 0) ? im : null;
    im = new Image();
    im.decoding = 'async';
    im.src = src;
    IMG_CACHE[src] = im;
    return null;
  }
  function gambarBgCover(im, tw, th) {
    if (!im || !im.naturalWidth || !im.naturalHeight) return false;
    var iw = im.naturalWidth, ih = im.naturalHeight;
    var sc = Math.max(tw / iw, th / ih);
    var dw = iw * sc, dh = ih * sc;
    var dx = (tw - dw) * 0.5, dy = (th - dh) * 0.5;
    cx.drawImage(im, dx, dy, dw, dh);
    return true;
  }
  /* State gerakan hidup penghuni rumah (jalan-jalan santai, berhenti, balik badan, berkedip) */
  var wargaRumah = {};
  function gerakWargaRumah(kunci, xAwal, xMin, xMax, dt) {
    var w = wargaRumah[kunci];
    if (!w) {
      w = { x: xAwal, tx: xAwal, yOff: 0, tyOff: 0, arah: 1, tunggu: 2200 + (hashNama(kunci) % 2400), jalan: false };
      wargaRumah[kunci] = w;
    }
    var d = Math.max(1, Math.min(60, dt || 16));
    if (w.jalan) {
      var dx = w.tx - w.x, dy = w.tyOff - w.yOff;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2.2) {
        w.x = w.tx; w.yOff = w.tyOff; w.jalan = false;
        w.tunggu = 3600 + Math.random() * 4400;
      } else {
        var spd = 0.036 * d;
        w.x += (dx / dist) * Math.min(dist, spd);
        w.yOff += (dy / dist) * Math.min(dist, spd);
        if (Math.abs(dx) > 1.5) w.arah = dx >= 0 ? 1 : -1;
      }
    } else {
      w.tunggu -= d;
      if (w.tunggu <= 0) {
        w.tx = xMin + Math.random() * Math.max(20, xMax - xMin);
        w.tyOff = -5 + Math.random() * 14;
        if (Math.abs(w.tx - w.x) > 18) {
          w.jalan = true;
          w.arah = w.tx >= w.x ? 1 : -1;
        } else {
          w.tunggu = 2600 + Math.random() * 2500;
        }
      }
    }
    return w;
  }
  function gambarPotretAi() { return false; }
  function gambarKarakterPenuh() { return false; }
  function imChar() { return null; }
  function imCharFull() { return null; }
  function imPemain() { return null; }
  function imPasangan() { return null; }

  /* angka acak tetap supaya ruko dan jendela selalu sama */
  function acak(seed) { var x = Math.sin(seed * 999.13) * 43758.5453; return x - Math.floor(x); }

  function siapkanRuko() {
    ruko = [];
    if (typeof cacheRukoKey !== 'undefined') cacheRukoKey = '';
    var warna = ['#c9b394', '#9fb8a6', '#d4a27a', '#a9b3c8', '#c7a3a0', '#b7c09a'];
    var papan = ['#d9443a', '#2f6fb0', '#f2a516', '#2f8f5b', '#7a4fa0'];
    var x = -20, i = 0;
    while (x < W + 20) {
      var w = 72 + Math.floor(acak(i + 1) * 34), tinggi = 150 + Math.floor(acak(i + 7) * 90), lantai = tinggi > 205 ? 3 : 2;
      ruko.push({ x: x, w: w, h: tinggi, lantai: lantai, warna: warna[i % warna.length], papan: papan[Math.floor(acak(i + 3) * papan.length)], seed: i * 17 });
      x += w + 2; i++;
    }
  }

  var texAspalHD = null, texTanahHD = null, texTrotoarHD = null;
  var texAwanCumulus = [], texAwanCirrus = [], _awanTintCache = {}, _awanTintKeys = [];
  function siapkanTeksturAwanHD() {
    if (texAwanCumulus.length || typeof document === 'undefined' || !document.createElement) return;
    try {
      /* P701: 5 awan cumulus volumetrik fotorealistis (tanpa lingkaran kartun!) */
      for (var ci = 0; ci < 5; ci++) {
        var cw = 320, ch = 128;
        var cvC = document.createElement('canvas'); cvC.width = cw; cvC.height = ch;
        var gc = cvC.getContext && cvC.getContext('2d');
        if (!gc) continue;
        var sd = ci * 97 + 19;
        /* Lapisan dasar lembut & bayangan bawah awan */
        var puffs = [];
        var nP = 26 + (ci % 3) * 6;
        for (var k = 0; k < nP; k++) {
          var u = (k / Math.max(1, nP - 1)) * 2 - 1; /* -1..1 */
          var arch = Math.max(0.12, 1 - u * u * 0.92);
          var px = cw * 0.5 + u * (cw * 0.34) + (acak(sd + k * 7) - 0.5) * 34;
          var py = ch * 0.68 - arch * (ch * (0.28 + acak(sd + k * 11) * 0.22)) + (acak(sd + k * 13) - 0.5) * 14;
          var rx = (22 + arch * 34) * (0.75 + acak(sd + k * 17) * 0.55);
          var ry = rx * (0.46 + acak(sd + k * 23) * 0.24);
          puffs.push({ x: px, y: py, rx: rx, ry: ry, top: (ch * 0.72 - py) / (ch * 0.55) });
        }
        /* Sort bawah-ke-atas agar puncak awan terang menumpuk lembut di atas dasar berbayang */
        puffs.sort(function (a, b) { return b.y - a.y; });
        for (var pi = 0; pi < puffs.length; pi++) {
          var pf = puffs[pi];
          var topF = Math.max(0, Math.min(1, pf.top));
          var shade = Math.round(174 + topF * 78);
          var shadeB = Math.round(188 + topF * 66);
          gc.save();
          gc.translate(pf.x, pf.y);
          gc.scale(1, pf.ry / Math.max(1, pf.rx));
          var gP = gc.createRadialGradient(0, -pf.rx * 0.22, pf.rx * 0.08, 0, 0, pf.rx);
          gP.addColorStop(0, 'rgba(' + Math.min(255, shade + 12) + ',' + Math.min(255, shade + 12) + ',' + Math.min(255, shadeB + 8) + ',0.38)');
          gP.addColorStop(0.52, 'rgba(' + shade + ',' + shade + ',' + shadeB + ',0.24)');
          gP.addColorStop(1, 'rgba(' + shade + ',' + shade + ',' + shadeB + ',0)');
          gc.fillStyle = gP;
          gc.beginPath(); gc.arc(0, 0, pf.rx, 0, Math.PI * 2); gc.fill();
          gc.restore();
        }
        /* Dasar awan datar atmosferik lembut (cloud base condensation level) */
        gc.globalCompositeOperation = 'source-atop';
        var gBase = gc.createLinearGradient(0, ch * 0.14, 0, ch * 0.90);
        gBase.addColorStop(0, 'rgba(255,254,250,0.42)');
        gBase.addColorStop(0.52, 'rgba(232,240,248,0.12)');
        gBase.addColorStop(0.84, 'rgba(130,148,172,0.44)');
        gBase.addColorStop(1, 'rgba(108,126,152,0.56)');
        gc.fillStyle = gBase; gc.fillRect(0, 0, cw, ch);
        gc.globalCompositeOperation = 'source-over';
        texAwanCumulus.push(cvC);
      }
      /* 3 awan cirrus tinggi berserat halus seperti sapuan kuas atmosfer */
      for (var ri = 0; ri < 3; ri++) {
        var rw = 360, rh = 56;
        var cvR = document.createElement('canvas'); cvR.width = rw; cvR.height = rh;
        var grc = cvR.getContext && cvR.getContext('2d');
        if (!grc) continue;
        var sdr = ri * 61 + 7;
        for (var st = 0; st < 16; st++) {
          var sx = 40 + acak(sdr + st * 5) * (rw - 80);
          var sy = 16 + acak(sdr + st * 9) * (rh - 32);
          var srx = 46 + acak(sdr + st * 13) * 62;
          var sry = 3.5 + acak(sdr + st * 17) * 5.5;
          grc.save(); grc.translate(sx, sy); grc.rotate((acak(sdr + st * 19) - 0.5) * 0.14); grc.scale(1, sry / srx);
          var gSr = grc.createRadialGradient(0, 0, 2, 0, 0, srx);
          gSr.addColorStop(0, 'rgba(255,255,255,0.22)');
          gSr.addColorStop(0.55, 'rgba(240,247,255,0.10)');
          gSr.addColorStop(1, 'rgba(240,247,255,0)');
          grc.fillStyle = gSr; grc.beginPath(); grc.arc(0, 0, srx, 0, Math.PI * 2); grc.fill();
          grc.restore();
        }
        texAwanCirrus.push(cvR);
      }
    } catch (eAw) {}
  }
  function ambilAwanTint(tipe, idx, cTop, cBot) {
    var src = tipe === 'cirrus' ? texAwanCirrus[idx % texAwanCirrus.length] : texAwanCumulus[idx % texAwanCumulus.length];
    if (!src) return null;
    /* Kuantisasi warna ke kelipatan 12 agar cache tetap hemat & transisi halus */
    var q = function (v) { return Math.round(v / 12) * 12; };
    var rt = q(cTop[0]), gt = q(cTop[1]), bt = q(cTop[2]);
    var rb = q(cBot[0]), gb = q(cBot[1]), bb = q(cBot[2]);
    var key = tipe + '|' + (idx % 5) + '|' + rt + ',' + gt + ',' + bt + '|' + rb + ',' + gb + ',' + bb;
    if (_awanTintCache[key]) return _awanTintCache[key];
    var cvT = document.createElement('canvas'); cvT.width = src.width; cvT.height = src.height;
    var gT = cvT.getContext && cvT.getContext('2d');
    if (!gT) return src;
    gT.drawImage(src, 0, 0);
    gT.globalCompositeOperation = 'source-atop';
    var grT = gT.createLinearGradient(0, src.height * 0.12, 0, src.height * 0.88);
    grT.addColorStop(0, 'rgba(' + rt + ',' + gt + ',' + bt + ',0.78)');
    grT.addColorStop(1, 'rgba(' + rb + ',' + gb + ',' + bb + ',0.84)');
    gT.fillStyle = grT; gT.fillRect(0, 0, src.width, src.height);
    gT.globalCompositeOperation = 'source-over';
    if (_awanTintKeys.length >= 48) { delete _awanTintCache[_awanTintKeys.shift()]; }
    _awanTintKeys.push(key); _awanTintCache[key] = cvT;
    return cvT;
  }
  function siapkanTeksturHD() {
    siapkanTeksturAwanHD();
    if (texAspalHD || typeof document === 'undefined' || !document.createElement) return;
    try {
      /* P701: Tekstur aspal HD 320x160 realistis: butiran agregat basalt/granit, alur ban karet gelap 2 lajur & retak tar tipis */
      var aw = 320, ah = 160;
      var ca = document.createElement('canvas'); ca.width = aw; ca.height = ah;
      var ga = ca.getContext && ca.getContext('2d');
      if (ga && typeof ga.createImageData === 'function') {
        var im = ga.createImageData(aw, ah);
        for (var y = 0; y < ah; y++) {
          var yf = y / ah;
          /* Alur ban karet gelap alami di tiap lajur (atas: 0.16 & 0.34, bawah: 0.64 & 0.84) */
          var rut = Math.exp(-Math.pow((yf - 0.17) / 0.055, 2))
            + Math.exp(-Math.pow((yf - 0.35) / 0.055, 2))
            + Math.exp(-Math.pow((yf - 0.64) / 0.058, 2))
            + Math.exp(-Math.pow((yf - 0.83) / 0.058, 2));
          var rutDark = Math.min(1, rut) * 26;
          for (var x = 0; x < aw; x++) {
            var idxP = (y * aw + x) * 4;
            var r1 = acak((y * 331 + x * 17) * 0.17 + 3.1);
            var r2 = acak((Math.floor(y / 2) * 197 + Math.floor(x / 2) * 29) * 0.23 + 11.7);
            var grit = r1 * 0.65 + r2 * 0.35;
            var v = grit < 0.16 ? 18 : grit > 0.88 ? 205 : (62 + Math.floor(grit * 66));
            v = Math.max(8, Math.min(230, Math.round(v - rutDark)));
            /* Sedikit nuansa hangat granit agar tidak abu-abu digital mati */
            im.data[idxP] = Math.min(255, v + (grit > 0.78 ? 6 : 0));
            im.data[idxP + 1] = v;
            im.data[idxP + 2] = Math.max(0, v - (grit > 0.78 ? 2 : -4));
            im.data[idxP + 3] = (grit < 0.16 || grit > 0.88) ? 54 : (26 + Math.round(Math.min(1, rut) * 28));
          }
        }
        ga.putImageData(im, 0, 0);
        /* Alur ban karet halus memanjang */
        [0.17, 0.35, 0.64, 0.83].forEach(function (ry) {
          var gR = ga.createLinearGradient(0, ah * (ry - 0.06), 0, ah * (ry + 0.06));
          gR.addColorStop(0, 'rgba(8,11,16,0)');
          gR.addColorStop(0.5, 'rgba(8,11,16,0.16)');
          gR.addColorStop(1, 'rgba(8,11,16,0)');
          ga.fillStyle = gR; ga.fillRect(0, ah * (ry - 0.06), aw, ah * 0.12);
        });
        /* Retakan aspal tipis tersegel tar */
        ga.strokeStyle = 'rgba(10,13,18,0.42)'; ga.lineWidth = 0.85;
        ga.beginPath();
        ga.moveTo(22, 26); ga.lineTo(48, 38); ga.lineTo(66, 33); ga.lineTo(84, 52);
        ga.moveTo(48, 38); ga.lineTo(54, 62);
        ga.moveTo(192, 96); ga.lineTo(224, 112); ga.lineTo(256, 104); ga.lineTo(278, 128);
        ga.moveTo(224, 112); ga.lineTo(214, 136);
        ga.stroke();
        texAspalHD = ca;
      }
      /* Tekstur trotoar beton berbutir realistis 240x48 */
      var ctr = document.createElement('canvas'); ctr.width = 240; ctr.height = 48;
      var gtr = ctr.getContext && ctr.getContext('2d');
      if (gtr && typeof gtr.createImageData === 'function') {
        var imtr = gtr.createImageData(240, 48);
        for (var kt = 0; kt < imtr.data.length; kt += 4) {
          var rtr = acak(kt * 0.17 + 29);
          var vt = 135 + Math.floor(rtr * 62);
          imtr.data[kt] = vt + 4; imtr.data[kt + 1] = vt + 1; imtr.data[kt + 2] = vt - 6;
          imtr.data[kt + 3] = (rtr < 0.2 || rtr > 0.82) ? 44 : 22;
        }
        gtr.putImageData(imtr, 0, 0);
        gtr.strokeStyle = 'rgba(28,32,38,0.28)'; gtr.lineWidth = 1;
        for (var sxT = 48; sxT < 240; sxT += 48) {
          gtr.beginPath(); gtr.moveTo(sxT, 0); gtr.lineTo(sxT, 48); gtr.stroke();
          gtr.strokeStyle = 'rgba(255,255,255,0.16)'; gtr.beginPath(); gtr.moveTo(sxT + 1, 0); gtr.lineTo(sxT + 1, 48); gtr.stroke();
          gtr.strokeStyle = 'rgba(28,32,38,0.28)';
        }
        texTrotoarHD = ctr;
      }
      var ct = document.createElement('canvas'); ct.width = 320; ct.height = 160;
      var gt = ct.getContext && ct.getContext('2d');
      if (gt && typeof gt.createImageData === 'function') {
        var imt = gt.createImageData(320, 160);
        for (var j = 0; j < imt.data.length; j += 4) {
          var rt = acak(j * 0.19 + 41);
          imt.data[j] = rt < 0.25 ? 54 : rt > 0.82 ? 174 : 118;
          imt.data[j + 1] = rt < 0.25 ? 32 : rt > 0.82 ? 118 : 72;
          imt.data[j + 2] = rt < 0.25 ? 16 : rt > 0.82 ? 68 : 38;
          imt.data[j + 3] = (rt < 0.2 || rt > 0.82) ? 58 : 28;
        }
        gt.putImageData(imt, 0, 0);
        texTanahHD = ct;
      }
    } catch (eTex) {}
  }

  function init(canvas) {
    cv = canvas;
    try { cx = cv.getContext('2d', { alpha: false }) || cv.getContext('2d'); }
    catch (eCtx) { cx = cv.getContext('2d'); }
    ukur(); siapkanRuko(); siapkanTeksturHD(); window.addEventListener('resize', ukur);
  }
  function skalaKanvas() {
    if (cv.width > cv.height && cv.height > 0) {
      return { f: cv.height / H, ox: 0 };
    }
    return { f: cv.width / W, ox: 0 };
  }
  function setSkala(dy) {
    var sk = skalaKanvas();
    cx.setTransform(sk.f, 0, 0, sk.f, 0, (dy || 0) * sk.f);
    return sk;
  }
  function ukur() {
    var r = cv.getBoundingClientRect();
    var cw = cv.clientWidth || r.width;
    var ch = cv.clientHeight || r.height;
    /* P410/P857: resolusi tajam HD — ikut dpr layar (maks 2) dengan batas piksel seimbang agar sprite/jalan/teks tetap ringan & jernih */
    var dprPerangkat = window.devicePixelRatio || 1;
    dpr = Math.min(dprPerangkat, 2);
    var batasPx = 1800000, luas = Math.max(1, cw * ch);
    if (luas * dpr * dpr > batasPx) dpr = Math.max(1, Math.sqrt(batasPx / luas));
    dpr = Math.min(dpr, Math.max(1, dprPerangkat));
    cv.width = Math.max(1, Math.round(cw * dpr)); cv.height = Math.max(1, Math.round(ch * dpr));
    if (cv.width > cv.height && cv.height > 0) {
      H = 480;
      W = Math.max(560, Math.round(cv.width / (cv.height / H)));
    } else {
      W = 360;
      H = ch / Math.max(1, cw) * W;
    }
    siapkanRuko();
  }

  /* ---------- warna langit & astronomi matahari 100% realistis (berbasis elevasi sudut matahari nyata dari lintang & tanggal) ---------- */
  var KF = [[0, '#0b1430', '#1c2a55'], [300, '#101b3d', '#2b3a6b'], [345, '#3d4f8f', '#f0a37f'], [390, '#79b7e6', '#f6d1a8'],
    [480, '#5fb2ea', '#bfe4f6'], [900, '#5aaee6', '#c6e8f5'], [1005, '#6c9fd6', '#f6c58c'], [1065, '#4a4f8e', '#f08a63'],
    [1110, '#1d2550', '#5a3f6e'], [1170, '#0e1736', '#1d2b55'], [1440, '#0b1430', '#1c2a55']];
  /* P694: Tabel warna langit fisik berdasarkan elevasi matahari asli (derajat -18°..+75°)
     - Malam kutub (<-6°): gelap berbintang / biru kutub redup
     - Senja sipil / arktik (-6°..0°): biru gelap keunguan, matahari tidak nampak di atas cakrawala
     - Matahari sangat rendah (0°..14°, mis. Jerman/Eropa Utara musim dingin atau Greenland): cahaya miring lembut & langit pucat dingin (bukan siang tropis terang!)
     - Matahari sedang-tinggi (35°..75°, mis. musim panas atau khatulistiwa): biru cerah terang */
  var KF_ALT = [
    [-18, '#081028', '#152246'],
    [-10, '#0f1b3d', '#233564'],
    [-4,  '#1e2e5d', '#544673'],
    [-0.8,'#34477d', '#d98964'],
    [2.5, '#4f6fa3', '#ebb282'],
    [8,   '#648ec0', '#e5c8a6'],
    [16,  '#6999ca', '#cfe0ef'],
    [28,  '#5ea8df', '#c6e4f4'],
    [45,  '#55ace6', '#c0e5f6'],
    [75,  '#45a0e5', '#b9e3f8']
  ];
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function campur(a, b, t) { var A = hex(a), B = hex(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(A[i] + (B[i] - A[i]) * t); }).join(',') + ')'; }
  var _matAktif = null;
  function elevasiMatahariDeg(m, matOpt) {
    var mat = matOpt || _matAktif;
    var mm = ((m % 1440) + 1440) % 1440;
    if (!mat || mat.lat == null || mat.decl == null) {
      /* Fallback khatulistiwa (0° lintang, 0° deklinasi) */
      var hFb = ((mm - 720) / 4) * (Math.PI / 180);
      return Math.asin(Math.max(-1, Math.min(1, Math.cos(hFb)))) * (180 / Math.PI);
    }
    var RAD = Math.PI / 180;
    var latR = mat.lat * RAD, declR = mat.decl * RAD;
    var noon = mat.noon != null ? mat.noon : 720;
    var H = ((mm - noon) / 4) * RAD;
    var sinA = Math.sin(latR) * Math.sin(declR) + Math.cos(latR) * Math.cos(declR) * Math.cos(H);
    return Math.asin(Math.max(-1, Math.min(1, sinA))) / RAD;
  }
  function mSolar(m, matOpt) {
    var mat = matOpt || _matAktif;
    if (!mat) return m;
    var alt = elevasiMatahariDeg(m, mat);
    if (alt <= -12) return 60;
    if (alt >= 35) return 720;
    return Math.round(300 + ((alt + 12) / 47) * 420);
  }
  function sedangSenja(m, matOpt) {
    var alt = elevasiMatahariDeg(m, matOpt);
    return alt >= -5.5 && alt <= 11.5;
  }
  function langit(m) {
    var alt = elevasiMatahariDeg(m, _matAktif);
    if (alt <= KF_ALT[0][0]) return [KF_ALT[0][1], KF_ALT[0][2]];
    var last = KF_ALT[KF_ALT.length - 1];
    if (alt >= last[0]) return [last[1], last[2]];
    for (var i = 0; i < KF_ALT.length - 1; i++) {
      if (alt >= KF_ALT[i][0] && alt <= KF_ALT[i + 1][0]) {
        var t = (alt - KF_ALT[i][0]) / (KF_ALT[i + 1][0] - KF_ALT[i][0]);
        return [campur(KF_ALT[i][1], KF_ALT[i + 1][1], t), campur(KF_ALT[i][2], KF_ALT[i + 1][2], t)];
      }
    }
    return [KF_ALT[0][1], KF_ALT[0][2]];
  }
  function gelap(m, matOpt) {
    /* P694: Kegelapan & intensitas pencahayaan 100% mengikuti sudut elevasi matahari nyata!
       - Polar night (mis. Svalbard/Tromsø/Greenland Utara Des): alt < 0° sepanjang 24 jam → gelap/remang kutub seharian, lampu & sorot aktif!
       - Musim dingin lintang menengah (mis. Jerman Des–Feb, alt maks ~14°–24°): tidak pernah seterang siang khatulistiwa, tetap terasa redup & miring!
       - Midnight sun (Kutub musim panas): alt rendah di tengah malam (~3°–11°) → remang keemasan (bukan siang terik & bukan malam gelap!). */
    var alt = elevasiMatahariDeg(m, matOpt);
    if (alt <= -12) return 1;
    if (alt <= -6) return 0.80 + ((-6 - alt) / 6) * 0.20;
    if (alt <= 0) return 0.46 + ((0 - alt) / 6) * 0.34;
    if (alt < 34) return 0.46 * Math.pow(1 - alt / 34, 1.45);
    return 0;
  }

  /* ---------- bentuk dasar ---------- */
  function kotak(x, y, w, h, warna) { cx.fillStyle = warna; cx.fillRect(x, y, w, h); }
  function bulat(x, y, r, warna) { cx.fillStyle = warna; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); }
  function kotakBulat(x, y, w, h, r, warna) {
    cx.fillStyle = warna; cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r);
    cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); cx.fill();
  }

  /* P680: State atmosfer 100% smooth (EMA berbasis dt) & helper astronomi matahari/senja agar semua transisi alam, cuaca, musim, & bioma mulus tanpa patah */
  var _atmSmooth = {
    init: false, gp: 0, mendung: 0, awan: 0.28, hujan: 0, senjaF: 0,
    gurun: 0, dingin: 0, salju: 0, gugur: 0, semi: 0, panas: 0, desa: 0,
    fgRgb: [226, 240, 252], bahuRgb: [122, 126, 132], rumputRgb: [61, 90, 50],
    sunDir: 0, suhuC: 27
  };
  function lerpN(a, b, k) { return a + (b - a) * k; }
  function lerpRgb3(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rgbStr3(c) { return Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]); }
  function faktorSenjaAstronomi(m, s) {
    var mat = (s && s.matahari) || _matAktif;
    var alt = elevasiMatahariDeg(m, mat);
    /* P694: Puncak golden-hour terjadi ketika matahari rendah di dekat cakrawala (-4°..+14°); nol saat malam gelap / polar night dalam */
    if (alt <= -5.5 || alt >= 18) return 0;
    if (alt < 2) return Math.max(0, (alt + 5.5) / 7.5);
    return Math.max(0, 1 - (alt - 2) / 16);
  }
  function posisiMatahariAstronomi(m, s) {
    var matS = (s && s.matahari) || _matAktif;
    var altDeg = elevasiMatahariDeg(m, matS);
    /* P694: Matahari hanya muncul jika benar-benar di atas cakrawala (altDeg > -0.833° karena refraksi atmosfer).
       Tinggi matahari proporsional langsung dengan sin(altDeg) TANPA batas minimal palsu!
       - Jerman Des (alt maks 14°): matahari tetap rendah dekat cakrawala (y ≈ 0.37H), tak pernah di atas kepala.
       - Greenland Nuuk Des (alt maks 2.4°): matahari nyaris menyentuh cakrawala (y ≈ 0.45H).
       - Svalbard / Tromsø / Ilulissat Des (alt < -0.833°): siang = false sepanjang 24 jam (Malam Kutub asli!). */
    var siang = altDeg > -0.833;
    if (!siang) return { siang: false, p: 0.5, elev: 0, altDeg: altDeg, x: W * 0.5, y: H * 0.48, dir: 0 };
    var elev = Math.max(0, Math.min(1, Math.sin(Math.max(0, altDeg) * Math.PI / 180)));
    var tbS = matS ? matS.terbit : 360, tnS = matS ? matS.terbenam : 1080;
    var noon = (matS && matS.noon != null) ? matS.noon : 720;
    var mm = ((m % 1440) + 1440) % 1440;
    var p;
    if (matS && matS.midnightSun) {
      /* Sweep horizontal kontinu sepanjang 24 jam pada Midnight Sun: titik terendah di pinggir, puncak noon di tengah */
      var diffN = ((mm - noon + 720) % 1440 + 1440) % 1440; /* 0 di tengah malam solar, 720 di solar noon */
      p = diffN / 1440;
    } else {
      p = (mm - tbS) / Math.max(30, tnS - tbS);
    }
    var pc = Math.max(0, Math.min(1, p));
    return { siang: true, p: pc, elev: elev, altDeg: altDeg, x: 24 + pc * (W - 48), y: H * 0.465 - elev * H * 0.375, dir: (pc - 0.5) * 2 };
  }
  function updateAtmSmooth(s, dt) {
    var m = ((s && s.menit) || 600) % 1440;
    var cw = s && s.cuacaInfo;
    var su = infoSuasanaDunia(s);
    var tGp = gelap(m);
    var tMend = cw ? (cw.mendung || 0) : ((s && s.hujan > 0) ? 0.65 : 0);
    var tAwan = cw ? (cw.awan != null ? cw.awan : 0.3) : 0.28;
    var tHuj = cw ? (cw.hujan || 0) : ((s && s.hujan) || 0);
    var tSenja = faktorSenjaAstronomi(m, s);
    var tGurun = su.iklim === 'gurun' ? 1 : 0;
    var tDingin = su.musimKode === 'dingin' ? 1 : 0;
    var tSalju = su.saljuLapis ? 1 : 0;
    var tGugur = (su.musimKode === 'gugur' && su.iklim !== 'asean') ? 1 : 0;
    var tSemi = su.musimKode === 'semi' ? 1 : 0;
    var tPanas = (su.musimKode === 'panas' && su.iklim !== 'asean') ? 1 : 0;
    var tDesa = (su.isDesa || (bioCur.kota < 0.35 && bioCur.tol < 0.25 && bioCur.laut < 0.45)) ? 1 : 0;
    var sunP = posisiMatahariAstronomi(m, s);
    var tSunDir = sunP.siang ? sunP.dir : 0;
    var tFg = tGp > 0.45 ? [28, 40, 62]
      : tGurun > 0.5 ? [245, 210, 152]
      : tDingin > 0.5 ? [224, 236, 248]
      : tGugur > 0.5 ? [240, 210, 174]
      : tSemi > 0.5 ? [250, 228, 238]
      : [226, 240, 252];
    if (tSenja > 0.08 && tGp < 0.65) {
      var sf = tSenja * (1 - tMend * 0.65) * 0.42;
      tFg = lerpRgb3(tFg, [252, 184, 126], sf);
    }
    var tBahu = tSalju > 0.5 ? (tGp > 0.45 ? [148, 163, 184] : [232, 241, 248])
      : tGurun > 0.5 ? (tGp > 0.45 ? [110, 86, 56] : [217, 179, 124])
      : tGugur > 0.5 ? (tGp > 0.45 ? [77, 58, 34] : [168, 125, 66])
      : bioCur.shoulder;
    var tRmp = tSalju > 0.5 ? (tGp > 0.45 ? [100, 116, 139] : [220, 230, 240])
      : tGurun > 0.5 ? (tGp > 0.45 ? [74, 56, 34] : [194, 156, 100])
      : tGugur > 0.5 ? (tGp > 0.45 ? [53, 38, 20] : [133, 90, 38])
      : (tGp > 0.45 ? [25, 38, 27] : (tHuj > 0 ? [36, 53, 33] : [61, 90, 50]));
    var k = !_atmSmooth.init ? 1 : (1 - Math.exp(-Math.max(1, dt || 16) * 0.0028));
    var kDesa = !_atmSmooth.init ? 1 : (1 - Math.exp(-Math.max(1, dt || 16) * 0.0042));
    _atmSmooth.init = true;
    _atmSmooth.gp = lerpN(_atmSmooth.gp, tGp, k);
    _atmSmooth.mendung = lerpN(_atmSmooth.mendung, tMend, k);
    _atmSmooth.awan = lerpN(_atmSmooth.awan, tAwan, k);
    _atmSmooth.hujan = lerpN(_atmSmooth.hujan, tHuj, k);
    _atmSmooth.senjaF = lerpN(_atmSmooth.senjaF, tSenja, k);
    _atmSmooth.gurun = lerpN(_atmSmooth.gurun, tGurun, k);
    _atmSmooth.dingin = lerpN(_atmSmooth.dingin, tDingin, k);
    _atmSmooth.salju = lerpN(_atmSmooth.salju, tSalju, k);
    _atmSmooth.gugur = lerpN(_atmSmooth.gugur, tGugur, k);
    _atmSmooth.semi = lerpN(_atmSmooth.semi, tSemi, k);
    _atmSmooth.panas = lerpN(_atmSmooth.panas, tPanas, k);
    _atmSmooth.desa = lerpN(_atmSmooth.desa, tDesa, kDesa);
    _atmSmooth.sunDir = lerpN(_atmSmooth.sunDir, tSunDir, k);
    _atmSmooth.suhuC = lerpN(_atmSmooth.suhuC, su.suhuC != null ? su.suhuC : 27, k);
    _atmSmooth.fgRgb = lerpRgb3(_atmSmooth.fgRgb, tFg, k);
    _atmSmooth.bahuRgb = lerpRgb3(_atmSmooth.bahuRgb, tBahu, k);
    _atmSmooth.rumputRgb = lerpRgb3(_atmSmooth.rumputRgb, tRmp, k);
    return _atmSmooth;
  }

  /* Awan realistis vektor berlapis: interpolasi warna 100% halus siang↔senja↔mendung↔malam (tanpa lompatan!) */
  function gambarAwanLangit(m, t, cw) {
    var awan = _atmSmooth.init ? _atmSmooth.awan : (cw ? (cw.awan != null ? cw.awan : 0.3) : 0.25);
    var mendung = _atmSmooth.init ? _atmSmooth.mendung : (cw ? (cw.mendung || 0) : 0);
    var angin = cw ? (cw.angin || 0.15) : 0.15;
    var gp = _atmSmooth.init ? _atmSmooth.gp : gelap(m);
    var senjaF = _atmSmooth.init ? _atmSmooth.senjaF : faktorSenjaAstronomi(m, null);
    /* Blend warna stratus & awan secara kontinu antara siang, golden hour, mendung, dan malam */
    var cTop = lerpRgb3([205, 228, 244], [218, 162, 138], senjaF * 0.85);
    cTop = lerpRgb3(cTop, [72, 84, 102], Math.min(1, mendung * 1.15));
    cTop = lerpRgb3(cTop, [18, 26, 46], Math.min(1, gp * 1.15));
    var cMid = lerpRgb3([222, 238, 248], [244, 192, 152], senjaF * 0.85);
    cMid = lerpRgb3(cMid, [116, 128, 144], Math.min(1, mendung * 1.15));
    cMid = lerpRgb3(cMid, [28, 38, 62], Math.min(1, gp * 1.15));
    /* 1. Lapisan langit mendung / stratus halus di latar agar awan bergerak menyatu dengan langit */
    if (awan > 0.16 || mendung > 0.12) {
      var grStr = cx.createLinearGradient(0, 0, 0, H * 0.56);
      var aTop = Math.min(0.72, mendung * 0.56 + awan * 0.12) * (0.68 + 0.32 * Math.max(gp, mendung));
      var aMid = Math.min(0.45, mendung * 0.34 + awan * 0.08) * (0.62 + 0.38 * Math.max(gp, mendung));
      grStr.addColorStop(0, 'rgba(' + rgbStr3(cTop) + ',' + aTop.toFixed(3) + ')');
      grStr.addColorStop(0.65, 'rgba(' + rgbStr3(cMid) + ',' + aMid.toFixed(3) + ')');
      grStr.addColorStop(1, 'rgba(' + rgbStr3(cMid) + ',0)');
      cx.fillStyle = grStr;
      cx.fillRect(0, 0, W, H * 0.58);
    }
    /* 2. Awan cirrus tinggi berserat halus (pre-baked volumetrik, nol lingkaran kartun!) */
    siapkanTeksturAwanHD();
    var cJ = lerpRgb3([236, 245, 254], [252, 208, 174], senjaF * 0.92);
    cJ = lerpRgb3(cJ, [126, 138, 154], Math.min(1, mendung * 1.1));
    cJ = lerpRgb3(cJ, [42, 56, 86], Math.min(1, gp * 1.15));
    var nJauh = Math.max(2, Math.round(2 + awan * 3));
    for (var cj = 0; cj < nJauh; cj++) {
      var sj = cj * 43 + 11;
      var xj = (((acak(sj) * (W + 320) + t * (0.0014 + angin * 0.006)) % (W + 340)) - 170);
      var yj = 14 + acak(sj + 2) * (H * 0.20);
      var wj = 165 + acak(sj + 4) * 125 + mendung * 40;
      var hj = wj * 0.16;
      var spCir = ambilAwanTint('cirrus', cj, cJ, cJ);
      if (spCir) {
        cx.save(); cx.globalAlpha = Math.min(0.62, (0.28 + awan * 0.24) * (1 - gp * 0.45));
        cx.drawImage(spCir, xj - wj * 0.5, yj - hj * 0.5, wj, hj);
        cx.restore();
      }
    }
    /* 3. Awan cumulus / cumulonimbus volumetrik fotorealistis dengan pencahayaan puncak matahari & dasar berbayang */
    var cFTBase = lerpRgb3([250, 252, 255], [255, 214, 174], senjaF * 0.95);
    cFTBase = lerpRgb3(cFTBase, [56, 68, 98], Math.min(1, gp * 1.15));
    var cFBBase = lerpRgb3([186, 208, 228], [198, 146, 138], senjaF * 0.95);
    cFBBase = lerpRgb3(cFBBase, [30, 40, 66], Math.min(1, gp * 1.15));
    var nAwan = Math.max(3, Math.round(3 + awan * 5));
    var spd = 0.0032 + angin * 0.018;
    for (var ci = 0; ci < nAwan; ci++) {
      var seed = ci * 31 + 7;
      var cx0 = (((acak(seed) * (W + 260) + t * spd * (0.62 + (ci % 3) * 0.22)) % (W + 280)) - 140);
      var cy0 = 36 + acak(seed + 3) * (H * 0.22) + (ci % 2) * 10;
      var sk = 0.58 + acak(seed + 5) * 0.54 + mendung * 0.26;
      var gelapW = Math.min(1, mendung * ((cw && cw.kode === 'sebagian_mendung' && ci % 2 !== 0) ? 0.45 : 1.15));
      var cFT = lerpRgb3(cFTBase, [Math.max(28, 128 - mendung * 44 - gp * 44), Math.max(32, 136 - mendung * 45 - gp * 44), Math.max(42, 150 - mendung * 40 - gp * 38)], gelapW);
      var cFB = lerpRgb3(cFBBase, [Math.max(20, cFT[0] - 36), Math.max(24, cFT[1] - 34), Math.max(34, cFT[2] - 28)], gelapW);
      var aC = lerpN(Math.min(0.88, 0.52 + awan * 0.30), 0.36, gp) * (1 - gelapW * 0.10) + gelapW * Math.min(0.88, 0.48 + mendung * 0.34) * 0.28;
      var spCum = ambilAwanTint('cumulus', ci, cFT, cFB);
      if (spCum) {
        var dwC = 225 * sk, dhC = 90 * sk * (0.86 + gelapW * 0.16);
        cx.save(); cx.globalAlpha = Math.min(0.92, aC);
        if (ci % 2 === 1) {
          cx.translate(cx0, cy0); cx.scale(-1, 1);
          cx.drawImage(spCum, -dwC * 0.5, -dhC * 0.5, dwC, dhC);
        } else {
          cx.drawImage(spCum, cx0 - dwC * 0.5, cy0 - dhC * 0.5, dwC, dhC);
        }
        cx.restore();
      }
    }
  }
  /* Pengaruh atmosfer mendung/awan tebal pada seluruh latar kota/desa agar pencahayaan dunia terasa nyata & menyatu */
  function gambarAtmosferCuaca(s) {
    if (!s || s.hbAnim || s.kerjaAnim || s.posisi === 'kos') return;
    var cw = s.cuacaInfo;
    var mendung = _atmSmooth.init ? _atmSmooth.mendung : (cw ? (cw.mendung || 0) : 0);
    var m = (s.menit || 480) % 1440;
    var senjaF = _atmSmooth.init ? _atmSmooth.senjaF : faktorSenjaAstronomi(m, s);
    cx.save();
    cx.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0);
    /* 1. Volumetric Golden-Hour Sunbeams sinkron astronomi & smooth 100% */
    if (mendung < 0.65 && senjaF > 0.04) {
      var sunA = posisiMatahariAstronomi(m, s);
      var aBeam = senjaF * Math.max(0, 1 - mendung * 1.4) * 0.14;
      if (aBeam > 0.008 && sunA.siang) {
        var sx = sunA.x, sy = Math.max(10, sunA.y), dirX = sunA.dir < 0 ? 180 : -180;
        for (var b = 0; b < 3; b++) {
          var grB = cx.createLinearGradient(sx, sy, sx + dirX + b * 45, H * 0.72);
          grB.addColorStop(0, 'rgba(255,226,158,' + aBeam.toFixed(3) + ')');
          grB.addColorStop(1, 'rgba(255,215,130,0)');
          cx.fillStyle = grB;
          cx.beginPath();
          cx.moveTo(sx, sy);
          cx.lineTo(sx + dirX * 1.25 + b * 65, H * 0.74);
          cx.lineTo(sx + dirX * 0.82 + b * 65, H * 0.74);
          cx.closePath(); cx.fill();
        }
      }
    }
    /* 2. Atmosfer mendung realistis dengan ramp halus dari 0 (tanpa lompatan di ambang 0.25) */
    if (mendung > 0.08) {
      var mRamp = Math.min(1, (mendung - 0.08) / 0.92);
      var grAtm = cx.createLinearGradient(0, 0, 0, H);
      grAtm.addColorStop(0, 'rgba(42,54,72,' + (mRamp * 0.22).toFixed(3) + ')');
      grAtm.addColorStop(0.55, 'rgba(64,78,96,' + (mRamp * 0.16).toFixed(3) + ')');
      grAtm.addColorStop(1, 'rgba(38,48,64,' + (mRamp * 0.14).toFixed(3) + ')');
      cx.fillStyle = grAtm;
      cx.fillRect(0, 0, W, H);
    }
    /* 3. Kabut Asap Karhutla Nusantara (selimut kabut kuning-coklat hangat) */
    if (s.kabutAsap) {
      var grAsap = cx.createLinearGradient(0, 0, 0, H);
      grAsap.addColorStop(0, 'rgba(182,138,76,0.34)');
      grAsap.addColorStop(0.6, 'rgba(196,156,92,0.28)');
      grAsap.addColorStop(1, 'rgba(155,120,68,0.22)');
      cx.fillStyle = grAsap;
      cx.fillRect(0, 0, W, H);
    }
    cx.restore();
  }
  /* P614 (Tahap 8): Suasana Musim, Iklim, & Identitas Kota/Desa Dunia (anti-template) */
  function hashTeksKota(str) {
    var s0 = String(str || 'jakarta').toLowerCase(), h = 2166136261;
    for (var i = 0; i < s0.length; i++) { h ^= s0.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h) % 997;
  }
  function infoSuasanaDunia(s) {
    var raw = String((s && (s.wilayahId || s.kota)) || 'jakarta').toLowerCase();
    var neg = (s && s.negaraId) ? String(s.negaraId).toLowerCase() : '';
    if (!neg) {
      var mPref = raw.match(/^([a-z]{2})_/);
      neg = mPref ? mPref[1] : (raw === 'singapura' || raw === 'sg' ? 'sg' : raw.indexOf('kuala_lumpur') >= 0 ? 'my' : 'id');
    }
    var iklim = 'asean';
    if (/^(ae|sa|qa|kw|bh|om|iq|ye|jo|eg|ma|dz|tn|ly|sd|mr|dj|so|il|eh)$/.test(neg)) iklim = 'gurun';
    else if (/^(za|na|bw|sz|ls|ng|gh|sn|ci|ke|tz|ug|et|rw|bi|cm|ao|mz|zm|zw|mw|cd|cg|mg|mu|sc|km|er|ss|ml|ne|bf|gm|gw|gn|sl|lr|tg|bj|cv|ga|gq|td|cf|st)$/.test(neg)) iklim = 'afrika';
    else if (/^(de|fr|it|nl|be|lu|es|pt|gb|uk|ie|ch|at|li|pl|cz|sk|hu|ro|bg|gr|hr|si|rs|ba|me|mk|al|dk|se|no|fi|is|lt|lv|ee|ua|md|by|ru|tr|cy|mt|va|sm|mc|ad|xk|fo|gi|sj|gl|fk|aq)$/.test(neg)) iklim = 'eropa';
    else if (/^(jp|kr|kp|cn|tw|hk|mo|mn)$/.test(neg)) iklim = 'asia_timur';
    else if (/^(in|pk|bd|lk|np|bt|mv)$/.test(neg)) iklim = 'india';
    else if (/^(kz|kg|uz|tm|tj|af|ir|az|ge|am|sy|lb|ps)$/.test(neg)) iklim = 'asia_tengah';
    else if (/^(us|ca|cl|ar|uy|au|nz|bm)$/.test(neg)) iklim = 'amerika';
    else if (/^(mx|gt|bz|sv|hn|ni|cr|pa|cu|jm|ht|do|bs|tt|bb|lc|vc|gd|ag|dm|kn|co|ve|gy|sr|ec|pe|br|bo|py|pg|fj|sb|vu|nc|ws|to|tv|pf|ck|nu|as|pw|fm|mh|ki|nr|gu|mp|pr|ky|aw|cw|gp|gf|re)$/.test(neg)) iklim = 'latam';

    var si = s && s.suhuInfo;
    var mStr = String((si && si.musim) || '').toLowerCase();
    var salju = !!(si && (si.salju || si.badaiSalju || si.badaiEs));
    var badaiSalju = !!(si && (si.badaiSalju || si.badaiEs));
    var suhuC = (si && typeof si.c === 'number') ? si.c : (iklim === 'gurun' ? 35 : iklim === 'eropa' ? 14 : 29);
    var musimKode = 'kemarau';
    if (salju || mStr.indexOf('dingin') >= 0) musimKode = 'dingin';
    else if (mStr.indexOf('gugur') >= 0) musimKode = 'gugur';
    else if (mStr.indexOf('semi') >= 0) musimKode = 'semi';
    else if (mStr.indexOf('panas') >= 0) musimKode = 'panas';
    else if (mStr.indexOf('hujan') >= 0) musimKode = 'hujan';
    var saljuLapis = !!(iklim !== 'asean' && iklim !== 'gurun' && (salju || (musimKode === 'dingin' && suhuC <= 3)));
    var isDesa = !!(s && s.tierWilayah === 'desa');
    return {
      neg: neg, iklim: iklim, musimKode: musimKode, salju: salju, badaiSalju: badaiSalju,
      saljuLapis: saljuLapis, suhuC: suhuC, seedKota: hashTeksKota(raw), isDesa: isDesa
    };
  }
  function gambarLangitDasar(m, t, s) {
    var l = langit(m), cw = s && s.cuacaInfo;
    var mendung = _atmSmooth.init ? _atmSmooth.mendung : (cw ? (cw.mendung || 0) : 0);
    var su = infoSuasanaDunia(s);
    var gp0 = _atmSmooth.init ? _atmSmooth.gp : gelap(m);
    /* P701: Gradien langit Rayleigh 4-lapis realistis (zenith dalam -> biru tengah cerah -> kabut cahaya horizon) */
    function parseRgbStr(cs) {
      if (!cs) return [90, 170, 230];
      if (cs.charAt(0) === '#') return hex(cs);
      var mt = String(cs).match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      return mt ? [+mt[1], +mt[2], +mt[3]] : [90, 170, 230];
    }
    var rgbL0 = parseRgbStr(l[0]), rgbL1 = parseRgbStr(l[1]);
    var gr = cx.createLinearGradient(0, 0, 0, H * 0.72);
    gr.addColorStop(0, l[0]);
    gr.addColorStop(0.46, 'rgb(' + rgbStr3(lerpRgb3(rgbL0, rgbL1, 0.38)) + ')');
    gr.addColorStop(0.80, 'rgb(' + rgbStr3(lerpRgb3(rgbL0, rgbL1, 0.82)) + ')');
    gr.addColorStop(1, l[1]);
    cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    /* Lapisan kabut cahaya atmosfer horizon siang hari (Rayleigh scattering) */
    if (gp0 < 0.45 && mendung < 0.72) {
      var hzSiang = (1 - gp0 * 2.1) * (1 - mendung * 0.65);
      var gRay = cx.createLinearGradient(0, H * 0.32, 0, H * 0.66);
      gRay.addColorStop(0, 'rgba(235,246,255,0)');
      gRay.addColorStop(0.68, 'rgba(228,242,255,' + (hzSiang * 0.24).toFixed(3) + ')');
      gRay.addColorStop(1, 'rgba(244,250,255,' + (hzSiang * 0.36).toFixed(3) + ')');
      cx.fillStyle = gRay; cx.fillRect(0, H * 0.32, W, H * 0.36);
    }
    /* P614 + P680: Warna udara & langit realistis bertransisi 100% smooth mengikuti bobot iklim/musim */
    if (gp0 < 0.78) {
      var siangF = Math.max(0, 1 - gp0 * 1.18);
      var wGur = _atmSmooth.init ? _atmSmooth.gurun : (su.iklim === 'gurun' ? 1 : 0);
      var wDin = _atmSmooth.init ? _atmSmooth.dingin : (su.musimKode === 'dingin' ? 1 : 0);
      var wSal = _atmSmooth.init ? _atmSmooth.salju : (su.salju ? 1 : 0);
      var wGug = _atmSmooth.init ? _atmSmooth.gugur : (su.musimKode === 'gugur' ? 1 : 0);
      var wSem = _atmSmooth.init ? _atmSmooth.semi : (su.musimKode === 'semi' ? 1 : 0);
      var wPan = _atmSmooth.init ? _atmSmooth.panas : ((su.musimKode === 'panas' && su.iklim !== 'asean') ? 1 : 0);
      if (wGur > 0.02) {
        var gGur = cx.createLinearGradient(0, 0, 0, H * 0.65);
        gGur.addColorStop(0, 'rgba(30,110,190,' + (0.14 * siangF * wGur).toFixed(3) + ')');
        gGur.addColorStop(0.55, 'rgba(242,198,132,' + (0.24 * siangF * wGur).toFixed(3) + ')');
        gGur.addColorStop(1, 'rgba(235,182,110,' + (0.40 * siangF * wGur).toFixed(3) + ')');
        cx.fillStyle = gGur; cx.fillRect(0, 0, W, H * 0.68);
      }
      if (wDin > 0.02) {
        var gDin = cx.createLinearGradient(0, 0, 0, H * 0.65);
        var sBoost = 0.34 + 0.18 * wSal;
        gDin.addColorStop(0, 'rgba(155,182,210,' + (sBoost * siangF * wDin).toFixed(3) + ')');
        gDin.addColorStop(0.65, 'rgba(205,220,236,' + ((sBoost + 0.04) * siangF * wDin).toFixed(3) + ')');
        gDin.addColorStop(1, 'rgba(232,240,248,' + ((sBoost + 0.10) * siangF * wDin).toFixed(3) + ')');
        cx.fillStyle = gDin; cx.fillRect(0, 0, W, H * 0.68);
      }
      if (wGug > 0.02) {
        var gGug = cx.createLinearGradient(0, 0, 0, H * 0.65);
        gGug.addColorStop(0, 'rgba(128,148,168,' + (0.20 * siangF * wGug).toFixed(3) + ')');
        gGug.addColorStop(0.62, 'rgba(232,174,118,' + (0.24 * siangF * wGug).toFixed(3) + ')');
        gGug.addColorStop(1, 'rgba(242,192,135,' + (0.30 * siangF * wGug).toFixed(3) + ')');
        cx.fillStyle = gGug; cx.fillRect(0, 0, W, H * 0.68);
      }
      if (wSem > 0.02) {
        var gSem = cx.createLinearGradient(0, 0, 0, H * 0.65);
        gSem.addColorStop(0, 'rgba(125,200,248,' + (0.14 * siangF * wSem).toFixed(3) + ')');
        gSem.addColorStop(0.7, 'rgba(255,222,236,' + (0.18 * siangF * wSem).toFixed(3) + ')');
        gSem.addColorStop(1, 'rgba(255,235,242,' + (0.22 * siangF * wSem).toFixed(3) + ')');
        cx.fillStyle = gSem; cx.fillRect(0, 0, W, H * 0.68);
      }
      if (wPan > 0.02) {
        var gPan = cx.createLinearGradient(0, 0, 0, H * 0.65);
        gPan.addColorStop(0, 'rgba(14,116,214,' + (0.18 * siangF * wPan).toFixed(3) + ')');
        gPan.addColorStop(1, 'rgba(255,244,210,' + (0.16 * siangF * wPan).toFixed(3) + ')');
        cx.fillStyle = gPan; cx.fillRect(0, 0, W, H * 0.68);
      }
    }
    /* P249 + P680: cahaya horizon golden hour mengikuti astronomi terbit/terbenam asli (bukan jam statis!) + Rayleigh Mie scattering */
    var senjaF = _atmSmooth.init ? _atmSmooth.senjaF : faktorSenjaAstronomi(m, s);
    if (senjaF > 0.03 && mendung < 0.78) {
      var visHz = senjaF * (1 - mendung * 0.72);
      var grHz = cx.createLinearGradient(0, H * 0.20, 0, H * 0.60);
      grHz.addColorStop(0, 'rgba(255,140,70,0)');
      grHz.addColorStop(0.48, 'rgba(255,146,76,' + (visHz * 0.24).toFixed(3) + ')');
      grHz.addColorStop(0.82, 'rgba(255,188,108,' + (visHz * 0.30).toFixed(3) + ')');
      grHz.addColorStop(1, 'rgba(255,214,142,' + (visHz * 0.16).toFixed(3) + ')');
      cx.fillStyle = grHz; cx.fillRect(0, H * 0.20, W, H * 0.40);
    }
    var gp = gp0;
    if (gp > 0.3 && mendung < 0.75) {
      var starVis = (gp - 0.3) * (1 - mendung * 0.85);
      /* P701: Pita samar Bima Sakti + bintang multi-warna & magnitudo alami */
      if (gp > 0.58 && mendung < 0.35) {
        cx.save(); cx.translate(W * 0.48, H * 0.20); cx.rotate(-0.28);
        var gMw = cx.createRadialGradient(0, 0, 12, 0, 0, W * 0.48);
        gMw.addColorStop(0, 'rgba(186,208,248,' + (starVis * 0.08).toFixed(3) + ')');
        gMw.addColorStop(0.55, 'rgba(148,176,228,' + (starVis * 0.04).toFixed(3) + ')');
        gMw.addColorStop(1, 'rgba(148,176,228,0)');
        cx.scale(1, 0.26); cx.fillStyle = gMw; cx.beginPath(); cx.arc(0, 0, W * 0.48, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
      for (var i = 0; i < 64; i++) {
        var kel = 0.48 + 0.52 * Math.sin(t / 680 + i * 3.1);
        var stCol = i % 7 === 0 ? '255,232,196' : i % 5 === 0 ? '210,232,255' : '255,255,248';
        var sxSt = acak(i + 50) * W, sySt = acak(i + 90) * H * 0.50;
        var szSt = (i % 9 === 0) ? 1.55 : (i % 3 === 0 ? 1.05 : 0.72);
        cx.fillStyle = 'rgba(' + stCol + ',' + (starVis * (i % 9 === 0 ? 0.95 : 0.72) * kel).toFixed(3) + ')';
        cx.beginPath(); cx.arc(sxSt, sySt, szSt, 0, Math.PI * 2); cx.fill();
      }
      /* P694: Aurora Borealis / Australis alami di lintang kutub (|lat| >= 62°) saat langit gelap & cerah (termasuk Malam Kutub!) */
      var matAu = (s && s.matahari) || _matAktif;
      if (matAu && Math.abs(matAu.lat || 0) >= 62 && gp > 0.60 && mendung < 0.55) {
        var auVis = Math.min(1, (gp - 0.60) / 0.32) * (1 - mendung * 1.45);
        if (auVis > 0.04) {
          cx.save();
          for (var ai = 0; ai < 3; ai++) {
            var yBase = H * (0.10 + ai * 0.065);
            var gAu = cx.createLinearGradient(0, yBase - 24, 0, yBase + 42);
            gAu.addColorStop(0, 'rgba(52,211,153,0)');
            gAu.addColorStop(0.45, ai === 1 ? ('rgba(56,189,248,' + (auVis * 0.16).toFixed(3) + ')') : ('rgba(52,211,153,' + (auVis * 0.22).toFixed(3) + ')'));
            gAu.addColorStop(0.75, 'rgba(167,139,250,' + (auVis * 0.10).toFixed(3) + ')');
            gAu.addColorStop(1, 'rgba(52,211,153,0)');
            cx.fillStyle = gAu;
            cx.beginPath();
            cx.moveTo(0, yBase + 36);
            for (var ax = 0; ax <= W; ax += 28) {
              var wave = Math.sin(ax * 0.014 + t * 0.00045 + ai * 1.9) * 14 + Math.cos(ax * 0.007 - t * 0.00028 + ai) * 8;
              cx.lineTo(ax, yBase + wave);
            }
            cx.lineTo(W, yBase + 40);
            cx.closePath();
            cx.fill();
          }
          cx.restore();
        }
      }
      /* bintang jatuh halus sesekali di langit malam cerah */
      if (gp > 0.65 && mendung < 0.3) {
        var bjPhase = ((t / 9500) % 1);
        if (bjPhase < 0.09) {
          var pBj = bjPhase / 0.09;
          var xBj = 40 + pBj * 180, yBj = 56 + pBj * 48;
          var grBj = cx.createLinearGradient(xBj, yBj, xBj - 26, yBj - 8);
          grBj.addColorStop(0, 'rgba(255,255,240,' + ((1 - pBj) * 0.85).toFixed(2) + ')');
          grBj.addColorStop(1, 'rgba(255,255,240,0)');
          cx.strokeStyle = grBj; cx.lineWidth = 1.4;
          cx.beginPath(); cx.moveTo(xBj, yBj); cx.lineTo(xBj - 26, yBj - 8); cx.stroke();
        }
      }
    }
    /* Matahari mengikuti astronomi sumbu miring Bumi + Mie bloom & berkas cahaya lembut (god-rays); Bulan tampil saat malam */
    var matS = (s && s.matahari) || _matAktif;
    var tbS = matS ? matS.terbit : 345, tnS = matS ? matS.terbenam : 1095;
    var sunPos = posisiMatahariAstronomi(m, s);
    if (sunPos.siang) {
      var elev = sunPos.elev, x = sunPos.x, y = sunPos.y;
      var redupAwan = Math.max(0, 1 - mendung * 0.78);
      var wrInti = elev < 0.25 ? '#ff9d52' : elev < 0.5 ? '#ffd479' : '#fff9dc';
      var wrHalo = elev < 0.25 ? 'rgba(255,142,72,' : 'rgba(255,236,165,';
      /* Mie scattering lebar di sekitar matahari */
      var grMie = cx.createRadialGradient(x, y, 12, x, y, 155 + (1 - elev) * 55);
      grMie.addColorStop(0, wrHalo + (0.28 * redupAwan).toFixed(3) + ')');
      grMie.addColorStop(0.5, wrHalo + (0.10 * redupAwan).toFixed(3) + ')');
      grMie.addColorStop(1, wrHalo + '0)');
      cx.fillStyle = grMie; cx.beginPath(); cx.arc(x, y, 210, 0, Math.PI * 2); cx.fill();
      /* Berkas sinar matahari volumetrik lembut menembus atmosfer saat pagi/sore cerah */
      if (elev > 0.04 && elev < 0.65 && redupAwan > 0.35) {
        var rayVis = Math.sin(Math.min(1, elev / 0.65) * Math.PI) * redupAwan * 0.11;
        cx.save();
        for (var ri = -1; ri <= 1; ri++) {
          var angR = Math.PI * 0.5 + sunPos.dir * -0.35 + ri * 0.22;
          var lenR = H * 0.62;
          var rx1 = x + Math.cos(angR) * lenR, ry1 = y + Math.sin(angR) * lenR;
          var gRay = cx.createLinearGradient(x, y, rx1, ry1);
          gRay.addColorStop(0, wrHalo + rayVis.toFixed(3) + ')');
          gRay.addColorStop(1, wrHalo + '0)');
          cx.fillStyle = gRay;
          cx.beginPath();
          cx.moveTo(x - 6, y); cx.lineTo(x + 6, y);
          cx.lineTo(rx1 + 38, ry1); cx.lineTo(rx1 - 38, ry1);
          cx.closePath(); cx.fill();
        }
        cx.restore();
      }
      /* korona sinar matahari berlapis */
      var grS = cx.createRadialGradient(x, y, 6, x, y, 76 + (1 - elev) * 28);
      grS.addColorStop(0, wrHalo + (0.58 * redupAwan).toFixed(3) + ')');
      grS.addColorStop(0.4, wrHalo + (0.22 * redupAwan).toFixed(3) + ')');
      grS.addColorStop(1, wrHalo + '0)');
      cx.fillStyle = grS; cx.beginPath(); cx.arc(x, y, 104, 0, Math.PI * 2); cx.fill();
      if (redupAwan > 0.22) {
        cx.save(); cx.globalAlpha = redupAwan;
        bulat(x, y, 16 + (1 - elev) * 4, wrInti);
        bulat(x, y, 11 + (1 - elev) * 2, '#fffef2');
        cx.restore();
      }
    } else {
      var durM = Math.max(60, 1440 - Math.max(0, tnS - tbS));
      var pm = (matS && matS.polarNight) ? (m / 1440) : (((m > tnS ? (m - tnS) : (m + 1440 - tnS)) / durM));
      var elevM = Math.sin(Math.min(1, Math.max(0, pm)) * Math.PI);
      var xm = 30 + Math.min(1, Math.max(0, pm)) * (W - 60), ym = H * 0.40 - elevM * H * 0.28;
      var fb = (s && s.faseBulan) || { fase: 0.2, iluminasi: 0.35, waxing: true };
      var rB = 15, visM = Math.max(0.12, (1 - mendung * 0.8));
      /* cahaya halo bulan proporsional dengan iluminasi fase (purnama paling terang!) */
      var grM = cx.createRadialGradient(xm, ym, rB * 0.5, xm, ym, 34 + fb.iluminasi * 44);
      grM.addColorStop(0, 'rgba(220,235,255,' + ((0.16 + fb.iluminasi * 0.34) * visM).toFixed(3) + ')');
      grM.addColorStop(1, 'rgba(220,235,255,0)');
      cx.fillStyle = grM; cx.beginPath(); cx.arc(xm, ym, 78, 0, Math.PI * 2); cx.fill();
      cx.save(); cx.translate(xm, ym);
      cx.rotate(fb.waxing ? -0.35 : 0.35);
      cx.globalAlpha = visM;
      bulat(0, 0, rB, 'rgba(30,44,74,.45)');
      if (fb.iluminasi > 0.03) {
        cx.save();
        cx.beginPath(); cx.arc(0, 0, rB, 0, Math.PI * 2); cx.clip();
        bulat(0, 0, rB, '#f7f4e2');
        if (fb.iluminasi < 0.96) {
          var geserSh = (fb.waxing ? -1 : 1) * (fb.iluminasi * 2 * rB);
          bulat(geserSh, 0, rB * 1.02, l[0]);
        }
        cx.restore();
      }
      cx.restore();
    }
  }
  /* P558 + P680: langit di-cache ke kanvas luar-layar dengan resolusi seperempat menit & bobot iklim halus agar transisi 100% mulus tanpa lompatan */
  var skyCv = null, skyCx = null, skyKey = '', skyT = -1e9;
  function gambarLangit(m, t, s) {
    var cw = s && s.cuacaInfo;
    var ok = false;
    try {
      if (!skyCv) { skyCv = document.createElement('canvas'); skyCx = skyCv.getContext('2d'); }
      if (skyCx && cv && cv.width > 0) {
        var gpS = _atmSmooth.init ? _atmSmooth.gp : gelap(m);
        var mdS = _atmSmooth.init ? _atmSmooth.mendung : (cw ? (cw.mendung || 0) : 0);
        var malamBintang = gpS > 0.3 && mdS < 0.75;
        var bintangJatuh = malamBintang && gpS > 0.65 && mdS < 0.3 && ((t / 9500) % 1) < 0.09;
        var fbS = s && s.faseBulan;
        var matK = (s && s.matahari) || _matAktif;
        var climK = _atmSmooth.init
          ? [_atmSmooth.gurun.toFixed(2), _atmSmooth.dingin.toFixed(2), _atmSmooth.salju.toFixed(2), _atmSmooth.gugur.toFixed(2), _atmSmooth.semi.toFixed(2), _atmSmooth.panas.toFixed(2), _atmSmooth.senjaF.toFixed(2)].join('|')
          : '0';
        var kunci = cv.width + ',' + cv.height + ',' + W + ',' + Math.round(H) + ',' + Math.floor(m * 4) + ',' + mdS.toFixed(2) + ',' + climK + ',' + (matK ? (Math.round(matK.terbit) + '|' + Math.round(matK.terbenam) + '|' + Math.round((matK.lat || 0) * 2) + '|' + Math.round((matK.decl || 0) * 2) + '|' + (matK.midnightSun ? 'S' : matK.polarNight ? 'N' : '0')) : '-') + ',' + (fbS ? fbS.fase + '|' + fbS.iluminasi + '|' + fbS.waxing : '-');
        if (kunci !== skyKey || bintangJatuh || t < skyT || (malamBintang && (t - skyT) > 110)) {
          if (skyCv.width !== cv.width || skyCv.height !== cv.height) { skyCv.width = cv.width; skyCv.height = cv.height; }
          var cxAsli = cx; cx = skyCx;
          try {
            skyCx.setTransform(1, 0, 0, 1, 0, 0); skyCx.clearRect(0, 0, skyCv.width, skyCv.height);
            var skS = skalaKanvas(); skyCx.setTransform(skS.f, 0, 0, skS.f, 0, 0);
            gambarLangitDasar(m, t, s);
          } finally { cx = cxAsli; }
          skyKey = kunci; skyT = t;
        }
        cx.drawImage(skyCv, 0, 0, W, H);
        ok = true;
      }
    } catch (eSky) { ok = false; skyKey = ''; }
    if (!ok) gambarLangitDasar(m, t, s);
    gambarAwanLangit(m, t, cw);
  }

  /* P74.8: Bangunan Ruko 2.5D HD Indonesia (bayangan kedalaman, atap genteng, kanopi toko, kaca reflektif, & unit AC) */
  /* ---------- P179: detail kota realistis (dipakai ruko kedai & jalan raya) ---------- */
  var NAMA_TOKO = ['TOKO MAJU JAYA', 'APOTEK SEHAT', 'BENGKEL MOTOR', 'LAUNDRY KILAT', 'CELLULAR', 'FOTOCOPY', 'BAKSO PAK DE', 'TOKO EMAS', 'MEBEL JATI', 'SALON AYU', 'WARUNG MAKAN', 'MATERIAL', 'KLINIK GIGI', 'ELEKTRONIK', 'BATIK', 'BANK', 'SEMBAKO', 'ROTI & KUE'];
  function teksPapan(x, y, w, h, teks, warna, bg) {
    if (bg) kotakBulat(x, y, w, h, 1.5, bg);
    cx.save();
    cx.font = 'bold ' + Math.max(5, Math.min(9, h * 0.62)).toFixed(1) + 'px Arial, sans-serif';
    cx.textBaseline = 'middle'; cx.textAlign = 'center';
    var tw = cx.measureText(teks).width, sk = Math.min(1, (w - 4) / Math.max(1, tw));
    cx.translate(x + w / 2, y + h / 2 + 0.5); cx.scale(sk, 1);
    cx.fillStyle = 'rgba(0,0,0,0.35)'; cx.fillText(teks, 0.6, 0.6);
    cx.fillStyle = warna || '#ffffff'; cx.fillText(teks, 0, 0);
    cx.restore();
  }
  function jendelaKusen(xj, yj, wj, hj, gp, nyala, teralis, gorden) {
    kotak(xj - 1.6, yj - 1.6, wj + 3.2, hj + 3.2, '#e5e7eb');
    kotak(xj - 1.6, yj + hj + 1.2, wj + 3.2, 1.6, 'rgba(15,23,42,0.35)');
    var gk = cx.createLinearGradient(xj, yj, xj + wj * 0.6, yj + hj);
    if (nyala && gp > 0.2) { gk.addColorStop(0, 'rgba(255,226,150,' + (0.5 + gp * 0.45).toFixed(2) + ')'); gk.addColorStop(1, 'rgba(240,170,80,' + (0.45 + gp * 0.45).toFixed(2) + ')'); }
    else { gk.addColorStop(0, gp > 0.4 ? '#1e293b' : '#9fb7cc'); gk.addColorStop(0.5, gp > 0.4 ? '#0f172a' : '#3f5a75'); gk.addColorStop(1, gp > 0.4 ? '#1e293b' : '#6b8aa6'); }
    cx.fillStyle = gk; cx.fillRect(xj, yj, wj, hj);
    if (gorden) { cx.fillStyle = gorden; cx.fillRect(xj, yj, wj * 0.28, hj); cx.fillRect(xj + wj * 0.72, yj, wj * 0.28, hj); cx.fillStyle = 'rgba(0,0,0,0.15)'; for (var gq = 1; gq < 3; gq++) { cx.fillRect(xj + gq * wj * 0.09, yj, 0.6, hj); cx.fillRect(xj + wj * 0.72 + gq * wj * 0.09, yj, 0.6, hj); } }
    if (gp < 0.5) { cx.fillStyle = 'rgba(255,255,255,0.28)'; cx.beginPath(); cx.moveTo(xj + 1, yj + 1); cx.lineTo(xj + wj * 0.5, yj + 1); cx.lineTo(xj + 1, yj + hj * 0.6); cx.closePath(); cx.fill(); }
    kotak(xj + wj / 2 - 0.7, yj, 1.4, hj, '#d1d5db');
    kotak(xj, yj + hj * 0.32, wj, 1.2, '#d1d5db');
    if (teralis) { cx.fillStyle = 'rgba(30,41,59,0.85)'; for (var tb = xj + 2.5; tb < xj + wj - 1; tb += 3.2) cx.fillRect(tb, yj, 0.9, hj); cx.fillRect(xj, yj + hj - 2, wj, 1); }
  }
  function toren(x, y, warna) {
    kotak(x - 6, y - 4, 1.4, 4, '#4b5563'); kotak(x + 4.6, y - 4, 1.4, 4, '#4b5563'); kotak(x - 7, y - 5, 14, 1.4, '#4b5563');
    var tg = cx.createLinearGradient(x - 6, 0, x + 6, 0);
    tg.addColorStop(0, geserHex(warna, -40)); tg.addColorStop(0.4, geserHex(warna, 30)); tg.addColorStop(1, geserHex(warna, -50));
    cx.fillStyle = tg; kotakBulat(x - 6, y - 19, 12, 14, 3, tg);
    cx.fillStyle = 'rgba(0,0,0,0.18)'; cx.fillRect(x - 6, y - 14, 12, 0.8); cx.fillRect(x - 6, y - 9.5, 12, 0.8);
    kotakBulat(x - 2, y - 21, 4, 2.4, 1, geserHex(warna, -30));
  }
  function parabola(x, y) {
    kotak(x - 0.6, y - 8, 1.2, 8, '#6b7280');
    cx.fillStyle = '#e5e7eb'; cx.beginPath(); cx.ellipse(x - 2, y - 11, 5.2, 7, -0.5, -Math.PI / 2, Math.PI / 2); cx.fill();
    cx.strokeStyle = '#9ca3af'; cx.lineWidth = 0.6; cx.beginPath(); cx.moveTo(x - 2, y - 11); cx.lineTo(x + 4, y - 12); cx.stroke();
  }
  function unitAC(x, y) {
    kotakBulat(x, y, 13, 9, 1.2, '#e5e7eb'); kotak(x, y + 7.6, 13, 1.4, 'rgba(0,0,0,0.18)');
    bulat(x + 4.5, y + 4.5, 3, '#6b7280'); bulat(x + 4.5, y + 4.5, 1.1, '#374151');
    cx.strokeStyle = 'rgba(0,0,0,0.2)'; cx.lineWidth = 0.5; for (var a = 0; a < 3; a++) { cx.beginPath(); cx.moveTo(x + 9, y + 2 + a * 2.2); cx.lineTo(x + 12, y + 2 + a * 2.2); cx.stroke(); }
    cx.strokeStyle = 'rgba(15,23,42,0.35)'; cx.lineWidth = 0.6; cx.beginPath(); cx.moveTo(x + 1, y + 9); cx.lineTo(x + 1, y + 20); cx.stroke();
  }
  var cacheRukoCv = null, cacheRukoKey = '';
  function gambarRuko(m, dasar) {
    var gp = gelap(m);
    var rsR = Math.min(2.5, Math.max(1, skalaKanvas().f));
    var keyR = Math.round(W) + '|' + Math.round(dasar) + '|' + Math.round(gp * 12) + '|' + ruko.length + '|' + rsR.toFixed(2);
    if (typeof document !== 'undefined' && document.createElement) {
      if (!cacheRukoCv) cacheRukoCv = document.createElement('canvas');
      var hR = Math.max(1, Math.ceil((dasar + 6) * rsR));
      var wR = Math.max(1, Math.ceil((W + 4) * rsR));
      if (cacheRukoKey !== keyR || cacheRukoCv.width !== wR || cacheRukoCv.height !== hR) {
        cacheRukoCv.width = wR; cacheRukoCv.height = hR;
        var rCtx = cacheRukoCv.getContext('2d');
        if (rCtx) {
          var cxAsli = cx;
          try {
            cx = rCtx;
            cx.clearRect(0, 0, wR, hR);
            cx.setTransform(rsR, 0, 0, rsR, 0, 0);
            gambarRukoIsi(gp, dasar);
            cx.setTransform(1, 0, 0, 1, 0, 0);
            cacheRukoKey = keyR;
          } finally { cx = cxAsli; }
        }
      }
      if (cacheRukoKey === keyR) { cx.drawImage(cacheRukoCv, 0, 0, wR / rsR, hR / rsR); return; }
    }
    gambarRukoIsi(gp, dasar);
  }
  function gambarRukoIsi(gp, dasar) {
    ruko.forEach(function (r, idx) {
      var y0 = dasar - r.h, sd = r.seed;
      /* dinding plester bergradien + pilaster + noda rembesan */
      var grW = cx.createLinearGradient(r.x, y0, r.x, dasar);
      grW.addColorStop(0, geserHex(r.warna, 14)); grW.addColorStop(0.6, r.warna); grW.addColorStop(1, geserHex(r.warna, -30));
      cx.fillStyle = grW; cx.fillRect(r.x, y0, r.w, r.h);
      kotak(r.x, y0, 4, r.h, 'rgba(255,255,255,0.14)');
      kotak(r.x + r.w - 6, y0, 6, r.h, 'rgba(15,23,42,0.20)');
      cx.save(); cx.globalAlpha = 0.10;
      for (var st = 0; st < 3; st++) { var sx0 = r.x + 8 + acak(sd + st) * (r.w - 16); var sg = cx.createLinearGradient(0, y0 + 20, 0, y0 + 20 + 50); sg.addColorStop(0, '#3f3f46'); sg.addColorStop(1, 'rgba(63,63,70,0)'); cx.fillStyle = sg; cx.fillRect(sx0, y0 + 18 + st * 30, 3 + acak(sd + st + 9) * 4, 50); }
      cx.restore();
      /* parapet atap + ornamen */
      kotak(r.x - 2, y0 - 8, r.w + 4, 8, geserHex(r.warna, -8));
      kotak(r.x - 3, y0 - 9.5, r.w + 6, 2, geserHex(r.warna, 26));
      kotak(r.x - 2, y0, r.w + 4, 2.4, 'rgba(15,23,42,0.28)');
      if (r.lantai >= 3) { cx.fillStyle = geserHex(r.warna, -8); cx.beginPath(); cx.moveTo(r.x + r.w / 2 - 14, y0 - 8); cx.lineTo(r.x + r.w / 2, y0 - 17); cx.lineTo(r.x + r.w / 2 + 14, y0 - 8); cx.closePath(); cx.fill(); }
      /* perlengkapan atap: toren / parabola / antena */
      if (idx % 3 === 0) toren(r.x + r.w - 16, y0 - 9.5, ['#f97316', '#2563eb', '#e5e7eb'][idx % 3 === 0 ? (Math.floor(acak(sd) * 3)) : 0]);
      else if (idx % 3 === 1) parabola(r.x + 14, y0 - 9.5);
      else { cx.strokeStyle = '#4b5563'; cx.lineWidth = 0.9; cx.beginPath(); cx.moveTo(r.x + 18, y0 - 9.5); cx.lineTo(r.x + 18, y0 - 30); cx.moveTo(r.x + 12, y0 - 26); cx.lineTo(r.x + 24, y0 - 26); cx.moveTo(r.x + 14, y0 - 21); cx.lineTo(r.x + 22, y0 - 21); cx.stroke(); }
      /* lantai atas: lis beton per lantai, jendela berkusen, teralis, gorden, balkon */
      for (var lt = 1; lt < r.lantai; lt++) {
        var yLis = dasar - 58 - (lt - 1) * 60;
        kotak(r.x - 1, yLis - 3, r.w + 2, 3, geserHex(r.warna, 30));
        kotak(r.x - 1, yLis, r.w + 2, 1.6, 'rgba(15,23,42,0.25)');
        var yj = yLis - 48;
        for (var k = 0; k < 2; k++) {
          var wj = (r.w - 30) / 2, xj = r.x + 10 + k * (wj + 10);
          var nyala = acak(sd + lt * 5 + k) > 0.45;
          jendelaKusen(xj, yj, wj, 30, gp, nyala, acak(sd + lt + k * 3) > 0.55, acak(sd + lt * 7 + k) > 0.5 ? ['#f5e6c8', '#c7d2fe', '#fecaca', '#d9f99d'][Math.floor(acak(sd + k) * 4)] : null);
        }
        if (lt === 1 && acak(sd + 21) > 0.5) {
          kotak(r.x + 6, yj + 30, r.w - 12, 2, '#9ca3af');
          cx.fillStyle = '#4b5563'; for (var bx = r.x + 7; bx < r.x + r.w - 6; bx += 3.4) cx.fillRect(bx, yj + 32, 0.9, 9);
          kotak(r.x + 6, yj + 40, r.w - 12, 1.6, '#4b5563');
        }
        if (lt === 1) unitAC(r.x + r.w - 21, yj + 2);
      }
      /* papan nama toko bertulisan */
      var nama = NAMA_TOKO[Math.floor(acak(sd + 4) * NAMA_TOKO.length)];
      kotakBulat(r.x + 4, dasar - 72, r.w - 8, 17, 2, geserHex(r.papan, -40));
      teksPapan(r.x + 5, dasar - 71, r.w - 10, 15, nama, '#ffffff', r.papan);
      kotak(r.x + 6, dasar - 70.5, r.w - 12, 1.6, 'rgba(255,255,255,0.3)');
      if (gp > 0.35) { cx.save(); cx.globalAlpha = 0.25 * gp; cx.fillStyle = r.papan; cx.fillRect(r.x + 2, dasar - 76, r.w - 4, 25); cx.restore(); }
      /* kanopi bergaris */
      var awnCol = idx % 2 ? '#b91c1c' : '#0f766e';
      cx.fillStyle = awnCol;
      cx.beginPath(); cx.moveTo(r.x + 3, dasar - 53); cx.lineTo(r.x + r.w - 3, dasar - 53); cx.lineTo(r.x + r.w + 1, dasar - 43); cx.lineTo(r.x - 1, dasar - 43); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,0.75)';
      for (var sx = r.x + 4; sx < r.x + r.w - 4; sx += 10) { cx.beginPath(); cx.moveTo(sx, dasar - 53); cx.lineTo(sx + 4, dasar - 53); cx.lineTo(sx + 4.6, dasar - 43); cx.lineTo(sx + 0.4, dasar - 43); cx.closePath(); cx.fill(); }
      cx.fillStyle = awnCol;
      for (var sc = r.x - 1; sc < r.x + r.w; sc += 6) { cx.beginPath(); cx.arc(sc + 3, dasar - 43, 3, 0, Math.PI); cx.fill(); }
      kotak(r.x - 1, dasar - 40, r.w + 2, 3, 'rgba(15,23,42,0.22)');
      /* lantai dasar: pintu harmonika / rolling door setengah terbuka + interior toko */
      var buka = acak(sd + 13) > 0.4, xd = r.x + 7, wd = r.w - 14, yd = dasar - 40;
      var ig = cx.createLinearGradient(0, yd, 0, dasar);
      ig.addColorStop(0, gp > 0.35 ? '#fde68a' : '#cbd5e1'); ig.addColorStop(1, gp > 0.35 ? '#b45309' : '#64748b');
      cx.fillStyle = ig; cx.fillRect(xd, yd, wd, 40);
      if (buka) {
        for (var rak = 0; rak < 3; rak++) { kotak(xd + 2, yd + 12 + rak * 9, wd - 4, 1.4, '#78350f'); for (var bb = 0; bb < 6; bb++) kotak(xd + 3 + bb * (wd - 6) / 6, yd + 7 + rak * 9, (wd - 10) / 7, 5, ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#e5e7eb'][(bb + rak + idx) % 6]); }
      }
      var tinggiRol = buka ? 10 : 40;
      var grD = cx.createLinearGradient(xd, yd, xd, yd + tinggiRol);
      grD.addColorStop(0, '#94a3b8'); grD.addColorStop(1, '#64748b');
      cx.fillStyle = grD; cx.fillRect(xd, yd, wd, tinggiRol);
      cx.fillStyle = 'rgba(0,0,0,.18)';
      for (var j = yd + 2; j < yd + tinggiRol; j += 3) cx.fillRect(xd, j, wd, 0.8);
      kotak(xd - 2, yd, 2, 40, '#475569'); kotak(xd + wd, yd, 2, 40, '#475569');
      kotak(r.x, dasar - 2, r.w, 2, '#9ca3af');
    });
  }

  function gambarTiang(dasar, yAtas) {
    kotak(26, yAtas, 6, dasar - yAtas + 6, '#3b3f46');
    kotak(12, yAtas + 14, 34, 4, '#3b3f46');
    cx.strokeStyle = 'rgba(30,30,40,.7)'; cx.lineWidth = 1.2;
    [yAtas + 15, yAtas + 22, yAtas + 30].forEach(function (y, i) {
      cx.beginPath(); cx.moveTo(-10, y + 20 + i * 6); cx.quadraticCurveTo(10, y + 8, 29, y);
      cx.quadraticCurveTo(200, y + 46 + i * 8, W + 10, y + 6 + i * 4); cx.stroke();
    });
    /* trafo kecil di tiang */
    kotakBulat(18, yAtas + 46, 22, 26, 3, '#5d646c');
  }

  function gambarJalan(trotoar, jalan, s, t) {
    var hujan = !!(s && s.hujan);
    cx.fillStyle = hujan ? '#81807a' : '#bab3a7'; cx.fillRect(0, trotoar, W, jalan - trotoar);
    /* bayangan tepi trotoar 3D */
    kotak(0, trotoar, W, 3, 'rgba(0,0,0,.14)');
    /* trotoar bercat hitam putih khas jalan kota (1 stroke dashed) */
    cx.fillStyle = '#26292e'; cx.fillRect(0, jalan - 7, W, 7);
    cx.save(); cx.strokeStyle = '#f3f1ea'; cx.lineWidth = 7; cx.setLineDash([10, 10]);
    cx.beginPath(); cx.moveTo(10, jalan - 3.5); cx.lineTo(W, jalan - 3.5); cx.stroke();
    cx.setLineDash([]); cx.restore();
    /* aspal 2 lajur realistis (lebar 98px) + bahu rumput/tanah rapi di bawahnya */
    var roadH = 98;
    var grAsp = cx.createLinearGradient(0, jalan, 0, jalan + roadH);
    grAsp.addColorStop(0, hujan ? '#262d38' : '#454a52');
    grAsp.addColorStop(0.5, hujan ? '#1d232c' : '#383d45');
    grAsp.addColorStop(1, hujan ? '#141820' : '#2c3037');
    cx.fillStyle = grAsp; cx.fillRect(0, jalan, W, roadH);
    if (texAspalHD) {
      cx.save(); cx.beginPath(); cx.rect(0, jalan, W, roadH); cx.clip();
      for (var gxS = 0; gxS < W; gxS += 160) cx.drawImage(texAspalHD, gxS, jalan, 160, roadH);
      cx.restore();
    }
    /* garis tepi jalan atas/bawah & marka putus-putus tepat di tengah 2 lajur */
    kotak(0, jalan + 2, W, 2, 'rgba(255,255,255,.22)');
    kotak(0, jalan + roadH - 3, W, 2, 'rgba(255,255,255,.20)');
    cx.fillStyle = hujan ? '#d6d2c2' : '#e9e4d4';
    for (var x3 = 8; x3 < W; x3 += 46) cx.fillRect(x3, jalan + Math.round(roadH * 0.5) - 1, 24, 3);
    /* bahu jalan & rumput di bawah aspal agar jalan tidak terlihat terlalu lebar */
    kotak(0, jalan + roadH, W, 5, hujan ? '#262b30' : '#6e6a62');
    var grBahu = cx.createLinearGradient(0, jalan + roadH + 5, 0, H);
    grBahu.addColorStop(0, hujan ? '#2b3e28' : '#587c44');
    grBahu.addColorStop(1, hujan ? '#182416' : '#38542a');
    cx.fillStyle = grBahu; cx.fillRect(0, jalan + roadH + 5, W, H - (jalan + roadH + 5) + 120);
    /* P249 (Poin 7): cahaya lampu jalan hangat di malam hari + kunang-kunang halus dekat bahu rumput */
    var gpJ = gelap((s && s.menit) || 480);
    if (gpJ > 0.32) {
      cx.save();
      var aLmp = Math.min(0.32, (gpJ - 0.3) * 0.45);
      [68, 292].forEach(function (lx) {
        var grLp = cx.createRadialGradient(lx, trotoar + 8, 2, lx, jalan + 22, 76);
        grLp.addColorStop(0, 'rgba(255,222,140,' + aLmp.toFixed(3) + ')');
        grLp.addColorStop(0.55, 'rgba(255,200,110,' + (aLmp * 0.35).toFixed(3) + ')');
        grLp.addColorStop(1, 'rgba(255,200,110,0)');
        cx.fillStyle = grLp;
        cx.fillRect(lx - 76, trotoar - 12, 152, 110);
      });
      if (!hujan && gpJ > 0.5) {
        for (var kf = 0; kf < 6; kf++) {
          var kx = ((kf * 67 + Math.sin((t || 0) / 1400 + kf * 2.1) * 18) % W + W) % W;
          var ky = jalan + roadH + 14 + (kf % 3) * 16 + Math.cos((t || 0) / 900 + kf) * 5;
          var ka = 0.25 + 0.55 * Math.abs(Math.sin((t || 0) / 600 + kf * 1.9));
          cx.fillStyle = 'rgba(253,230,138,' + ka.toFixed(2) + ')';
          cx.beginPath(); cx.arc(kx, ky, 1.5, 0, Math.PI * 2); cx.fill();
        }
      }
      cx.restore();
    }
    /* efek pantulan basah & genangan cermin langit saat hujan */
    if (hujan) {
      var shim = 0.08 + 0.04 * Math.sin((t || 0) / 380);
      for (var rx = 18; rx < W; rx += 64) {
        var grRef = cx.createLinearGradient(rx, jalan + 8, rx, jalan + 125);
        grRef.addColorStop(0, 'rgba(180,220,255,' + shim.toFixed(3) + ')');
        grRef.addColorStop(0.5, 'rgba(255,220,160,' + (shim * 0.7).toFixed(3) + ')');
        grRef.addColorStop(1, 'rgba(140,180,220,0)');
        cx.fillStyle = grRef;
        cx.fillRect(rx, jalan + 8, 22, 118);
      }
      var lSt = langit(((s && s.menit) || 600) % 1440);
      [[78, jalan + 36, 32, 7], [228, jalan + 46, 38, 8], [326, jalan + 32, 24, 5.5]].forEach(function (pd) {
        cx.fillStyle = 'rgba(14,18,26,0.58)';
        cx.beginPath(); cx.ellipse(pd[0], pd[1], pd[2] + 4, pd[3] + 2, 0, 0, Math.PI * 2); cx.fill();
        var gpP = cx.createLinearGradient(pd[0] - pd[2], pd[1] - pd[3], pd[0] + pd[2], pd[1] + pd[3]);
        gpP.addColorStop(0, lSt[0]); gpP.addColorStop(0.55, lSt[1]); gpP.addColorStop(1, lSt[0]);
        cx.save(); cx.globalAlpha = 0.62; cx.fillStyle = gpP;
        cx.beginPath(); cx.ellipse(pd[0], pd[1], pd[2], pd[3], 0, 0, Math.PI * 2); cx.fill();
        cx.strokeStyle = 'rgba(255,255,255,0.28)'; cx.lineWidth = 0.9;
        cx.beginPath(); cx.ellipse(pd[0], pd[1] - 0.6, pd[2] * 0.82, pd[3] * 0.65, 0, Math.PI * 1.1, Math.PI * 1.9); cx.stroke();
        cx.restore();
      });
    }
  }

  function gambarKursi(x, y, warna) {
    kotak(x, y - 22, 26, 5, warna);
    kotak(x + 2, y - 17, 4, 17, warna); kotak(x + 20, y - 17, 4, 17, warna);
    kotak(x + 4, y - 9, 18, 2, warna);
  }

  function gambarPisang(x, y, t) {
    kotakBulat(x - 12, y - 20, 24, 20, 4, '#9c5b38');
    var goyang = Math.sin(t / 900) * 0.05;
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + (i - 2) * 0.5 + goyang;
      cx.save(); cx.translate(x, y - 20); cx.rotate(a);
      cx.fillStyle = i % 2 ? '#3f9a4f' : '#4fae5c';
      cx.beginPath(); cx.ellipse(26, 0, 28, 9, 0, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }
    kotak(x - 2, y - 44, 4, 24, '#5e8c3a');
  }

  /* skala barista disamakan dengan skala pembeli (kepala r=11, badan 22x26) + menyesuaikan gender cewek/cowok */
  function gambarBarista(x, y, t, gender, tpCustom) {
    var bob = Math.sin(t / 420) * 0.9, p = anim.pantulBarista, sk = 1 + Math.sin(p * 18) * 0.08 * p;
    var cewek = gender === 'cewek';
    var tp = tpCustom || tampilanDariNama(cewek ? 'BaristaP' : 'BaristaL', cewek ? 'cewek' : 'cowok', false);
    cx.save(); cx.translate(x, y + bob); cx.scale(0.74 / sk, 0.74 * sk);
    kotakBulat(-17, -6, 34, 30, 10, cewek ? '#7a3e54' : '#2c3e50');
    kotakBulat(-11, -2, 22, 26, 6, '#f2a516');
    gambarKepalaPotret(0, -23, 14.5, cewek ? 'cewek' : 'cowok', tp, { baju: cewek ? '#7a3e54' : '#2c3e50', merem: anim.kedip > 0, topiBarista: tp.rambut !== 'hijab' && tp.rambut !== 'peci' });
    cx.restore();
  }

  function rantaiLampu(x1, y1, x2, y2, nyala, t) {
    cx.strokeStyle = '#2b2b2b'; cx.lineWidth = 1;
    var my = Math.max(y1, y2) + 18;
    cx.beginPath(); cx.moveTo(x1, y1); cx.quadraticCurveTo((x1 + x2) / 2, my, x2, y2); cx.stroke();
    for (var i = 1; i < 10; i++) {
      var u = i / 10, bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2, by = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2;
      if (nyala > 0) {
        var kel = 0.85 + 0.15 * Math.sin(t / 300 + i);
        var gr = cx.createRadialGradient(bx, by + 4, 0, bx, by + 4, 14);
        gr.addColorStop(0, 'rgba(255,210,120,' + (0.55 * nyala * kel).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,210,120,0)');
        cx.fillStyle = gr; cx.fillRect(bx - 14, by - 10, 28, 28);
      }
      bulat(bx, by + 4, 3, nyala > 0 ? '#ffe3a1' : '#d8d2c0');
    }
  }

  function gambarKedai(x0, dasar, s, t, m) {
    var tier = s.tier || 1, w = tier === 1 ? 180 : 196, h = tier === 1 ? 132 : 144, y0 = dasar - h, p = anim.pantulKedai, sk = 1 + Math.sin(p * 16) * 0.05 * p;
    if (tier > 1) x0 -= 16;
    var ruko = tier === 4, warnaBadan = ruko ? '#e9e3d6' : '#1f8a80', warnaTepi = ruko ? '#c9bfa9' : '#176d65';
    cx.save(); cx.translate(x0 + w / 2, dasar); cx.scale(1 / sk, sk); cx.translate(-(x0 + w / 2), -dasar);
    /* lantai atas: rooftop (tahap 3) atau lantai dua ruko (tahap 4) */
    if (tier === 3) {
      kotak(x0 + 10, y0 - 70, w - 20, 64, '#2f6fb0'); cx.fillStyle = 'rgba(0,0,0,.12)'; for (var r1 = x0 + 14; r1 < x0 + w - 10; r1 += 9) cx.fillRect(r1, y0 - 70, 3, 64);
      kotak(x0 + 4, y0 - 82, w - 8, 4, '#3b3f46'); for (var r2 = x0 + 8; r2 < x0 + w - 4; r2 += 14) kotak(r2, y0 - 82, 2, 14, '#3b3f46');
      cx.fillStyle = '#f2a516'; cx.beginPath(); cx.moveTo(x0 + w - 60, y0 - 104); cx.lineTo(x0 + w - 30, y0 - 90); cx.lineTo(x0 + w - 90, y0 - 90); cx.closePath(); cx.fill(); kotak(x0 + w - 61, y0 - 92, 2, 20, '#3b3f46');
    }
    if (ruko) {
      kotak(x0 - 10, y0 - 120, w + 20, 120, '#d9cfbb'); kotak(x0 - 14, y0 - 126, w + 28, 8, '#b8ab90');
      for (var r3 = 0; r3 < 3; r3++) kotak(x0 + 14 + r3 * (w - 28) / 3, y0 - 100, (w - 28) / 3 - 10, 56, 'rgba(60,90,110,.55)');
      kotakBulat(x0 + w - 40, y0 - 40, 26, 16, 3, '#f3f1ea');
    }
    /* bayangan */
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(x0 + w / 2, dasar + 2, w / 2 + 8, 7, 0, 0, Math.PI * 2); cx.fill();
    /* badan kontainer bergelombang */
    kotak(x0, y0, w, h, warnaBadan);
    cx.fillStyle = 'rgba(0,0,0,.10)';
    if (!ruko) for (var i = x0 + 4; i < x0 + w; i += 9) cx.fillRect(i, y0, 3, h);
    kotak(x0 - 3, y0 - 6, w + 6, 8, warnaTepi);
    kotak(x0 - 3, dasar - 6, w + 6, 6, warnaTepi);
    /* bukaan jendela */
    var bx = x0 + 18, by = y0 + 30, bw = w - 36, bh = 54;
    kotak(bx, by, bw, bh, '#3b2a22');
    kotak(bx + 6, by + 12, bw - 12, 3, '#6b4a36'); kotak(bx + 6, by + 30, bw - 12, 3, '#6b4a36');
    for (var j = 0; j < 6; j++) kotakBulat(bx + 10 + j * 22, by + 2, 10, 10, 2, j % 2 ? '#c9a27a' : '#e0d3b8');
    /* moka pot dan grinder */
    kotak(bx + bw - 34, by + 34, 12, 16, '#b8bfc4'); kotak(bx + bw - 36, by + 32, 16, 4, '#8d969b');
    kotak(bx + 14, by + 30, 14, 20, '#2f2f33');
    if (anim.rolling > 0.35) {
      var stafG = s.stafGender || [];
      var ekstra = Math.min(2, Math.max(0, stafG.length || (s.staf || 0)));
      for (var e = 0; e < ekstra; e++) {
        cx.save();
        cx.translate(e === 0 ? bx + 28 : bx + bw - 28, by + bh - 4);
        gambarBarista(0, 0, t + 900 * (e + 1), stafG[e] || (e % 2 ? 'cewek' : 'cowok'));
        cx.restore();
      }
      if (s.anakBantu && s.anakBantu.length) {
        cx.save();
        cx.translate(bx + bw - 14, by + bh - 1);
        cx.scale(0.82, 0.82);
        gambarBarista(0, 0, t + 500, s.anakBantu[0]);
        cx.restore();
      }
      gambarBarista(bx + bw / 2, by + bh - 4, t, s.gender, s.tampilan);
    }
    /* rolling door */
    var tutup = (1 - anim.rolling) * bh;
    if (tutup > 0.5) {
      kotak(bx, by, bw, tutup, '#9aa3a6');
      cx.fillStyle = 'rgba(0,0,0,.14)';
      for (var r = by + 4; r < by + tutup; r += 5) cx.fillRect(bx, r, bw, 1);
      kotak(bx + bw / 2 - 8, by + tutup - 5, 16, 3, '#6d7477');
    }
    /* meja konter kayu */
    kotak(bx - 8, by + bh, bw + 16, 9, '#b97a46'); kotak(bx - 8, by + bh + 9, bw + 16, 3, '#8f5a31');
    /* tenda garis */
    for (var a = 0; a < 8; a++) {
      cx.fillStyle = a % 2 ? '#fdf7ea' : '#f2a516';
      var ax = bx - 10 + a * (bw + 20) / 8, aw = (bw + 20) / 8;
      cx.beginPath(); cx.moveTo(ax + 4, by - 16); cx.lineTo(ax + aw + 4, by - 16); cx.lineTo(ax + aw, by - 2); cx.lineTo(ax, by - 2); cx.closePath(); cx.fill();
      bulat(ax + aw / 2, by - 2, aw / 2, a % 2 ? '#fdf7ea' : '#f2a516');
    }
    /* papan nama (bisa custom nama toko) */
    var namaToko = (s.namaToko && s.namaToko.trim()) ? s.namaToko.trim() : 'Kopi Kontainer';
    kotakBulat(x0 + 20, y0 - 34, w - 40, 26, 6, '#2a1d1a');
    var ukFont = namaToko.length > 18 ? 11 : namaToko.length > 14 ? 13 : 15;
    cx.fillStyle = '#ffe3a1'; cx.font = '700 ' + ukFont + 'px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText(namaToko.slice(0, 24), x0 + w / 2, y0 - 20);
    cx.restore();
    /* gelap malam di atas kedai, lalu cahaya dari dalam saat buka */
    var gp = gelap(m);
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.28).toFixed(3) + ')'; cx.fillRect(x0 - 4, y0 - 36, w + 8, h + 40); }
    if (anim.rolling > 0.05 && gp > 0) {
      var gr = cx.createRadialGradient(x0 + w / 2, by + bh / 2, 10, x0 + w / 2, by + bh / 2, 140);
      gr.addColorStop(0, 'rgba(255,200,120,' + (0.35 * gp * anim.rolling).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,200,120,0)');
      cx.fillStyle = gr; cx.fillRect(x0 - 100, by - 100, w + 200, 260);
    }
    return { x: x0, y: y0 - 34, w: w, h: h + 34, bx: bx, by: by, bw: bw, bh: bh };
  }

  function gambarPapanMenu(x, dasar) {
    cx.fillStyle = '#6b4a36';
    cx.beginPath(); cx.moveTo(x, dasar); cx.lineTo(x + 12, dasar - 52); cx.lineTo(x + 24, dasar); cx.lineWidth = 3; cx.strokeStyle = '#6b4a36'; cx.stroke();
    kotakBulat(x - 2, dasar - 50, 28, 34, 3, '#263238');
    cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 1.2;
    cx.beginPath(); cx.moveTo(x + 6, dasar - 40); cx.lineTo(x + 18, dasar - 40); cx.lineTo(x + 16, dasar - 26); cx.lineTo(x + 8, dasar - 26); cx.closePath(); cx.stroke();
    cx.beginPath(); cx.arc(x + 19, dasar - 34, 3, -Math.PI / 2, Math.PI / 2); cx.stroke();
  }

  /* lalu lintas jalan raya: P673 100% mengikuti region/negara aktif (Eropa = mobil keluarga Eropa & Vespa, ASEAN = MPV/motor lokal, dst.) */
  function aturMotor(dt, m, kec, s) {
    var profL = profilKotaVisual(s);
    var suL = infoSuasanaDunia(s);
    var ikL = (suL && suL.iklim) || 'asean';
    if (anim._iklimLalin !== ikL) {
      anim._iklimLalin = ikL;
      anim.motor = [];
    }
    var padatKota = profL ? profL.padat : 1.0;
    var maxPejalan = profL ? profL.maxPejalan : 6;
    var ramai = (m < 300 ? 0.2 : m < 420 ? 0.65 : m < 1260 ? 1.15 : 0.45) * padatKota;
    anim.tMotor -= dt * Math.max(0.5, kec);
    if (anim.tMotor <= 0 && anim.motor.length < (profL && profL.metro ? 11 : 7)) {
      anim.tMotor = (1100 + Math.random() * 2200) / Math.max(0.2, ramai);
      spawnMotor: {
      var kanan = Math.random() < 0.5;
      var xMasuk = kanan ? -110 : W + 110, terhalang = anim.motor.some(function (o) { return o.jalur === (kanan ? 0 : 1) && Math.abs(o.x - xMasuk) < 300; });
      if (terhalang) { anim.tMotor = 350; break spawnMotor; }
      var rasioMobilReg = (ikL === 'eropa' || ikL === 'amerika') ? 0.90 : ikL === 'gurun' ? 0.92 : ikL === 'asia_timur' ? 0.84 : (ikL === 'afrika' || ikL === 'latam') ? 0.80 : (profL && profL.metro ? 0.52 : 0.38);
      var jadiMobil = Math.random() < rasioMobilReg;
      /* P322: kendaraan arah berlawanan tidak boleh berlimpasan di layar jika salah satunya mobil (hindari tumpang tindih) */
      var jBaru = kanan ? 0 : 1;
      if (anim.motor.some(function (o) { return o.jalur !== jBaru && (jadiMobil || o.jenis === 'mobil'); })) { anim.tMotor = 300; break spawnMotor; }
      if (jadiMobil) {
        var daftarReg = TRAFFIC_REGIONAL[ikL] || TRAFFIC_REGIONAL.asean;
        var pilihReg = daftarReg[Math.floor(Math.random() * daftarReg.length)];
        var warnaMobil = ['#f0ede6', '#2b2f36', '#b8bcc0', '#c83e36', '#2e5c8a', '#7c858e'][Math.floor(Math.random() * 6)];
        anim.motor.push({ jenis: 'mobil', bentuk: pilihReg.bentuk, modelId: pilihReg.id, sk: pilihReg.sk || 1, iklim: ikL,
          x: kanan ? -110 : W + 110, arah: kanan ? 1 : -1, jalur: kanan ? 0 : 1,
          v: 155 + Math.random() * 95, warna: warnaMobil });
      } else {
        var tipeList = ikL === 'eropa' ? ['vespa', 'vespa', 'maxi', 'sport']
          : ikL === 'gurun' ? ['sport', 'maxi']
          : ikL === 'asia_timur' ? ['vespa', 'maxi', 'sport']
          : ['skutik', 'skutik', 'maxi', 'sport'];
        var tipe = tipeList[Math.floor(Math.random() * tipeList.length)];
        var warna = ['#d9443a', '#2f6fb0', '#23262b', '#e8e4da', '#2f8f5b', '#d48b1c'][Math.floor(Math.random() * 6)];
        anim.motor.push({ jenis: 'motor', tipe: tipe, iklim: ikL, x: kanan ? -70 : W + 70, arah: kanan ? 1 : -1, jalur: kanan ? 0 : 1,
          v: 175 + Math.random() * 115, warna: warna, jaket: ['#2e4057', '#1f6f50', '#333', '#6b4a36', '#3d5a80', '#b91c1c', '#d97706', '#7c3aed', '#0e7490', '#be185d', '#4d7c0f', '#64748b'][Math.floor(Math.random() * 12)],
          helm: ['#f2a516', '#f4f4f0', '#1f8a80', '#1d1f23', '#d9443a'][Math.floor(Math.random() * 5)] });
      }
      }
    }
    var lajuFaktor = Math.min(Math.max(kec, 0.5), 2.2);
    anim.motor.forEach(function (mt) { mt.x += mt.arah * mt.v * dt / 1000 * lajuFaktor; mt.roda = (mt.roda || 0) + mt.v * dt / 1000 * 0.5; });
    /* P322: kendaraan satu lajur tidak saling menembus: yang di belakang mengikuti kecepatan yang di depan dengan jarak aman */
    anim.motor.forEach(function (mt) {
      var hw = mt.jenis === 'mobil' ? 105 : 55, ld = null, jd = 1e9;
      anim.motor.forEach(function (o) {
        if (o === mt || o.jalur !== mt.jalur || o.arah !== mt.arah) return;
        var dj = mt.arah * (o.x - mt.x);
        if (dj > 0 && dj < jd) { jd = dj; ld = o; }
      });
      if (ld) {
        var gap = hw + (ld.jenis === 'mobil' ? 105 : 55) + 24;
        if (jd < gap) { mt.x = ld.x - mt.arah * gap; mt.v = Math.min(mt.v, ld.v); }
      }
    });
    anim.motor = anim.motor.filter(function (mt) { return mt.x > -130 && mt.x < W + 130; });
    /* Animasi pejalan kaki lalu-lalang di trotoar/pinggir jalan (ramai siang, sepi tengah malam) */
    var jamP = ((m || 480) % 1440) / 60;
    var ramaiP = ((jamP >= 6 && jamP < 21) ? 1.15 : 0.25) * Math.max(0.5, padatKota * 0.85);
    anim.tPejalan -= dt * Math.max(0.5, kec);
    if (anim.tPejalan <= 0 && anim.pejalan.length < maxPejalan) {
      anim.tPejalan = (1800 + Math.random() * 2600) / ramaiP;
      var keKanan = Math.random() < 0.5;
      anim.pejalan.push({
        x: keKanan ? -28 : W + 28,
        arah: keKanan ? 1 : -1,
        v: 24 + Math.random() * 18,
        skala: 0.90 + Math.random() * 0.12,
        baju: ['#d9534f', '#2e7d9b', '#3f8f5b', '#e29e2e', '#7c5aa8', '#f0f2f5', '#2c3e50'][Math.floor(Math.random() * 7)],
        celana: ['#2b3540', '#3d4c5c', '#1f2937', '#54433a'][Math.floor(Math.random() * 4)],
        kulit: ['#fff6ef', '#fdf0e4', '#fff2ee', '#f9e3cb', '#f4d8bc'][Math.floor(Math.random() * 5)],
        rambut: (ikL === 'eropa' ? ['#b88a44', '#6d4c3d', '#3b2b23', '#d4a962', '#261e1b'] : ['#1b1817', '#332620', '#2b2421'])[Math.floor(Math.random() * (ikL === 'eropa' ? 5 : 3))],
        payung: ['#1f8a80', '#d9443a', '#2563eb', '#f59e0b', '#7c3aed'][Math.floor(Math.random() * 5)],
        hijab: Math.random() < (ikL === 'eropa' ? 0.05 : ikL === 'asia_timur' ? 0.03 : ikL === 'gurun' ? 0.55 : 0.38),
        fase: Math.random() * 10
      });
      var pjB = anim.pejalan[anim.pejalan.length - 1];
      pjB.cewek = pjB.hijab || Math.random() < 0.4;
      pjB.rok = pjB.cewek && Math.random() < 0.45;
      pjB.lenganPanjang = pjB.hijab ? true : Math.random() < 0.25;
      pjB.kerah = !pjB.cewek && Math.random() < 0.4;
      pjB.tas = Math.random() < 0.4 ? ['#7c4a2d', '#1f2937', '#9a3412', '#334155'][Math.floor(Math.random() * 4)] : null;
      pjB.topi = !pjB.cewek && Math.random() < 0.2 ? ['#1f2937', '#b91c1c', '#e2e8f0'][Math.floor(Math.random() * 3)] : null;
      pjB.warnaHijab = ['#f1e4d3', '#1f2937', '#7f1d1d', '#475569', '#d6b6a0', '#14532d'][Math.floor(Math.random() * 6)];
      if (pjB.rok) pjB.celana = ['#334155', '#7c2d12', '#1e293b', '#57534e'][Math.floor(Math.random() * 4)];
    }
    anim.pejalan.forEach(function (pj) { pj.x += pj.arah * pj.v * dt / 1000 * Math.min(1.6, lajuFaktor); });
    anim.pejalan = anim.pejalan.filter(function (pj) { return pj.x > -45 && pj.x < W + 45; });
  }
  function gambarPejalanKaki(pj, yTrotoar, t, hujan) {
    /* P179: pejalan kaki proporsional — sendi lutut/siku, bahu, leher, sepatu, rambut/hijab, tas, bayangan */
    var sk = (pj.skala || 0.9) * 1.15, p = t / 150 + pj.fase;
    var cewek = pj.cewek != null ? pj.cewek : !!pj.hijab;
    var kulit = pj.kulit, kulitG = geserHex(kulit, -28), baju = pj.baju, bajuG = geserHex(baju, -38), bajuT = geserHex(baju, 26);
    var cel = pj.celana, celG = geserHex(cel, -22);
    function kaki(fs) {
      var th = 0.42 * Math.sin(p + fs), bend = 0.12 + 0.55 * Math.max(0, Math.sin(p + fs - 1.4));
      var kx = Math.sin(th) * 14.5, ky = -30 + Math.cos(th) * 14.5, sh = th - bend;
      return { kx: kx, ky: ky, ax: kx + Math.sin(sh) * 13.5, ay: ky + Math.cos(sh) * 13.5 };
    }
    var kA = kaki(0), kB = kaki(Math.PI);
    var bob = Math.max(kA.ay, kB.ay) - (-2.6);
    cx.save();
    cx.translate(pj.x, yTrotoar);
    cx.scale(pj.arah * sk, sk);
    var bg = cx.createRadialGradient(0, 0.5, 1, 0, 0.5, 13);
    bg.addColorStop(0, 'rgba(0,0,0,0.30)'); bg.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = bg; cx.beginPath(); cx.ellipse(0, 0.5, 13, 3.4, 0, 0, Math.PI * 2); cx.fill();
    cx.translate(0, -bob);
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    function gambarKaki(k, warna, sepatu) {
      cx.strokeStyle = warna; cx.lineWidth = 5.4;
      cx.beginPath(); cx.moveTo(0, -30); cx.lineTo(k.kx, k.ky); cx.lineTo(k.ax, k.ay); cx.stroke();
      if (pj.rok) { cx.strokeStyle = kulitG; cx.lineWidth = 3.6; cx.beginPath(); cx.moveTo(k.kx * 0.6, k.ky); cx.lineTo(k.ax, k.ay - 1); cx.stroke(); }
      cx.fillStyle = sepatu; cx.beginPath(); cx.ellipse(k.ax + 2.6, k.ay + 1, 4.4, 2.2, 0, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,0.35)'; cx.fillRect(k.ax - 1.4, k.ay + 2.2, 7.6, 0.8);
    }
    function lengan(fs, warnaKulit, warnaLengan) {
      var ua = -0.48 * Math.sin(p + fs), fa = ua + 0.28 + 0.18 * Math.max(0, Math.sin(p + fs));
      var ex = Math.sin(ua) * 11, ey = -46 + Math.cos(ua) * 11, hx = ex + Math.sin(fa) * 10, hy = ey + Math.cos(fa) * 10;
      cx.strokeStyle = warnaKulit; cx.lineWidth = 3.4;
      cx.beginPath(); cx.moveTo(0, -46); cx.lineTo(ex, ey); cx.lineTo(hx, hy); cx.stroke();
      cx.strokeStyle = warnaLengan; cx.lineWidth = 4.6;
      cx.beginPath(); cx.moveTo(0, -46.5); cx.lineTo(ex * (pj.lenganPanjang ? 1 : 0.6), -46 + (ey + 46) * (pj.lenganPanjang ? 1 : 0.6)); if (pj.lenganPanjang) cx.lineTo(ex + (hx - ex) * 0.8, ey + (hy - ey) * 0.8); cx.stroke();
      cx.fillStyle = warnaKulit; cx.beginPath(); cx.arc(hx, hy + 0.8, 2.1, 0, Math.PI * 2); cx.fill();
    }
    /* sisi jauh (lebih gelap) */
    gambarKaki(kB, celG, '#111827');
    lengan(Math.PI, kulitG, bajuG);
    /* tas selempang di belakang */
    if (pj.tas) { cx.strokeStyle = '#3f2a1d'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(3, -47); cx.lineTo(-5, -30); cx.stroke(); kotakBulat(-9.5, -33, 7, 8, 1.6, pj.tas); kotak(-9.5, -31, 7, 1, 'rgba(0,0,0,0.2)'); }
    gambarKaki(kA, cel, '#1f2937');
    /* rok */
    if (pj.rok) {
      cx.fillStyle = cel; cx.beginPath(); cx.moveTo(-4.6, -33); cx.lineTo(4.4, -33); cx.lineTo(7.5, -17); cx.lineTo(-7, -17); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(0,0,0,0.15)'; cx.beginPath(); cx.moveTo(-4.6, -33); cx.lineTo(-1, -33); cx.lineTo(-2, -17); cx.lineTo(-7, -17); cx.closePath(); cx.fill();
    }
    /* badan (baju) dengan bayangan samping */
    var tg = cx.createLinearGradient(-5, 0, 6, 0);
    tg.addColorStop(0, bajuG); tg.addColorStop(0.55, baju); tg.addColorStop(1, bajuT);
    cx.fillStyle = tg;
    cx.beginPath();
    cx.moveTo(-4.2, -49); cx.quadraticCurveTo(1, -51, 4.6, -48.5);
    cx.quadraticCurveTo(cewek ? 6.6 : 5.6, -44, 4.6, -38);
    cx.lineTo(4.8, pj.rok ? -32 : -29.5); cx.lineTo(-4.8, pj.rok ? -32 : -29.5);
    cx.quadraticCurveTo(-5.6, -40, -4.2, -49); cx.closePath(); cx.fill();
    if (!pj.rok) { kotak(-4.8, -31.2, 9.6, 1.6, '#27272a'); }
    if (pj.kerah) { cx.fillStyle = bajuT; cx.beginPath(); cx.moveTo(0, -50); cx.lineTo(4, -48.6); cx.lineTo(1.5, -46.5); cx.closePath(); cx.fill(); }
    /* leher & kepala */
    kotak(-0.6, -53, 3, 4.5, kulitG);
    var hg = cx.createRadialGradient(2.5, -57.5, 1, 1, -55.5, 7);
    hg.addColorStop(0, geserHex(kulit, 10)); hg.addColorStop(1, kulitG);
    cx.fillStyle = hg; cx.beginPath(); cx.ellipse(1, -56, 5.3, 6.1, 0, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.moveTo(5.8, -56.5); cx.lineTo(7.2, -54.2); cx.lineTo(5.6, -53.6); cx.closePath(); cx.fill();
    cx.fillStyle = '#1f1a17'; cx.beginPath(); cx.arc(4.2, -57, 0.75, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = 'rgba(31,26,23,0.7)'; cx.lineWidth = 0.6; cx.beginPath(); cx.moveTo(3.2, -58.6); cx.lineTo(5.4, -58.8); cx.stroke();
    cx.strokeStyle = geserHex(kulit, -55); cx.lineWidth = 0.7; cx.beginPath(); cx.moveTo(3.8, -52.6); cx.lineTo(5.6, -52.9); cx.stroke();
    if (pj.hijab) {
      cx.fillStyle = pj.warnaHijab || bajuG;
      cx.beginPath(); cx.moveTo(4.6, -60.5); cx.quadraticCurveTo(1, -64.5, -4.4, -60.5); cx.quadraticCurveTo(-7.4, -54, -5.2, -45); cx.lineTo(5, -45.5);
      cx.quadraticCurveTo(3.2, -49.5, 4.4, -52); cx.quadraticCurveTo(2.8, -55, 4.6, -60.5); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,0.18)'; cx.beginPath(); cx.moveTo(4.6, -60.5); cx.quadraticCurveTo(1, -64.5, -4.4, -60.5); cx.quadraticCurveTo(0, -62.6, 4.6, -60.5); cx.fill();
    } else {
      cx.fillStyle = pj.rambut;
      cx.beginPath(); cx.moveTo(5.6, -58.6); cx.quadraticCurveTo(4, -63.6, -1, -62.6); cx.quadraticCurveTo(-5.4, -61.6, -4.6, -55);
      if (cewek) { cx.quadraticCurveTo(-5.6, -48, -3.4, -44.5); cx.lineTo(-1.6, -50); }
      else cx.lineTo(-2.4, -53.6);
      cx.quadraticCurveTo(0.2, -57.5, 1.4, -58.4); cx.quadraticCurveTo(3.6, -58.2, 5.6, -58.6); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,0.12)'; cx.beginPath(); cx.ellipse(0.5, -61.2, 3.2, 1, -0.2, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = kulitG; cx.beginPath(); cx.ellipse(-0.6, -55.6, 1.1, 1.6, 0, 0, Math.PI * 2); cx.fill();
    }
    if (pj.topi && !pj.hijab) { cx.fillStyle = pj.topi; cx.beginPath(); cx.ellipse(0.4, -61, 5.6, 2.8, 0, Math.PI, 0); cx.fill(); kotak(3, -61.4, 5.6, 1.3, pj.topi); }
    /* sisi dekat */
    lengan(0, kulit, baju);
    /* payung saat hujan */
    if (hujan) {
      cx.strokeStyle = '#334155'; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(5, -38); cx.lineTo(4, -72); cx.stroke();
      var ug = cx.createLinearGradient(0, -86, 0, -70);
      ug.addColorStop(0, geserHex(pj.payung, 30)); ug.addColorStop(1, geserHex(pj.payung, -30));
      cx.fillStyle = ug;
      cx.beginPath(); cx.moveTo(-14, -70);
      for (var u = 0; u < 4; u++) cx.quadraticCurveTo(-14 + u * 7.25 + 3.6, -73.5, -14 + (u + 1) * 7.25, -70);
      cx.quadraticCurveTo(14, -84, 4, -85.5); cx.quadraticCurveTo(-8, -85, -14, -70); cx.closePath(); cx.fill();
      cx.strokeStyle = 'rgba(0,0,0,0.25)'; cx.lineWidth = 0.6;
      for (var r2 = 1; r2 < 4; r2++) { cx.beginPath(); cx.moveTo(4, -85.5); cx.lineTo(-14 + r2 * 7.25, -70); cx.stroke(); }
    }
    cx.restore();
  }
  function gambarMotor(mt, jalan, m, t) {
    /* Lajur kiri Indonesia: ke kanan (arah 1) di lajur atas (jalan+24), ke kiri (arah -1) di lajur bawah (jalan+72) */
    var y = jalan + 24 + mt.jalur * 48, d = mt.arah;
    if (mt.jenis === 'mobil') {
      /* P673: mobil lalu lintas 100% regional (Eropa = Golf 8, Octavia, 208, Clio, Fiat 500e, Leon, Duster, Sprinter, BMW, dll.) */
      var idLalin = mt.modelId;
      if (!idLalin) {
        var daftarFb = TRAFFIC_REGIONAL[mt.iklim || anim._iklimLalin || 'asean'] || TRAFFIC_REGIONAL.asean;
        var hsh = 0, sW = String(mt.warna || mt.bentuk || 'a');
        for (var hi = 0; hi < sW.length; hi++) hsh = (hsh * 31 + sW.charCodeAt(hi)) & 1023;
        var pickFb = daftarFb[hsh % daftarFb.length];
        idLalin = pickFb.id;
        mt.modelId = idLalin;
        mt.bentuk = pickFb.bentuk;
      }
      if (!mt._kotorSeed) mt._kotorSeed = (hsh || Math.floor(Math.random() * 991)) + 7;
      var skLalin = skalaMobilPemain(mt) * (mt.sk || 1);
      var ktLalin = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, mt._kotorSeed, mt.iklim || anim._iklimLalin);
      cx.save();
      cx.translate(mt.x, y + 10);
      cx.scale(d * skLalin, skLalin);
      gambarMobilRealistis(mt.bentuk, null, mt.roda || 0, gelap(m) > 0.35 || (_cahayaAdegan.hujan || 0) >= 2, idLalin, { adaSupir: true, baju: '#334155', kotor: ktLalin.kotor, jenisKotor: ktLalin.jenisKotor, lunturHujan: ktLalin.lunturHujan, gp: _cahayaAdegan.gp, senja: _cahayaAdegan.senja, mendung: _cahayaAdegan.mendung, basah: _cahayaAdegan.basah });
      cx.restore();
      return;
    }
    if (g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.gambarCanvas) {
      var idMtrL = mt.modelMotorId;
      if (!idMtrL) {
        var ikM = mt.iklim || anim._iklimLalin || 'asean';
        var poolM = ikM === 'eropa'
          ? (mt.tipe === 'sport' ? ['cbr150', 'ninja250', 'zx25r'] : mt.tipe === 'maxi' ? ['xmax250', 'forza250', 'vespagts'] : ['vespa', 'vespasprint', 'vespagts', 'vespa946', 'vespalx125', 'lambrettav200'])
          : ikM === 'gurun'
            ? ['xmax250', 'forza250', 'ninja250', 'zx25r']
            : ikM === 'asia_timur'
              ? (mt.tipe === 'sport' ? ['cbr150', 'r15', 'ninja250'] : ['pcx160', 'nmax', 'xmax250', 'forza250', 'vespa'])
              : (mt.tipe === 'sport' ? ['cbr150', 'r15', 'ninja250', 'gsxr150', 'zx25r']
                : mt.tipe === 'maxi' ? ['nmax', 'pcx160', 'aerox', 'adv160', 'xmax250']
                : ['beat', 'vario160', 'scoopy', 'mio', 'fazzio', 'supra', 'satriafu', 'vespa']);
        var hm2 = 0, sw2 = String(mt.warna || mt.jaket || 'm');
        for (var hj = 0; hj < sw2.length; hj++) hm2 = (hm2 * 31 + sw2.charCodeAt(hj)) & 1023;
        idMtrL = poolM[hm2 % poolM.length];
        mt.modelMotorId = idMtrL;
      }
      if (!mt._kotorSeed) mt._kotorSeed = (hm2 || Math.floor(Math.random() * 991)) + 17;
      var skMtrL = skalaMotor(idMtrL);
      var ktMtrL = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, mt._kotorSeed, mt.iklim || anim._iklimLalin);
      cx.save(); cx.translate(mt.x, y + 12); cx.scale(d * skMtrL, skMtrL);
      var gyL = g.KK_MOTOR_DESAIN.gambarCanvas(cx, idMtrL, mt.roda || 0, null, { jalan: true, kotor: ktMtrL.kotor, jenisKotor: ktMtrL.jenisKotor, lunturHujan: ktMtrL.lunturHujan, gp: _cahayaAdegan.gp, senja: _cahayaAdegan.senja, mendung: _cahayaAdegan.mendung, basah: _cahayaAdegan.basah });
      setStang(idMtrL);
      orangMotor(xDudukMotor(idMtrL), mt.jaket || '#1f9a3f', mt.helm || '#1e293b', true, false, gyL === 'sport', null, 'cowok', gyL);
      _poseId = null;
      cx.restore();
      return;
    }
    cx.save(); cx.translate(mt.x, y); cx.scale(d, 1);
    var pt = mt.roda || 0;
    /* bayangan */
    cx.fillStyle = 'rgba(0,0,0,.26)'; cx.beginPath(); cx.ellipse(0, 13, 29, 4.2, 0, 0, Math.PI * 2); cx.fill();
    /* roda depan & belakang bervelg palang */
    [-19, 19].forEach(function (rx) {
      bulat(rx, 5, 8.5, '#191b1e');
      bulat(rx, 5, 4.8, '#8d969e');
      cx.strokeStyle = '#3a4046'; cx.lineWidth = 1.2; cx.beginPath();
      for (var s = 0; s < 3; s++) { var a = pt + s * Math.PI / 3; cx.moveTo(rx + Math.cos(a) * 4.5, 5 + Math.sin(a) * 4.5); cx.lineTo(rx - Math.cos(a) * 4.5, 5 - Math.sin(a) * 4.5); }
      cx.stroke();
      bulat(rx, 5, 1.8, '#cfd6dc');
    });
    /* knalpot */
    cx.strokeStyle = '#555c63'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-24, 3); cx.lineTo(-8, 6); cx.stroke();
    if (mt.tipe === 'sport') {
      /* motor sport (CBR / R15 / Ninja): fairing aerodinamis, tangki menonjol, buntut runcing */
      cx.fillStyle = mt.warna;
      cx.beginPath(); cx.moveTo(-24, -10); cx.lineTo(-4, -10); cx.lineTo(12, -16); cx.lineTo(24, -10); cx.lineTo(18, 2); cx.lineTo(-8, 2); cx.closePath(); cx.fill();
      kotakBulat(-22, -11, 14, 4, 2, '#1f2226'); /* jok split */
      kotakBulat(-2, -16, 13, 7, 3, mt.warna); /* tangki */
      /* windshield sport */
      cx.fillStyle = 'rgba(170,215,240,.75)';
      cx.beginPath(); cx.moveTo(15, -14); cx.lineTo(23, -10); cx.lineTo(19, -20); cx.closePath(); cx.fill();
      /* fork depan */
      cx.strokeStyle = '#b9933a'; cx.lineWidth = 2.4; cx.beginPath(); cx.moveTo(19, 5); cx.lineTo(14, -13); cx.stroke();
      /* pengendara merunduk */
      kotak(-8, -12, 6, 13, '#26323c');
      cx.save(); cx.translate(-3, -24); cx.rotate(0.45);
      kotakBulat(-7, 0, 14, 17, 5, mt.jaket);
      cx.restore();
      bulat(4, -27, 7.5, mt.helm);
      kotakBulat(5, -29, 7, 4, 1.5, 'rgba(20,30,40,.85)'); /* visor */
    } else if (mt.tipe === 'maxi') {
      /* maxi-skutik (NMAX / PCX): bodi bongsor + windshield tinggi */
      cx.fillStyle = mt.warna;
      cx.beginPath(); cx.moveTo(-25, -8); cx.lineTo(-2, -7); cx.lineTo(6, -2); cx.lineTo(15, -15); cx.lineTo(24, -11); cx.lineTo(20, 3); cx.lineTo(-21, 3); cx.closePath(); cx.fill();
      kotakBulat(-22, -12, 22, 6, 3, '#23262b'); /* jok lebar */
      /* windshield tinggi */
      cx.fillStyle = 'rgba(180,220,245,.7)';
      cx.beginPath(); cx.moveTo(15, -14); cx.lineTo(22, -12); cx.lineTo(19, -24); cx.lineTo(14, -22); cx.closePath(); cx.fill();
      cx.strokeStyle = '#4a525a'; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(19, 5); cx.lineTo(15, -12); cx.stroke();
      /* pengendara tegak santai */
      kotak(-5, -10, 6, 13, '#2b3945');
      kotakBulat(-11, -26, 13, 19, 5, mt.jaket);
      cx.strokeStyle = mt.jaket; cx.lineWidth = 3.5; cx.beginPath(); cx.moveTo(-2, -21); cx.lineTo(12, -16); cx.stroke();
      bulat(-4, -33, 7.2, mt.helm);
      kotakBulat(-1, -35, 6.5, 4, 1.5, 'rgba(20,30,40,.8)');
    } else {
      /* skutik harian (BeAT / Vario): dek rata, bodi depan meruncing, lampu LED */
      cx.fillStyle = mt.warna;
      cx.beginPath(); cx.moveTo(-23, -8); cx.lineTo(-4, -7); cx.lineTo(2, 1); cx.lineTo(12, 1); cx.lineTo(15, -16); cx.lineTo(22, -13); cx.lineTo(19, 2); cx.lineTo(-19, 2); cx.closePath(); cx.fill();
      kotakBulat(-21, -11, 18, 5, 2.5, '#222'); /* jok */
      kotak(13, -19, 4, 6, '#333'); /* batok setang */
      cx.strokeStyle = '#555'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(19, 5); cx.lineTo(15, -14); cx.stroke();
      /* pengendara */
      kotak(-3, -10, 5.5, 13, '#2c3a47');
      kotakBulat(-10, -25, 12, 18, 5, mt.jaket);
      cx.strokeStyle = mt.jaket; cx.lineWidth = 3.2; cx.beginPath(); cx.moveTo(-2, -20); cx.lineTo(12, -16); cx.stroke();
      bulat(-4, -32, 7, mt.helm);
      kotakBulat(-1, -34, 6, 3.6, 1.5, 'rgba(20,30,40,.8)');
    }
    /* lampu depan & belakang */
    kotak(21, -11, 3, 4, '#fff4b8');
    kotak(-24, -8, 2.5, 4, '#e03c31');
    if (gelap(m) > 0.4) {
      var gr = cx.createRadialGradient(24, -9, 0, 24, -9, 46);
      gr.addColorStop(0, 'rgba(255,244,190,.55)'); gr.addColorStop(1, 'rgba(255,244,190,0)');
      cx.fillStyle = gr; cx.fillRect(20, -34, 56, 52);
    }
    cx.restore();
  }
  function geserHex(hexStr, d) {
    var h = hex(hexStr || '#cbd5e1');
    return 'rgb(' + Math.max(0, Math.min(255, h[0] + d)) + ',' + Math.max(0, Math.min(255, h[1] + d)) + ',' + Math.max(0, Math.min(255, h[2] + d)) + ')';
  }
  var PROFIL_MOBIL = {
    airev: 'micro',
    ayla: 'hatch', agya: 'hatch', brio: 'hatch', binguoev: 'hatch', cloudev: 'hatch',
    calya: 'lmpv', sigra: 'lmpv', xenia: 'lmpv', avanza: 'lmpv', avanzahev27: 'lmpv', ertiga: 'lmpv', terios: 'csuv', rush: 'csuv', xl7: 'csuv', veloz: 'lmpv', xpander: 'lmpv', stargazer: 'lmpv', bydm6: 'lmpv',
    innova: 'innova', zenix: 'innova', zenix27: 'innova',
    raize: 'csuv', brv: 'csuv', yariscross: 'csuv', atto3: 'csuv', creta: 'csuv', hrv: 'csuv', hrvhev26: 'csuv', crv: 'csuv', ioniq5: 'csuv', sealion7: 'csuv',
    fortuner: 'bigsuv', fortuner28: 'bigsuv', pajerosport: 'bigsuv', palisade: 'bigsuv', landcruiser: 'bigsuv',
    jimny: 'boxy4x4', mercg63: 'boxy4x4',
    alphard: 'luxvan', vellfire: 'luxvan', lexuslm: 'luxvan',
    hiace: 'vancom', staria: 'staria',
    civicrs: 'sedan', bydseal: 'sedan', camry: 'sedan', model3: 'sedan', bmw330i: 'sedan',
    gr86: 'sport', porsche911: 'sport',
    granmax: 'pikap', carry: 'pikap', l300: 'pikap', traga: 'pikap',
    hilux: 'pikapdc', hiluxdc: 'pikapdc', triton: 'pikapdc'
  };
  function profilMobilDari(id, bentuk) {
    var bid = String(id || '').replace(/-bekas$/, '');
    if (PROFIL_MOBIL[bid]) return PROFIL_MOBIL[bid];
    if (bentuk === 'van') return 'luxvan';
    if (bentuk === 'sport') return 'sport';
    if (bentuk === 'sedan') return 'sedan';
    if (bentuk === 'suv') return 'csuv';
    if (bentuk === 'hatch') return 'hatch';
    if (bentuk === 'pikap') return 'pikap';
    return 'lmpv';
  }
  var _cahayaAdegan = { gp: 0, senja: false, mendung: false, basah: false, hujan: 0, lunturMobil: 0, lunturMotor: 0, sunDir: 0, suhuC: 27 };
  /* P680: Logika kotor/lumpur mobil & motor NPC realistis mengikuti permukaan jalan & cuaca saat itu! */
  function kotorNpcUntukJalan(bio, lvlHujan, seed, iklim) {
    var mud = (bio && typeof bio.mud === 'number') ? bio.mud : 0;
    var holes = (bio && typeof bio.holes === 'number') ? bio.holes : 0;
    var wet = (bio && typeof bio.wet === 'number') ? bio.wet : 0;
    var hj = Math.max(0, Number(lvlHujan) || 0);
    var v = acak((Math.abs(Math.floor(seed || 1)) % 997) + 13); /* variasi tiap kendaraan 0..1 */
    if (mud > 0.14) {
      /* Jalan tanah/lumpur: semua kendaraan yang melintas ikut terciprat lumpur realistis (bukan bersih kinclong!) */
      var dasarM = 3.2 + mud * 5.2 + (hj > 0 ? 1.1 : 0);
      var kM = Math.max(2.5, Math.min(9.5, dasarM * (0.76 + v * 0.44)));
      var luntM = hj > 0 ? Math.min(0.75, 0.35 + hj * 0.18 + v * 0.12) : 0;
      return { kotor: Math.round(kM * 10) / 10, jenisKotor: 'lumpur', lunturHujan: luntM };
    }
    if (hj >= 1 || wet > 0.35) {
      /* Hujan di aspal: cipratan air jalanan di bodi bawah, bodi atas terbilas hujan */
      var kH = Math.max(1.2, Math.min(4.2, (1.4 + hj * 0.85 + holes * 1.4) * (0.72 + v * 0.55)));
      return { kotor: Math.round(kH * 10) / 10, jenisKotor: holes > 0.42 ? 'lumpur' : 'hujan', lunturHujan: Math.min(0.85, 0.55 + hj * 0.14) };
    }
    if (holes > 0.35 || iklim === 'gurun') {
      /* Jalan rusak berkerikil atau gurun pasir: berdebu tipis sampai sedang */
      var kD = Math.max(1.5, Math.min(5.5, (iklim === 'gurun' ? 2.8 : 2.2 + holes * 2.5) * (0.68 + v * 0.6)));
      return { kotor: Math.round(kD * 10) / 10, jenisKotor: 'debu', lunturHujan: 0 };
    }
    /* Aspal kota kering: mayoritas bersih, sebagian berdebu halus tipis wajar */
    var kKota = v > 0.62 ? Math.round((0.8 + (v - 0.62) * 3.2) * 10) / 10 : 0;
    return { kotor: kKota, jenisKotor: kKota > 0 ? 'debu' : '', lunturHujan: 0 };
  }
  function gambarEfekLalinNpc(x, y, arah, sk, gp, wet, mud, lvlHujan, t) {
    /* P680: Kepulan lumpur/air ban & pantulan lampu mobil NPC di aspal basah / malam */
    var tm = (t || 0) * 0.001;
    var sK = sk || 0.72;
    cx.save();
    if (mud > 0.20 || wet > 0.22 || lvlHujan >= 1) {
      var isMud = mud > 0.20;
      var colP = isMud ? 'rgba(116,74,40,' : 'rgba(203,213,225,';
      var bX = x - arah * 44 * sK, bY = y + 2 * sK;
      for (var pi = 0; pi < 3; pi++) {
        var ph = (tm * 3.1 + pi * 0.33) % 1;
        var aP = (1 - ph) * (isMud ? Math.min(0.42, 0.16 + mud * 0.28) : Math.min(0.32, 0.14 + wet * 0.20));
        cx.fillStyle = colP + aP.toFixed(3) + ')';
        cx.beginPath();
        cx.arc(bX - arah * ph * 34 * sK, bY - ph * 10 * sK, (3.2 + ph * 6.5) * sK, 0, Math.PI * 2);
        cx.fill();
      }
    }
    if ((gp > 0.25 || lvlHujan >= 2) && wet > 0.10) {
      var aRef = Math.min(0.40, (0.14 + gp * 0.24) * Math.min(1, wet + 0.25));
      var hx = x + arah * 54 * sK, tx = x - arah * 48 * sK, ry = y + 9 * sK;
      var gH = cx.createRadialGradient(hx + arah * 16 * sK, ry, 2, hx + arah * 16 * sK, ry, 34 * sK);
      gH.addColorStop(0, 'rgba(224,242,254,' + aRef.toFixed(3) + ')');
      gH.addColorStop(1, 'rgba(224,242,254,0)');
      cx.fillStyle = gH;
      cx.beginPath(); cx.ellipse(hx + arah * 16 * sK, ry, 34 * sK, 5.5 * sK, 0, 0, Math.PI * 2); cx.fill();
      var gT = cx.createRadialGradient(tx, ry, 1, tx, ry, 18 * sK);
      gT.addColorStop(0, 'rgba(239,68,68,' + (aRef * 0.9).toFixed(3) + ')');
      gT.addColorStop(1, 'rgba(239,68,68,0)');
      cx.fillStyle = gT;
      cx.beginPath(); cx.ellipse(tx, ry, 18 * sK, 4 * sK, 0, 0, Math.PI * 2); cx.fill();
    }
    cx.restore();
  }
  function gambarMobilRealistis(bentuk, w, pt, lampuNyala, id, opt) {
    /* P81 + P538 + P676 + P680: 100% Desain Kode Asli Spesifik Model + pencahayaan atmosferik, arah matahari, uap dingin & luntur hujan */
    if (g.KK_MOBIL_DESAIN && g.KK_MOBIL_DESAIN.gambarCanvas) {
      var oM = opt ? Object.assign({}, opt) : {};
      if (oM.gp == null) oM.gp = _cahayaAdegan.gp;
      if (oM.senja == null) oM.senja = _cahayaAdegan.senja;
      if (oM.mendung == null) oM.mendung = _cahayaAdegan.mendung;
      if (oM.basah == null) oM.basah = _cahayaAdegan.basah;
      if (oM.sunDir == null) oM.sunDir = _cahayaAdegan.sunDir || 0;
      if (oM.suhuC == null) oM.suhuC = _cahayaAdegan.suhuC != null ? _cahayaAdegan.suhuC : 27;
      if (oM.lunturHujan == null && (oM.kotor || 0) > 0) oM.lunturHujan = _cahayaAdegan.lunturMobil || 0;
      g.KK_MOBIL_DESAIN.gambarCanvas(cx, id, bentuk, pt, lampuNyala, oM.warnaCat || null, oM);
      return;
    }
    var prof = profilMobilDari(id, bentuk);
    var isSport = prof === 'sport', isBoxy = prof === 'boxy4x4', isBig = prof === 'bigsuv' || isBoxy;
    var isVan = prof === 'luxvan' || prof === 'vancom' || prof === 'staria';
    var isMicro = prof === 'micro';
    var kaliperMerah = isSport || prof === 'sedan' || id === 'mercg63' || id === 'fortuner' || id === 'fortuner28' || id === 'pajerosport' || id === 'sealion7';

    /* Bayangan lembut bawah mobil */
    var lenHalf = isMicro ? 36 : prof === 'hatch' ? 49 : isVan || isBig || prof === 'pikapdc' ? 62 : 58;
    cx.fillStyle = 'rgba(0,0,0,.46)';
    cx.beginPath(); cx.ellipse(0, 2, lenHalf + 4, 6.2, 0, 0, Math.PI * 2); cx.fill();

    /* Gradien metalik 3D bodi */
    var topY = isVan ? -52 : isBig ? -49 : prof === 'innova' || prof === 'csuv' ? -45 : prof === 'lmpv' ? -43 : isMicro ? -40 : prof === 'hatch' ? -39 : isSport ? -32 : -36;
    var bg = cx.createLinearGradient(0, topY, 0, 0);
    bg.addColorStop(0, geserHex(w, 46));
    bg.addColorStop(0.36, geserHex(w, 10));
    bg.addColorStop(0.55, geserHex(w, -28));
    bg.addColorStop(0.68, geserHex(w, 16));
    bg.addColorStop(1, geserHex(w, -58));

    var glG = cx.createLinearGradient(0, topY + 2, 0, -20);
    glG.addColorStop(0, '#090f1a');
    glG.addColorStop(0.62, '#1e293b');
    glG.addColorStop(1, '#38bdf866');

    var rxA = isMicro ? -22 : prof === 'hatch' ? -31 : isBig || prof === 'pikapdc' ? -38 : -36;
    var rxB = isMicro ? 22 : prof === 'hatch' ? 31 : isBig || prof === 'pikapdc' ? 38 : 36;
    var rBan = isMicro ? 8.5 : isBig || prof === 'pikapdc' ? 12.6 : isSport ? 10.6 : 11;

    if (prof === 'pikap') {
      /* Gran Max / Carry / L300 / Traga: pikap pesek bak luas */
      cx.fillStyle = bg;
      kotakBulat(-58, -24, 72, 16, 3, bg);
      kotak(-58, -26, 72, 3, '#94a3b8');
      cx.fillStyle = bg;
      cx.beginPath();
      cx.moveTo(14, -8); cx.lineTo(14, -44); cx.lineTo(44, -44); cx.lineTo(54, -24); cx.lineTo(57, -8);
      cx.closePath(); cx.fill();
      cx.fillStyle = glG;
      cx.beginPath(); cx.moveTo(19, -24); cx.lineTo(19, -40); cx.lineTo(42, -40); cx.lineTo(50, -24); cx.closePath(); cx.fill();
      kotak(53, -21, 5, 5.5, '#e0f2fe'); kotak(-59, -21, 4, 6, '#ef4444');
    } else if (prof === 'pikapdc') {
      /* Hilux / Triton: pikap bermoncong gagah + rollbar */
      cx.fillStyle = bg;
      cx.beginPath();
      cx.moveTo(-60, -9); cx.lineTo(-60, -27); cx.lineTo(-4, -27); cx.lineTo(0, -47);
      cx.lineTo(28, -47); cx.lineTo(42, -28); cx.lineTo(60, -24); cx.lineTo(61, -9);
      cx.closePath(); cx.fill();
      kotak(-60, -29, 57, 3, '#334155');
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(-8, -28); cx.lineTo(-14, -45); cx.lineTo(-2, -45); cx.stroke();
      cx.fillStyle = glG;
      cx.beginPath(); cx.moveTo(4, -29); cx.lineTo(6, -43); cx.lineTo(26, -43); cx.lineTo(37, -29); cx.closePath(); cx.fill();
      kotak(55, -22, 6, 5, '#e0f2fe'); kotak(-61, -24, 4, 7, '#ef4444');
    } else {
      /* Bodi siluet autentik per profil */
      cx.fillStyle = bg;
      cx.beginPath();
      if (isMicro) {
        /* Wuling Air EV */
        cx.moveTo(-34, -6); cx.lineTo(-35, -24); cx.lineTo(-30, -40); cx.lineTo(12, -40);
        cx.lineTo(28, -24); cx.lineTo(35, -20); cx.lineTo(35, -6);
      } else if (prof === 'hatch') {
        /* Brio / Agya / Ayla / BinguoEV */
        cx.moveTo(-48, -6); cx.lineTo(-49, -20); cx.lineTo(-39, -39); cx.lineTo(10, -39);
        cx.lineTo(28, -24); cx.lineTo(48, -19); cx.lineTo(49, -6);
      } else if (isSport) {
        /* GR 86 / Porsche 911 */
        cx.moveTo(-57, -5); cx.lineTo(-58, -16); cx.lineTo(-44, -24); cx.lineTo(-18, -33);
        cx.lineTo(10, -32); cx.lineTo(32, -20); cx.lineTo(56, -14); cx.lineTo(58, -5);
      } else if (prof === 'sedan') {
        /* Civic RS / Camry / BMW 330i / BYD Seal / Model 3 */
        cx.moveTo(-57, -6); cx.lineTo(-58, -19); cx.lineTo(-38, -23); cx.lineTo(-22, -36);
        cx.lineTo(12, -36); cx.lineTo(30, -23); cx.lineTo(56, -18); cx.lineTo(58, -6);
      } else if (isBoxy) {
        /* Jimny / Mercedes-AMG G 63 */
        cx.moveTo(-54, -9); cx.lineTo(-55, -48); cx.lineTo(16, -48); cx.lineTo(24, -29);
        cx.lineTo(55, -27); cx.lineTo(57, -9);
      } else if (prof === 'luxvan') {
        /* Alphard / Vellfire / Lexus LM */
        cx.moveTo(-59, -6); cx.lineTo(-60, -51); cx.lineTo(28, -51); cx.lineTo(48, -28);
        cx.lineTo(60, -24); cx.lineTo(61, -6);
      } else if (prof === 'staria') {
        /* Hyundai Staria futuristik */
        cx.moveTo(-59, -6); cx.lineTo(-60, -49); cx.lineTo(16, -49); cx.lineTo(54, -27);
        cx.lineTo(61, -18); cx.lineTo(61, -6);
      } else if (prof === 'vancom') {
        /* Toyota HiAce */
        cx.moveTo(-60, -6); cx.lineTo(-61, -50); cx.lineTo(38, -50); cx.lineTo(55, -26);
        cx.lineTo(60, -22); cx.lineTo(60, -6);
      } else if (prof === 'bigsuv') {
        /* Fortuner / Pajero Sport / Palisade / Land Cruiser */
        cx.moveTo(-59, -9); cx.lineTo(-60, -29); cx.lineTo(-49, -48); cx.lineTo(14, -48);
        cx.lineTo(30, -30); cx.lineTo(59, -26); cx.lineTo(61, -9);
      } else if (prof === 'csuv') {
        /* Raize / HR-V / Creta / CR-V / IONIQ 5 / Sealion 7 */
        cx.moveTo(-55, -8); cx.lineTo(-56, -25); cx.lineTo(-44, -44); cx.lineTo(12, -44);
        cx.lineTo(29, -27); cx.lineTo(55, -22); cx.lineTo(56, -8);
      } else if (prof === 'innova') {
        /* Innova Reborn / Zenix */
        cx.moveTo(-57, -6); cx.lineTo(-58, -25); cx.lineTo(-48, -45); cx.lineTo(14, -45);
        cx.lineTo(33, -27); cx.lineTo(57, -21); cx.lineTo(59, -6);
      } else {
        /* LMPV: Avanza / Xenia / Xpander / Veloz / Ertiga / Calya */
        cx.moveTo(-55, -6); cx.lineTo(-56, -23); cx.lineTo(-46, -42); cx.lineTo(16, -42);
        cx.lineTo(34, -25); cx.lineTo(55, -20); cx.lineTo(56, -6);
      }
      cx.closePath(); cx.fill();

      /* Garis lekukan bodi spekular (GTA V HD character line) */
      cx.strokeStyle = 'rgba(255,255,255,0.62)'; cx.lineWidth = 1.25;
      cx.beginPath(); cx.moveTo(-lenHalf + 6, -21); cx.lineTo(lenHalf - 6, -18); cx.stroke();

      /* Kaca jendela gelap reflektif */
      cx.fillStyle = glG;
      cx.beginPath();
      if (isMicro) {
        cx.moveTo(-27, -25); cx.lineTo(-24, -37); cx.lineTo(10, -37); cx.lineTo(23, -25);
      } else if (prof === 'hatch') {
        cx.moveTo(-40, -24); cx.lineTo(-34, -36); cx.lineTo(8, -36); cx.lineTo(23, -24);
      } else if (isSport) {
        cx.moveTo(-36, -22); cx.lineTo(-16, -30); cx.lineTo(8, -29.5); cx.lineTo(26, -21);
      } else if (prof === 'sedan') {
        cx.moveTo(-33, -23); cx.lineTo(-20, -33.5); cx.lineTo(10, -33.5); cx.lineTo(25, -23);
      } else if (isBoxy) {
        cx.moveTo(-49, -29); cx.lineTo(-49, -44); cx.lineTo(13, -44); cx.lineTo(20, -29);
      } else if (isVan) {
        cx.moveTo(-53, -28); cx.lineTo(-53, -47); cx.lineTo(prof === 'staria' ? 14 : 25, -47); cx.lineTo(44, -28);
      } else {
        cx.moveTo(-48, -27); cx.lineTo(-42, topY + 4); cx.lineTo(12, topY + 4); cx.lineTo(28, -27);
      }
      cx.closePath(); cx.fill();

      /* Kilau miring di kaca */
      cx.fillStyle = 'rgba(255,255,255,0.22)';
      cx.beginPath(); cx.moveTo(-18, topY + 5); cx.lineTo(-9, topY + 5); cx.lineTo(-15, -24); cx.lineTo(-24, -24); cx.closePath(); cx.fill();

      /* Pilar B & C */
      cx.fillStyle = '#0f172a';
      if (!isMicro) {
        cx.fillRect(-6, topY + 4, 3, Math.max(8, -24 - (topY + 4)));
        if (!isSport && prof !== 'sedan' && prof !== 'hatch') cx.fillRect(-30, topY + 4, 2.6, Math.max(8, -24 - (topY + 4)));
      }

      /* Ciri khas unik tiap kelas */
      if (isBoxy) {
        /* Ban serep belakang ikonik Jimny & G-Class */
        kotakBulat(-63, -36, 9, 20, 3, '#111827');
        kotakBulat(-61, -33, 5, 14, 2, geserHex(w, -18));
      }
      if (isSport) {
        /* Spoiler belakang GT */
        kotak(-59, -27, 13, 2.8, '#0f172a'); kotak(-55, -24, 3, 6, '#0f172a');
      }
      if (prof === 'luxvan') {
        /* Aksen krom VIP Alphard / Vellfire / Lexus LM */
        kotak(56, -24, 5, 16, '#e2c87d'); kotak(-58, -27, 114, 2, '#e2c87d');
      }
      if (prof === 'bigsuv' || prof === 'csuv') {
        /* Roof rail & pijakan kaki SUV */
        kotak(-40, topY - 2.5, 50, 2.4, '#334155');
        kotak(-24, -9, 48, 2.6, '#1e293b');
      }
      if (prof === 'staria') {
        /* DRL LED penuh Staria */
        kotak(49, -24, 11, 2.5, '#e0f2fe');
      }
      /* Lampu depan LED DRL & lampu rem */
      kotakBulat(lenHalf - 6, isSport ? -15 : -22, 6.5, 4.5, 1.5, '#e0f2fe');
      kotakBulat(-lenHalf - 1, isSport ? -16 : -23, 4.5, 6, 1.5, '#ef4444');
    }

    /* Roda dengan velg alloy 6-spoke + kaliper rem */
    [rxA, rxB].forEach(function (rx) {
      bulat(rx, -rBan + 2, rBan, '#0b0f17');
      bulat(rx, -rBan + 2, rBan * 0.62, '#cbd5e1');
      if (kaliperMerah) { cx.fillStyle = '#ef4444'; cx.fillRect(rx + 1.5, -rBan + 0.5, 2.8, 3.6); }
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3; cx.beginPath();
      for (var s = 0; s < 6; s++) {
        var a = pt + s * (Math.PI / 3);
        cx.moveTo(rx, -rBan + 2); cx.lineTo(rx + Math.cos(a) * (rBan * 0.56), -rBan + 2 + Math.sin(a) * (rBan * 0.56));
      }
      cx.stroke();
      bulat(rx, -rBan + 2, 2.1, '#f8fafc');
    });

    if (lampuNyala) {
      var gr = cx.createRadialGradient(lenHalf + 2, -18, 0, lenHalf + 2, -18, 54);
      gr.addColorStop(0, 'rgba(224,242,254,.62)'); gr.addColorStop(1, 'rgba(224,242,254,0)');
      cx.fillStyle = gr; cx.fillRect(lenHalf - 2, -46, 66, 56);
    }
  }

  /* ---------- pembeli ---------- */
  var BAJU = ['#e0675a', '#3f7fbf', '#7a9e4a', '#e0a33a', '#8a6bb8'];
  var PAYUNG = ['#1f8a80', '#d9443a', '#2f6fb0', '#f2a516', '#7a4fa0'];
  var X_DEPAN = 222, JARAK = 36, KURSI_X = [57, 101, 21], kotakDepan = null;
  /* P177 + P293: sopir duduk di bangku warkop memakai avatar terkini pemain + memegang HP menyala + kopi */
  /* ---------- P423: bangunan tujuan antar (beda-beda tiap order) & adegan tiba ---------- */
  function acakSeed(seed, i) { var x = Math.sin((seed || 1) * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); }
  function pilihW(seed, i, arr) { return arr[Math.floor(acakSeed(seed, i) * arr.length) % arr.length]; }
  function jendela(x, y, w, h, gp, kaca) {
    kotak(x - 1, y - 1, w + 2, h + 2, '#e5e7eb');
    kotak(x, y, w, h, gp > 0.35 ? (acakSeed(x + y, 3) > 0.35 ? '#fde68a' : '#1e293b') : (kaca || '#93c5fd'));
    kotak(x + w / 2 - 0.5, y, 1, h, '#e5e7eb');
  }
  function papan(x, y, w, h, warna, teks, warnaTeks, uk) {
    kotakBulat(x, y, w, h, 2.5, warna);
    cx.font = '900 ' + (uk || 9) + 'px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillStyle = warnaTeks || '#fff'; cx.fillText(teks, x + w / 2, y + h / 2 + 0.5);
  }
  /* digambar dalam koordinat lokal: alas bangunan y = 0, tengah x = 0; kembalikan posisi pintu (lokal) */
  function gambarTujuan(jenis, seed, gp, label) {
    var dinding = pilihW(seed, 1, ['#f5e6c8', '#dbeafe', '#fde2e4', '#e2f0cb', '#f1f5f9', '#fef3c7', '#e9d5ff', '#ccfbf1']);
    var atap = pilihW(seed, 2, ['#b45309', '#7c2d12', '#991b1b', '#374151', '#1e3a8a', '#065f46']);
    var aksen = pilihW(seed, 3, ['#0f766e', '#7c3aed', '#be123c', '#1d4ed8', '#a16207', '#334155']);
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(0, 3, 128, 8, 0, 0, Math.PI * 2); cx.fill();
    if (jenis === 'apartemen' || jenis === 'hotel' || jenis === 'kantor') {
      var tg = jenis === 'apartemen' ? 230 : jenis === 'hotel' ? 210 : 200, lb = jenis === 'kantor' ? 150 : 130;
      var badan = jenis === 'kantor' ? '#cbd5e1' : jenis === 'hotel' ? pilihW(seed, 4, ['#f5f5f4', '#e7e5e4', '#fef3c7']) : dinding;
      kotak(-lb / 2, -tg, lb, tg, badan); kotak(-lb / 2, -tg, lb, 6, atap);
      for (var ry = -tg + 14; ry < -44; ry += 20) for (var rx = -lb / 2 + 10; rx < lb / 2 - 14; rx += 22) {
        if (jenis === 'kantor') kotak(rx, ry, 18, 14, gp > 0.35 ? (acakSeed(rx * ry, 5) > 0.5 ? '#fde68a' : '#1e293b') : '#60a5fa');
        else { jendela(rx, ry, 14, 12, gp); if (jenis === 'apartemen') kotak(rx - 2, ry + 12, 18, 2, '#94a3b8'); }
      }
      kotak(-34, -40, 68, 40, gp > 0.35 ? '#fef3c7' : '#bae6fd'); kotak(-1, -40, 2, 40, '#64748b');
      kotak(-48, -46, 96, 6, aksen);
      papan(-44, -60, 88, 13, aksen, jenis === 'apartemen' ? 'APARTEMEN' : jenis === 'hotel' ? 'HOTEL' : 'KANTOR', '#fff', 8);
      if (jenis === 'hotel') { kotak(-60, -34, 2, 34, '#9ca3af'); kotak(58, -34, 2, 34, '#9ca3af'); poli([-58, -34, -46, -31, -58, -28], '#dc2626'); poli([60, -34, 72, -31, 60, -28], '#f8fafc'); }
      return { pintu: 0 };
    }
    if (jenis === 'mall') {
      kotak(-125, -120, 250, 120, '#e5e7eb'); kotak(-125, -120, 250, 8, aksen);
      kotak(-110, -100, 220, 44, gp > 0.35 ? '#fef3c7' : '#7dd3fc'); for (var mx = -110; mx < 110; mx += 22) kotak(mx, -100, 1.5, 44, '#cbd5e1');
      papan(-50, -118, 100, 16, aksen, 'MALL', '#fff', 11);
      kotak(-40, -46, 80, 46, gp > 0.35 ? '#fde68a' : '#bae6fd'); kotak(-1, -46, 2, 46, '#64748b'); kotak(-50, -52, 100, 6, '#334155');
      return { pintu: 0 };
    }
    if (jenis === 'rumahsakit') {
      kotak(-110, -130, 220, 130, '#f8fafc'); kotak(-110, -130, 220, 7, '#0f766e');
      for (var hy = -116; hy < -50; hy += 22) for (var hx = -98; hx < 90; hx += 26) jendela(hx, hy, 16, 12, gp, '#a5f3fc');
      kotak(-30, -42, 60, 42, gp > 0.35 ? '#fef3c7' : '#a5f3fc'); kotak(-44, -48, 88, 6, '#0f766e');
      papan(-60, -64, 120, 14, '#0f766e', 'RUMAH SAKIT', '#fff', 8);
      kotak(66, -66, 18, 18, '#fff'); kotak(73, -63, 4, 12, '#16a34a'); kotak(69, -59, 12, 4, '#16a34a');
      return { pintu: 0 };
    }
    if (jenis === 'sekolah') {
      kotak(-120, -84, 240, 84, '#fef9c3'); poli([-128, -84, 128, -84, 116, -100, -116, -100], '#b91c1c');
      for (var sx = -106; sx < 100; sx += 30) jendela(sx, -66, 18, 18, gp, '#bfdbfe');
      kotak(-14, -40, 28, 40, '#78350f'); papan(-56, -98, 112, 13, '#1d4ed8', pilihW(seed, 6, ['SD NEGERI', 'SMP NEGERI', 'SMA NEGERI']), '#fff', 8);
      kotak(-150, -120, 2, 120, '#9ca3af'); kotak(-148, -120, 18, 6, '#dc2626'); kotak(-148, -114, 18, 6, '#f8fafc');
      kotak(-160, -4, 320, 4, '#94a3b8');
      return { pintu: 0 };
    }
    if (jenis === 'resto' || jenis === 'toko') { /* P424: ruko restoran / toko pengirim */
      var wRk = jenis === 'resto' ? pilihW(seed, 13, ['#fef3c7', '#fee2e2', '#dcfce7', '#e0e7ff', '#fde68a']) : pilihW(seed, 13, ['#f1f5f9', '#e0f2fe', '#ede9fe', '#fce7f3']);
      kotak(-100, -130, 200, 130, wRk); kotak(-104, -136, 208, 7, atap);
      jendela(-80, -120, 40, 24, gp); jendela(40, -120, 40, 24, gp);
      kotak(-100, -88, 200, 20, aksen);
      cx.font = '900 ' + ((label || '').length > 20 ? 8.5 : 10.5) + 'px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#fff';
      cx.fillText((label || (jenis === 'resto' ? 'RUMAH MAKAN' : 'TOKO')).toUpperCase(), 0, -77.5);
      for (var aw = 0; aw < 10; aw++) poli([-100 + aw * 20, -68, -80 + aw * 20, -68, -82 + aw * 20, -58, -98 + aw * 20, -58], aw % 2 ? '#f8fafc' : aksen);
      kotak(-92, -56, 184, 56, '#64748b'); kotak(-88, -52, 120, 48, gp > 0.35 ? '#fff7d6' : '#e0f2fe');
      if (jenis === 'resto') { kotak(-82, -24, 108, 18, '#e5e7eb'); for (var ri = 0; ri < 7; ri++) bulat(-74 + ri * 14, -30, 4.5, ['#7c2d12', '#facc15', '#16a34a', '#b91c1c'][ri % 4]); }
      else for (var tr2 = 0; tr2 < 2; tr2++) for (var ti2 = 0; ti2 < 9; ti2++) kotak(-82 + ti2 * 12, -46 + tr2 * 18, 9, 12, ['#3b82f6', '#ef4444', '#f59e0b', '#22c55e', '#a855f7'][(ti2 + tr2) % 5]);
      kotak(40, -52, 48, 52, 'rgba(255,255,255,.5)'); kotak(63, -52, 2, 52, '#94a3b8');
      return { pintu: 64 };
    }
    if (jenis === 'kos') {
      kotak(-120, -120, 240, 120, dinding); kotak(-124, -124, 248, 6, atap); kotak(-120, -62, 240, 4, '#94a3b8');
      for (var kx = -110; kx < 110; kx += 44) { kotak(kx, -112, 16, 34, aksen); jendela(kx + 20, -106, 16, 14, gp); kotak(kx, -54, 16, 54, aksen); jendela(kx + 20, -48, 16, 14, gp); }
      kotak(-120, -66, 240, 2, '#475569'); for (var px = -118; px < 120; px += 8) kotak(px, -76, 1.5, 12, '#64748b');
      papan(-34, -136, 68, 12, aksen, pilihW(seed, 7, ['KOS PUTRA', 'KOS PUTRI', 'KOS CAMPUR']), '#fff', 7);
      return { pintu: -54 };
    }
    if (jenis === 'warung') {
      kotak(-90, -70, 180, 70, dinding); poli([-104, -70, 104, -70, 92, -88, -92, -88], '#9ca3af');
      for (var zx = -100; zx < 100; zx += 8) kotak(zx, -86, 1, 15, '#6b7280');
      kotak(-80, -56, 100, 36, '#1f2937'); for (var dx = -78; dx < 18; dx += 7) kotak(dx, -54, 5, 8, pilihW(seed, dx, ['#f59e0b', '#ef4444', '#22c55e', '#3b82f6', '#fde047']));
      kotak(-80, -24, 100, 24, '#92400e'); kotak(32, -50, 26, 50, '#78350f');
      papan(-70, -100, 140, 12, aksen, 'WARUNG ' + pilihW(seed, 8, ['BU SITI', 'PAK DARMO', 'MAK ROS', 'BAROKAH', 'SEDERHANA']), '#fff', 7);
      return { pintu: 45 };
    }
    /* rumah: 1 atau 2 lantai, warna & atap beda */
    var dua = acakSeed(seed, 9) > 0.55, tgR = dua ? 120 : 70;
    kotak(-90, -tgR, 180, tgR, dinding);
    poli([-104, -tgR, 104, -tgR, 60, -tgR - 38, -60, -tgR - 38], atap);
    if (dua) { kotak(-90, -64, 180, 4, '#94a3b8'); jendela(-70, -106, 26, 22, gp); jendela(44, -106, 26, 22, gp); }
    jendela(-70, -50, 26, 22, gp); jendela(44, -50, 26, 22, gp);
    kotak(-12, -44, 24, 44, pilihW(seed, 10, ['#78350f', '#7c2d12', '#334155', '#065f46'])); bulat(8, -22, 1.6, '#fde68a');
    kotak(-120, -14, 240, 2, pilihW(seed, 11, ['#1f2937', '#f8fafc', '#78350f'])); for (var fx = -120; fx < 120; fx += 9) if (fx < -20 || fx > 20) kotak(fx, -24, 2, 24, pilihW(seed, 11, ['#1f2937', '#f8fafc', '#78350f']));
    bulat(-104, -10, 9, '#16a34a'); bulat(104, -10, 9, '#15803d');
    return { pintu: 0 };
  }
  /* P424: adegan berhenti di seberang (lajur kiri arah kanan, menepi di sisi kiri jalan = sisi bangunan):
     status 'ambil' = jemput penumpang / ambil pesanan; status 'turun' = penumpang turun / pesanan diserahkan */
  function kmTeks(k) { return 'sisa ' + (Math.round((k || 0) * 10) / 10).toLocaleString('id-ID') + ' km'; }
  /* P425: rupa penumpang tetap sama di semua tahap (jemput, dibonceng, turun) — dari nama & jenis kelamin */
  var _rupaPnp = {};
  function rupaPenumpang(nama, gender, anak) {
    var nm = nama || 'Penumpang', gd = gender === 'cewek' ? 'cewek' : 'cowok', kunci = nm + '|' + gd + (anak ? '|anak' : '');
    if (_rupaPnp[kunci]) return _rupaPnp[kunci];
    var h = 0; for (var i = 0; i < nm.length; i++) h = (h * 31 + nm.charCodeAt(i)) % 9973;
    var r = { anak: !!anak, gender: gd, tampilan: anak ? tampilanDariNama(nm, gd, true) : pakaianLuar(tampilanDariNama(nm, gd, false)), baju: ['#2563eb', '#db2777', '#16a34a', '#f59e0b', '#7c3aed', '#0f766e', '#dc2626', '#0891b2'][h % 8], helm: ['#f6f6f2', '#111827', '#16a34a', '#1d4ed8'][h % 4] };
    _rupaPnp[kunci] = r; return r;
  }
  function gambarAdeganBerhenti(s, t, jalan, trotoar, gp, camX) {
    var f = s.ojek, ambil = f.status === 'ambil', durA = f.jenis === 'penumpang' ? 5.2 : 6.8;
    var dtk = Math.max(0, f.u || 0) * (ambil ? durA : 5.2), k = 0.85;
    var jnsB = ambil ? (f.asalJenis || 'rumah') : (f.tujuan || 'rumah'), seedB = ambil ? (f.seed || 7) : (f.seed || 1);
    var lblB = ambil ? (f.asalJenis === 'resto' || f.asalJenis === 'toko' ? f.asalNama : '') : '';
    var xB = W * 0.46, yB = trotoar + 4;
    cx.save(); cx.translate(xB, yB); cx.scale(k, k);
    var inf = gambarTujuan(jnsB, seedB, gp, lblB) || { pintu: 0 };
    cx.restore();
    var xPintu = xB + inf.pintu * k, yTrot = jalan - 3;
    /* kendaraan datang dari kiri di lajur jauh (arah kanan) lalu menepi tepat di depan bangunan */
    var isCar = (f.mode === 'mobil' || f.mode === 'pikap') && !!s.mobil, xStop = xPintu + (isCar ? 70 : 40);
    var tKeluar = ambil ? (f.jenis === 'penumpang' ? 99 : 4.9) : 99; /* setelah ambil pesanan kendaraan mulai jalan lagi */
    var eV = Math.min(1, dtk / 1.4); eV = 1 - Math.pow(1 - eV, 2);
    var xNow = xStop - (1 - eV) * W * 0.55;
    var penumpang = f.jenis === 'penumpang';
    var naikPnp = penumpang && (ambil ? dtk >= 3.8 : dtk < 1.7);
    var bawaMuatan = !penumpang && (ambil ? dtk >= 6.0 : dtk < 2.4);
    var drvTurun = !penumpang && ambil && dtk >= 1.6 && dtk < 6.0; /* driver turun ambil pesanan */
    var rp0 = rupaPenumpang(f.nama, f.gender, f.anak), gnd = rp0.gender, tpP = rp0.tampilan, bjP = rp0.baju;
    var opsiOrg = function (jl, arah, label, sk) { return { skala: sk || (rp0.anak ? 0.6 : 0.85), usia: rp0.anak ? 9 : undefined, jalan: jl, arah: arah, baju: bjP, tampilan: tpP, label: label }; };
    var nmPend = (f.nama || 'Penumpang').split(' ')[0];
    /* orang di trotoar digambar sebelum kendaraan (kendaraan lebih dekat kamera) */
    var kantong = function (x, y) { if (f.jenis === 'makanan') { kotakBulat(x - 5, y - 7, 10, 9, 2, '#16a34a'); kotak(x - 2, y - 10, 4, 3, '#14532d'); } else { kotak(x - 6, y - 7, 12, 9, '#c8a06a'); kotak(x - 6, y - 3, 12, 1.5, '#92400e'); } };
    if (penumpang) {
      if (ambil && dtk >= 1.4 && dtk < 3.8) { var uA = Math.min(1, (dtk - 1.4) / 2.2); gambarKarakterRumah(xPintu + (xStop - xPintu) * uA, yTrot, gnd, t, opsiOrg(uA < 1, xStop > xPintu ? 1 : -1, nmPend)); }
      if (!ambil && dtk >= 1.7 && dtk < 4.6) { var uT = Math.min(1, (dtk - 1.7) / 2.6); gambarKarakterRumah(xStop + (xPintu - xStop) * uT, yTrot, gnd, t, opsiOrg(uT < 1, xPintu < xStop ? -1 : 1, nmPend)); }
    } else if (ambil) {
      var tpD = pakaianLuar(s.tampilan), opD = function (jl, arah) { return { skala: 0.85, jalan: jl, arah: arah, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: tpD, usia: s.usiaPemain, label: 'Kamu' }; };
      if (dtk >= 1.6 && dtk < 3.0) { var u1 = (dtk - 1.6) / 1.4; gambarKarakterRumah(xStop + (xPintu - xStop) * u1, yTrot, s.gender || 'cewek', t, opD(true, -1)); }
      else if (dtk >= 3.0 && dtk < 4.6) { teksTengah('⏳ Menunggu pesanan disiapkan…', yB - 140 * k, 12); }
      else if (dtk >= 4.6 && dtk < 6.0) { var u2 = (dtk - 4.6) / 1.4, xD = xPintu + (xStop - xPintu) * u2; gambarKarakterRumah(xD, yTrot, s.gender || 'cewek', t, opD(true, 1)); kantong(xD + 9, yTrot - 58); }
    } else {
      if (dtk >= 1.2 && dtk < 2.6) { var uD = (dtk - 1.2) / 1.4; gambarKarakterRumah(xPintu + (xStop - xPintu) * uD, yTrot, gnd, t, opsiOrg(true, 1, nmPend)); }
      else if (dtk >= 2.6 && dtk < 3.2) { gambarKarakterRumah(xStop - 18, yTrot, gnd, t, opsiOrg(false, 1, nmPend)); kantong(xStop - 6 - (dtk - 2.6) / 0.6 * 10, yTrot - 58); }
      else if (dtk >= 3.2 && dtk < 4.8) { var uK = (dtk - 3.2) / 1.6, xK = xStop + (xPintu - xStop) * uK; gambarKarakterRumah(xK, yTrot, gnd, t, opsiOrg(uK < 1, -1, nmPend)); kantong(xK - 9, yTrot - 58); }
    }
    camX = camX || 0;
    var jlnLagi = (ambil && dtk >= tKeluar + 1.6) || camX > 0, xGo = (ambil && dtk >= tKeluar + 1.6) ? xNow + Math.pow(dtk - tKeluar - 1.6, 2) * 120 : xNow + camX;
    /* P428: ambil pesanan (bukan penumpang) — motor naik ke halaman toko, tidak ditinggal di badan jalan */
    var hlm = 0;
    if (ambil && !penumpang && !isCar) { var mU = Math.max(0, Math.min(1, (dtk - 0.9) / 0.6)), kU = Math.max(0, Math.min(1, (dtk - 6.0) / 0.5)); hlm = mU * (1 - kU); hlm = hlm * hlm * (3 - 2 * hlm); if (hlm > 0 && hlm < 1) jlnLagi = true; }
    if (isCar) {
      cx.save(); cx.translate(xGo, jalan + 36); var skP1 = skalaMobilPemain(s.mobil); cx.scale(skP1, skP1);
      gambarMobil(0, 0, s.mobil.bentuk, s.mobil.id, false, (dtk < 1.35 || jlnLagi) ? t * 0.02 : 0, gelap(s.menit % 1440), f.mode === 'pikap' && bawaMuatan, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '', adaSupir: !drvTurun, adaPenumpang: naikPnp, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
      cx.restore();
    } else {
      var skMT0 = skalaMotor(s.motorId) * 0.94 - hlm * 0.08;
      cx.save(); cx.translate(xGo, jalan + 30 - hlm * 31); cx.scale(skMT0, skMT0);
      gambarMotorKu(0, 0, s.motorId, drvTurun ? { kiri: false, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '' } : { kiri: false, naik: true, jalan: dtk < 1.35 || jlnLagi, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, bonceng: naikPnp, bajuBonceng: bjP, tampilanBonceng: tpP, genderBonceng: gnd, helmBonceng: rp0.helm, muatan: bawaMuatan ? (f.jenis === 'makanan' ? 'makanan' : 'paket') : null }, t);
      cx.restore();
    }
    var judul = ambil ? (penumpang ? '📍 Jemput ' + nmPend + ' di ' + (f.asalNama || 'titik jemput') : (f.asalIkon || '🛍️') + ' Ambil pesanan di ' + (f.asalNama || 'toko')) : '🏁 Tiba di ' + (f.namaTujuan || 'tujuan');
    cx.save(); cx.translate(camX, 0); teksTengah(judul, yJudulLayar(jalan - 62), 15.5); cx.restore();
  }
  /* ruko untuk toko / rumah makan (minimarket, coffee shop, RM Padang, warteg, kuliner khas) — digambar di koordinat lokal tempat */
  function gambarRukoTempat(jenis, gy, nowMs, gp, nama) {
    var x0 = -250, x1 = -50, lb = x1 - x0, tg = 150;
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(-150, 3, 112, 7, 0, 0, Math.PI * 2); cx.fill();
    kotak(x0, -tg, lb, tg, gy.dinding || '#f1f5f9'); kotak(x0 - 4, -tg - 6, lb + 8, 7, gy.atasRuko || '#475569');
    jendela(x0 + 22, -tg + 14, 40, 22, gp); jendela(x1 - 62, -tg + 14, 40, 22, gp);
    kotak(x0 + 2, -104, lb - 4, 22, gy.papan); 
    cx.font = '900 13px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = gy.teksPapan || '#fff';
    cx.fillText(nama || gy.label, (x0 + x1) / 2, -92.5);
    if (gy.garis) { kotak(x0 + 2, -84, lb - 4, 3, gy.garis[0]); kotak(x0 + 2, -81, lb - 4, 3, gy.garis[1]); }
    /* lantai dasar: kaca etalase terang + interior */
    var kaca = gp > 0.35 ? '#fff7d6' : '#e0f2fe';
    kotak(x0 + 4, -78, lb - 8, 78, '#64748b'); kotak(x0 + 8, -74, lb - 16, 70, kaca);
    if (jenis === 'madura') { /* P427: warung kelontong Madura + rak bensin eceran botol */
      for (var mr2 = 0; mr2 < 3; mr2++) for (var mi2 = 0; mi2 < 12; mi2++) kotak(x0 + 14 + mi2 * 10, -68 + mr2 * 15, 7, 10, ['#f59e0b', '#ef4444', '#22c55e', '#3b82f6', '#a855f7'][(mi2 + mr2) % 5]);
      gambarKarakterRumah(x0 + 150, -8, 'cowok', nowMs, { skala: 0.8, baju: '#f8fafc', label: 'Penjual' });
      kotak(x0 + 128, -32, 46, 28, '#e5e7eb');
      var xr = x0 - 40; /* rak bensin botol di sisi kiri warung, tidak tertutup pemain */
      kotak(xr + 2, -46, 34, 46, '#78350f'); kotak(xr + 4, -30, 30, 2, '#92400e');
      for (var bt = 0; bt < 4; bt++) { kotakBulat(xr + 5 + bt * 7.5, -44, 5.5, 13, 1.5, bt % 2 ? '#facc15' : '#22c55e'); kotak(xr + 6.5 + bt * 7.5, -47, 2.5, 3, '#1f2937'); kotakBulat(xr + 5 + bt * 7.5, -27, 5.5, 13, 1.5, bt % 2 ? '#22c55e' : '#facc15'); }
      papan(xr - 2, -60, 42, 10, '#b91c1c', 'BENSIN', '#fff', 6.5);
      return;
    }
    if (jenis === 'minimarket') {
      for (var rk = 0; rk < 3; rk++) for (var it = 0; it < 14; it++) kotak(x0 + 16 + it * 12, -66 + rk * 16, 9, 10, ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#06b6d4'][(it + rk * 2) % 6]);
      kotak(x0 + 12, -24, lb - 24, 3, '#cbd5e1');
      kotak(x0 + 150, -70, 28, 66, 'rgba(255,255,255,.55)'); kotak(x0 + 163, -70, 2, 66, '#94a3b8');
      kotak(x0 - 20, -48, 16, 48, '#1d4ed8'); kotak(x0 - 17, -44, 10, 8, '#bfdbfe'); papan(x0 - 21, -56, 18, 8, '#1e3a8a', 'ATM', '#fff', 5);
      gambarKarakterRumah(x0 + 120, -6, gy.penjualG || 'cewek', nowMs, { skala: 0.8, baju: gy.baju, label: 'Kasir' });
      kotak(x0 + 96, -30, 48, 26, '#e5e7eb');
    } else {
      gambarKarakterRumah(x0 + 60, -8, gy.penjualG || 'cowok', nowMs, { skala: 0.8, baju: gy.baju, label: 'Penjual' });
      kotak(x0 + 22, -34, 90, 30, gy.gerobak); kotak(x0 + 20, -38, 94, 5, gy.atasGerobak);
      if (jenis === 'padang') { for (var pi = 0; pi < 3; pi++) for (var pj = 0; pj < 6; pj++) bulat(x0 + 30 + pj * 13, -56 + pi * 7, 4.2, ['#7c2d12', '#facc15', '#16a34a', '#b91c1c'][(pi + pj) % 4]); kotak(x0 + 22, -64, 92, 1.5, 'rgba(255,255,255,.8)'); }
      else if (jenis === 'warteg') { for (var wi = 0; wi < 8; wi++) kotakBulat(x0 + 26 + wi * 11, -52, 9, 8, 2, ['#16a34a', '#f59e0b', '#7c2d12', '#fde68a'][wi % 4]); }
      else if (jenis === 'coffeeshop') { kotak(x0 + 30, -58, 14, 20, '#3f3f46'); kotak(x0 + 50, -50, 8, 12, '#f5f5f4'); kotak(x0 + 64, -50, 8, 12, '#f5f5f4'); for (var lp = 0; lp < 3; lp++) { kotak(x0 + 130 + lp * 22, -74, 1, 14, '#27272a'); bulat(x0 + 130 + lp * 22, -58, 4, gp > 0.2 ? '#fde68a' : '#fbbf24'); } }
      else { kotakBulat(x0 + 40, -52, 20, 14, 4, '#9a3412'); kotakBulat(x0 + 70, -52, 20, 14, 4, '#b45309'); }
      kotak(x1 - 46, -74, 34, 70, 'rgba(255,255,255,.4)'); kotak(x1 - 30, -74, 2, 70, '#94a3b8');
    }
    kotak(x0 - 6, -2, lb + 12, 4, '#9ca3af'); /* teras */
  }
  /* P421: gaya tiap tempat makan (warna tenda, papan nama, gerobak, penjual) */
  var STANDAR_X = 4, STANDAR_Y = -14, STANDAR_P = 15; /* standar samping motor (koordinat sprite motor) */
  var GAYA_TEMPAT = {
    warkop: { tenda: ['#2563eb', '#f8fafc'], papan: '#1e3a8a', label: 'WARKOP', kecil: 'KOPI', gerobak: '#7c4a2d', atasGerobak: '#b45309', gerobakBawah: '#92400e', baju: '#d97706' },
    coffeeshop: { ruko: true, dinding: '#3f3f46', atasRuko: '#18181b', tenda: ['#0f766e', '#f8fafc'], papan: '#134e4a', label: 'COFFEE SHOP', kecil: 'KAFE', gerobak: '#3f3f46', atasGerobak: '#a16207', gerobakBawah: '#27272a', baju: '#111827', penjualG: 'cewek' },
    nasgor: { tenda: ['#dc2626', '#f8fafc'], papan: '#7f1d1d', label: 'NASI GORENG', kecil: 'NASGOR', gerobak: '#b91c1c', atasGerobak: '#e5e7eb', gerobakBawah: '#7f1d1d', baju: '#f8fafc' },
    bakso: { tenda: ['#f59e0b', '#fff7ed'], papan: '#92400e', label: 'BAKSO · MIE AYAM', kecil: 'BAKSO', gerobak: '#2563eb', atasGerobak: '#e5e7eb', gerobakBawah: '#1e40af', baju: '#16a34a' },
    padang: { ruko: true, dinding: '#fef3c7', atasRuko: '#7f1d1d', tenda: ['#b91c1c', '#facc15'], papan: '#7f1d1d', label: 'RM PADANG', kecil: 'MINANG', gerobak: '#e5e7eb', atasGerobak: '#991b1b', gerobakBawah: '#7f1d1d', baju: '#f8fafc', teksPapan: '#fde047' },
    warteg: { ruko: true, dinding: '#dcfce7', atasRuko: '#14532d', tenda: ['#15803d', '#f0fdf4'], papan: '#14532d', label: 'WARTEG', kecil: 'WARTEG', gerobak: '#e5e7eb', atasGerobak: '#166534', gerobakBawah: '#14532d', baju: '#f59e0b', penjualG: 'cewek' },
    soto: { tenda: ['#ea580c', '#fff7ed'], papan: '#7c2d12', label: 'SOTO', kecil: 'SOTO', gerobak: '#92400e', atasGerobak: '#d6d3d1', gerobakBawah: '#78350f', baju: '#dc2626' },
    sate: { tenda: ['#7c2d12', '#fde68a'], papan: '#451a03', label: 'SATE', kecil: 'SATE', gerobak: '#78350f', atasGerobak: '#57534e', gerobakBawah: '#451a03', baju: '#f8fafc' },
    geprek: { tenda: ['#e11d48', '#fff1f2'], papan: '#881337', label: 'AYAM GEPREK', kecil: 'GEPREK', gerobak: '#9f1239', atasGerobak: '#fda4af', gerobakBawah: '#881337', baju: '#facc15', penjualG: 'cewek' },
    khas: { ruko: true, dinding: '#fde68a', atasRuko: '#451a03', tenda: ['#92400e', '#fef3c7'], papan: '#451a03', label: 'KULINER KHAS', kecil: 'KHAS', gerobak: '#78350f', atasGerobak: '#d97706', gerobakBawah: '#451a03', baju: '#0f766e' },
    minimarket: { ruko: true, dinding: '#f8fafc', atasRuko: '#94a3b8', tenda: ['#1d4ed8', '#ef4444'], papan: '#1e40af', garis: ['#facc15', '#dc2626'], label: 'MINIMARKET', kecil: '24 JAM', gerobak: '#f8fafc', atasGerobak: '#ef4444', gerobakBawah: '#1d4ed8', baju: '#dc2626', penjualG: 'cewek', teksPapan: '#ffffff' },
    spbu: { berdiri: true, label: 'SPBU', papan: '#b91c1c', kecil: 'SPBU', baju: '#dc2626' },
    madura: { ruko: true, berdiri: true, dinding: '#fef9c3', atasRuko: '#166534', papan: '#166534', garis: ['#facc15', '#16a34a'], label: 'WARUNG MADURA 24 JAM', kecil: 'MADURA', gerobak: '#e5e7eb', atasGerobak: '#16a34a', baju: '#f8fafc', penjualG: 'cowok', teksPapan: '#fde047' },
    minimarket2: { ruko: true, dinding: '#f8fafc', atasRuko: '#94a3b8', papan: '#dc2626', garis: ['#1d4ed8', '#facc15'], label: 'MINIMARKET', kecil: '24 JAM', baju: '#1d4ed8', penjualG: 'cewek', teksPapan: '#ffffff' }
  };
  function pakaianPesta(tp, atasan) { /* P454: akad/resepsi/pengantin memakai busana pesta, bukan jaket ojol */
    if (!tp) return tp; var c = {}; for (var k in tp) c[k] = tp[k];
    c.atasan = atasan || 'kemeja'; c.bawahan = 'kain';
    return c;
  }
  function pakaianLuar(tp) { /* P421: di luar rumah karakter tidak pernah tampil hanya pakaian dalam */
    if (!tp) return tp; var c = {}; for (var k in tp) c[k] = tp[k];
    if (!c.atasan || c.atasan === 'none') c.atasan = 'driver';
    if (!c.bawahan || c.bawahan === 'none') c.bawahan = 'jeans';
    return c;
  }
  function gambarPropTempat(jenis, nowMs) {
    var uap = function (x, y) { cx.save(); cx.globalAlpha = 0.45; cx.strokeStyle = '#ffffff'; cx.lineWidth = 1.1; for (var i = 0; i < 2; i++) { var ph = ((nowMs / 900) + i * 0.5) % 1; cx.beginPath(); cx.moveTo(x + i * 4, y - ph * 9); cx.lineTo(x + 1 + i * 4, y - 4 - ph * 9); cx.stroke(); } cx.restore(); };
    if (jenis === 'nasgor') { cx.fillStyle = '#111827'; cx.beginPath(); cx.ellipse(-170, -37, 11, 3.5, 0, 0, Math.PI); cx.fill(); kotak(-182, -38, 4, 2, '#374151'); bulat(-170, -33, 2.2, '#f97316'); uap(-172, -41); kotak(-206, -44, 8, 9, '#f3f1ea'); }
    else if (jenis === 'bakso') { kotakBulat(-178, -50, 16, 15, 3, '#d1d5db'); kotak(-180, -52, 20, 3, '#9ca3af'); uap(-172, -53); kotak(-204, -42, 9, 7, '#fbbf24'); }
    else if (jenis === 'padang') { for (var pi = 0; pi < 3; pi++) for (var pj = 0; pj < 3; pj++) bulat(-204 + pj * 9, -50 + pi * 5, 3.6, ['#7c2d12', '#facc15', '#16a34a'][(pi + pj) % 3]); kotak(-210, -58, 36, 1.5, 'rgba(255,255,255,.7)'); }
    else if (jenis === 'sate') { kotak(-188, -40, 26, 4, '#1f2937'); for (var si = 0; si < 5; si++) kotak(-186 + si * 5, -44, 1.5, 6, '#92400e'); bulat(-176, -36, 2, '#ef4444'); uap(-182, -46); uap(-170, -46); }
    else if (jenis === 'soto') { kotakBulat(-180, -48, 16, 13, 4, '#9a3412'); uap(-174, -51); kotak(-204, -42, 9, 7, '#f3f1ea'); }
    else if (jenis === 'minimarket') { for (var mi = 0; mi < 5; mi++) kotak(-208 + mi * 9, -46, 6, 11, ['#38bdf8', '#f59e0b', '#22c55e', '#ef4444', '#a855f7'][mi]); }
    else if (jenis === 'coffeeshop') { kotak(-206, -50, 12, 15, '#52525b'); kotak(-204, -54, 8, 4, '#71717a'); kotak(-188, -44, 6, 9, '#f5f5f4'); kotak(-178, -44, 6, 9, '#f5f5f4'); uap(-200, -54); }
    else { kotak(-206, -44, 8, 9, '#f3f1ea'); kotak(-194, -42, 7, 7, '#e8c48a'); kotak(-162, -45, 10, 10, '#fbbf24'); }
  }
  function gambarSpbuTempat(nowMs, gp) { /* P427: SPBU — kanopi, pulau pompa, petugas (koordinat lokal tempat) */
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(-150, 3, 120, 7, 0, 0, Math.PI * 2); cx.fill();
    kotak(-262, -2, 230, 4, '#9ca3af');
    kotak(-246, -112, 8, 112, '#e5e7eb'); kotak(-62, -112, 8, 112, '#e5e7eb');
    kotak(-262, -128, 230, 18, '#f8fafc'); kotak(-262, -112, 230, 4, '#dc2626'); kotak(-262, -108, 230, 3, '#1d4ed8');
    papan(-178, -126, 60, 14, '#dc2626', 'SPBU', '#fff', 10);
    if (gp > 0.2) { var glS = cx.createRadialGradient(-150, -104, 4, -150, -60, 110); glS.addColorStop(0, 'rgba(255,255,240,' + Math.min(0.4, gp * 0.45).toFixed(3) + ')'); glS.addColorStop(1, 'rgba(255,255,240,0)'); cx.fillStyle = glS; cx.fillRect(-262, -108, 230, 110); }
    if (gp > 0.2) { for (var lsp = 0; lsp < 4; lsp++) kotak(-236 + lsp * 50, -105, 26, 3, '#fffbe6'); cx.fillStyle = 'rgba(255,251,230,' + Math.min(0.22, gp * 0.25).toFixed(3) + ')'; cx.fillRect(-246, -102, 192, 100); }
    kotakBulat(-206, -10, 100, 10, 3, '#cbd5e1');
    [-196, -140].forEach(function (px, i) {
      kotakBulat(px, -62, 28, 52, 4, '#f8fafc'); kotak(px, -62, 28, 8, i ? '#1d4ed8' : '#16a34a'); kotak(px + 5, -50, 18, 10, '#0f172a'); kotak(px + 7, -48, 14, 6, '#22d3ee');
      cx.strokeStyle = '#111827'; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(px + 28, -36); cx.quadraticCurveTo(px + 40, -26, px + 34, -16); cx.stroke();
    });
    gambarKarakterRumah(-106, -6, 'cowok', nowMs, { skala: 0.85, baju: '#dc2626', label: 'Petugas' });
    papan(-252, -56, 40, 30, '#1f2937', '', '#fff', 6);
    cx.font = '800 5.5px "Nunito", system-ui, sans-serif'; cx.fillStyle = '#fde047'; cx.textAlign = 'left';
    cx.fillText('PERTALITE', -249, -48); cx.fillText('PERTAMAX', -249, -40); cx.fillText('SOLAR', -249, -32);
  }
  function gambarPiringMeja(x, y, minum, nowMs) {
    if (minum) { kotak(x - 3, y - 7, 6, 8, 'rgba(186,230,253,.9)'); kotak(x - 3, y - 4, 6, 5, '#b45309'); return; }
    cx.fillStyle = '#f8fafc'; cx.beginPath(); cx.ellipse(x, y, 7, 2.4, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = '#f59e0b'; cx.beginPath(); cx.ellipse(x, y - 1, 4.6, 1.8, 0, Math.PI, 0); cx.fill();
    cx.save(); cx.globalAlpha = 0.4; cx.strokeStyle = '#fff'; cx.lineWidth = 0.8; var ph = (nowMs / 900) % 1; cx.beginPath(); cx.moveTo(x, y - 3 - ph * 6); cx.lineTo(x + 1, y - 6 - ph * 6); cx.stroke(); cx.restore();
  }
  function gambarWarkopSopir(x, yKaki, nowMs, s) {
    if (_sembunyiPemain && s && (!s.namaPemain || s.namaPemain === _namaPemainAktif || s.namaPemain === 'Kamu')) { if (!_posPemain) _posPemain = { tf: cx.getTransform(), x: x, y: yKaki, sk: 0.5 }; return; }
    var up = Math.sin(nowMs / 700) * 0.8;
    var gSop = (s && s.gender) || 'cowok';
    var bjSop = (s && s.warnaBaju) || '#16a34a';
    var tpSop = (s && s.tampilan) || tampilanDariNama((s && s.namaPemain) || 'Driver', gSop, false);
    /* bayangan & bangku plastik */
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(x, yKaki + 2, 16, 4, 0, 0, Math.PI * 2); cx.fill();
    kotak(x - 9, yKaki - 12, 18, 3, '#c0392b');
    kotak(x - 8, yKaki - 9, 2, 9, '#8e2a20'); kotak(x + 6, yKaki - 9, 2, 9, '#8e2a20');
    /* kaki & celana */
    kotak(x - 7, yKaki - 14, 6, 3, '#33414d'); kotak(x + 1, yKaki - 14, 6, 3, '#33414d');
    /* badan */
    kotakBulat(x - 7.5, yKaki - 38 + up, 15, 24, 4, bjSop);
    /* kepala avatar terkini pemain */
    gambarKepalaPotret(x, yKaki - 47 + up, 9.2, gSop, tpSop, { tanpaLeher: true, baju: bjSop, usia: s && s.usiaPemain });
    /* tangan kanan memegang HP menyala di depan dada */
    kotak(x + 5, yKaki - 32 + up, 3, 10, bjSop);
    kotak(x + 7, yKaki - 26 + up, 5, 3, (tpSop && tpSop.kulitHex) || '#e0b48a');
    var glow = 0.55 + Math.sin(nowMs / 260) * 0.25;
    cx.save(); cx.globalAlpha = glow; cx.fillStyle = '#7fd3e8'; cx.fillRect(x + 8, yKaki - 33 + up, 4, 7); cx.restore();
    kotak(x + 7, yKaki - 34 + up, 6, 9, '#222');
    cx.save(); cx.globalAlpha = 0.25 + glow * 0.3; cx.fillStyle = '#7fd3e8'; cx.beginPath(); cx.arc(x + 10, yKaki - 30 + up, 10, 0, Math.PI * 2); cx.fill(); cx.restore();
    /* meja kecil dengan kopi & uap */
    kotak(x + 14, yKaki - 16, 16, 3, '#8a6a4a'); kotak(x + 15, yKaki - 13, 2, 13, '#6b4f36'); kotak(x + 25, yKaki - 13, 2, 13, '#6b4f36');
    kotak(x + 18, yKaki - 22, 7, 6, '#f3f1ea'); kotak(x + 25, yKaki - 20, 2, 3, '#f3f1ea');
    cx.save(); cx.globalAlpha = 0.5; cx.strokeStyle = '#ffffff'; cx.lineWidth = 1.2;
    for (var sp = 0; sp < 2; sp++) { var ph = ((nowMs / 900) + sp * 0.5) % 1; cx.beginPath(); cx.moveTo(x + 20 + sp * 3, yKaki - 24 - ph * 8); cx.lineTo(x + 21 + sp * 3, yKaki - 28 - ph * 8); cx.stroke(); }
    cx.restore();
  }
  function gambarOrang(o, yKaki, t, menit, hujan) {
    var x = o.x, jalan = Math.abs(o.x - o.tx) > 1.5, duduk = o.keadaan === 'duduk' && !jalan;
    var bawaPayung = !!(hujan && !duduk && o.jenis !== 'ojol');
    var langkahK = jalan ? Math.sin(t / 90 + o.id) : 0, r = o.rupa;
    var bob = duduk ? 0 : jalan ? Math.abs(langkahK) * 2 : Math.sin(t / 500 + o.id) * 0.8;
    var lompat = o.lompat > 0 ? Math.sin((1 - o.lompat) * Math.PI) * 8 : 0;
    var y = (duduk ? yKaki - 2 : yKaki) - bob - lompat, baju = BAJU[r.baju], celana = '#33414d', hadap = duduk ? (o.kursi === 1 ? -1 : 1) : o.keadaan === 'pulang' ? o.arahPulang : (o.tx > o.x + 1 ? 1 : o.tx < o.x - 1 ? -1 : 1);
    if (o.jenis === 'kantor') { baju = '#eef2f5'; celana = '#2c3640'; }
    if (o.jenis === 'ojol') baju = '#4f6b3a';
    cx.save(); cx.translate(x, yKaki); cx.scale(0.62, 0.62); cx.translate(-x, -yKaki);
    if (!duduk) { cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(x, yKaki + 1, 13, 3.5, 0, 0, Math.PI * 2); cx.fill(); }
    /* anak kecil ikut keluarga (P293: memakai avatar potret terkini) */
    if (o.jenis === 'keluarga' && !duduk) {
      var kx = x - 15 * hadap;
      kotak(kx - 3, y - 10, 2.6, 10, '#33414d'); kotak(kx + 1, y - 10, 2.6, 10, '#33414d');
      kotakBulat(kx - 6, y - 24, 12, 15, 4, '#f2a516');
      gambarKepalaPotret(kx, y - 31, 8.5, (o.id % 2) ? 'cewek' : 'cowok', tampilanDariNama('anak_' + o.id, (o.id % 2) ? 'cewek' : 'cowok', false), { tanpaLeher: true, baju: '#f2a516', usia: 8 });
    }
    /* kaki (duduk vs berdiri/jalan) */
    if (duduk) {
      kotak(x - 6, y - 14, 14 * hadap, 5, celana);
      kotak(x + (hadap > 0 ? 4 : -10), y - 10, 5, 11, celana);
    } else {
      kotak(x - 6 + langkahK * 2, y - 16, 5, 16, celana); kotak(x + 1 - langkahK * 2, y - 16, 5, 16, celana);
    }
    /* ransel mahasiswa */
    if (o.jenis === 'mahasiswa') kotakBulat(x - 13 * hadap - 5, y - (duduk ? 36 : 40), 10, 20, 3, '#2f3e4a');
    /* badan */
    var yBadan = duduk ? y - 37 : y - 42;
    kotakBulat(x - 11, yBadan, 22, 26, 7, baju);
    if (o.jenis === 'kantor') { cx.strokeStyle = '#2f6fb0'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(x - 4, yBadan + 1); cx.lineTo(x, yBadan + 12); cx.lineTo(x + 4, yBadan + 1); cx.stroke(); kotak(x - 2, yBadan + 12, 4, 5, '#2f6fb0'); }
    if (o.jenis === 'ojol') kotak(x - 11, yBadan + 12, 22, 3, '#d8d8c8');
    /* kepala (P293: upgrade ke avatar potret terkini) */
    var yk = yBadan - 10;
    var gCust = (o.jenis === 'keluarga' || r.perempuan) ? 'cewek' : 'cowok';
    var tpCust = tampilanDariNama('cust_' + (o.id || 0) + '_' + (o.jenis || ''), gCust, o.jenis === 'keluarga');
    gambarKepalaPotret(x, yk - 2, 13.5, gCust, tpCust, { tanpaLeher: true, baju: baju, pakaiHelm: o.jenis === 'ojol' });
    if (o.jenis === 'ojol') {
      cx.fillStyle = '#1f2937'; cx.beginPath(); cx.arc(x, yk - 4, 13.5, Math.PI, 0); cx.fill();
      kotak(x - 13.5, yk - 5, 27, 3, '#f2a516');
    }
    /* tangan: HP pembuat konten, cup kopi (menyeruput saat duduk!), atau payung saat hari hujan */
    if (o.jenis === 'konten' && !o.bawaCup) { kotak(x + 9 * hadap - 2, yBadan - 4, 5, 9, '#222'); kotak(x + 9 * hadap - 1, yBadan - 3, 3, 6, '#7fd3e8'); }
    if (o.bawaCup) {
      var seruput = duduk ? Math.max(0, Math.sin(t / 900 + o.id * 2)) * 9 : 0;
      gambarCup(x + (duduk ? 11 : 13) * hadap, yBadan + 14 - seruput, o.menu, 0.85, o.panas, t);
    }
    if (bawaPayung) {
      var px = x + 3 * hadap, py = yk - 22, wp = PAYUNG[o.id % PAYUNG.length];
      /* gagang payung dipegang tangan */
      cx.strokeStyle = '#3b2f2a'; cx.lineWidth = 1.8;
      cx.beginPath(); cx.moveTo(x + 9 * hadap, yBadan + 8); cx.lineTo(px, py - 14); cx.stroke();
      /* ujung atas payung */
      kotak(px - 1, py - 24, 2, 6, '#2b2420');
      /* tudung payung melengkung */
      cx.fillStyle = wp;
      cx.beginPath(); cx.arc(px, py, 20, Math.PI, 0); cx.closePath(); cx.fill();
      /* garis jari-jari payung agar realistis */
      cx.strokeStyle = 'rgba(255,255,255,.32)'; cx.lineWidth = 1;
      cx.beginPath(); cx.moveTo(px, py - 20); cx.quadraticCurveTo(px - 8, py - 10, px - 10, py); cx.moveTo(px, py - 20); cx.quadraticCurveTo(px + 8, py - 10, px + 10, py); cx.stroke();
    }
    /* rasa sabar dan pesanan (lengkap dengan Panas / Es) */
    if (o.keadaan === 'antre' || o.keadaan === 'dilayani') {
      var geserAtas = bawaPayung ? 24 : 0;
      if (o.keadaan === 'antre') {
        var sisa = Math.max(0, 1 - (menit - o.tiba) / o.sabar);
        kotakBulat(x - 13, yk - 22 - geserAtas, 26, 5, 2.5, 'rgba(0,0,0,.35)');
        kotakBulat(x - 12, yk - 21 - geserAtas, Math.max(2, 24 * sisa), 3, 1.5, sisa > 0.5 ? '#4fbf6a' : sisa > 0.25 ? '#f2a516' : '#d9443a');
      }
      if (o.slot === 0) {
        var teksPesanan = o.menu.cemilan ? o.menu.pendek : o.menu.pendek + (o.panas ? ' · Panas' : ' · Es');
        cx.font = '800 11.5px "Baloo 2", "Nunito", system-ui, sans-serif';
        var tw = cx.measureText(teksPesanan).width + 16, bxx = Math.min(W - tw - 4, Math.max(4, x - tw / 2)), byy = yk - 52 - geserAtas;
        kotakBulat(bxx, byy, tw, 24, 10, o.keadaan === 'dilayani' ? '#f2a516' : '#fbfaf6');
        cx.fillStyle = o.keadaan === 'dilayani' ? '#f2a516' : '#fbfaf6';
        cx.beginPath(); cx.moveTo(x - 5, byy + 23); cx.lineTo(x + 5, byy + 23); cx.lineTo(x, byy + 30); cx.closePath(); cx.fill();
        cx.fillStyle = '#1d2b33'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(teksPesanan, bxx + tw / 2, byy + 12.5);
        kotakDepan = { x: x - 18, y: byy, w: 36, h: yKaki - byy };
      }
    }
    cx.restore();
  }
  /* gambar gelas kopi realistis (panas: cup kertas + sleeve + uap; dingin: cup bening berlapis + es batu + tutup kubah + sedotan) */
  function gambarCup(x, y, menu, sk, panas, t) {
    cx.save(); cx.translate(x, y); cx.scale(sk, sk);
    var id = menu ? menu.id : 'aren';
    if (menu && menu.cemilan) {
      /* kotak cemilan hangat (kentang goreng / tahu balado / mie goreng sosis telur) */
      kotakBulat(-9, -8, 18, 11, 2.5, '#e8d5b5');
      if (id === 'kentang') {
        kotak(-6, -13, 2.5, 7, '#f2c14e'); kotak(-2, -14, 2.5, 8, '#f7d060'); kotak(2, -13, 2.5, 7, '#e6b23c'); kotak(5, -12, 2.2, 6, '#f2c14e');
      } else if (id === 'tahu') {
        kotakBulat(-6, -12, 5, 5, 1.2, '#f5e6c8'); kotakBulat(1, -12, 5, 5, 1.2, '#f5e6c8');
        bulat(-3.5, -10, 2, '#d9443a'); bulat(3.5, -10, 2, '#d9443a');
      } else {
        bulat(0, -9, 6, '#e0a94c'); bulat(-3, -11, 2.5, '#c85a3a'); bulat(3, -10, 2.8, '#fff'); bulat(3, -10, 1.2, '#f2a516');
      }
      cx.restore();
      return;
    }
    var isPanas = panas != null ? !!panas : (menu && (menu.panas || id === 'hitam' || id === 'espresso'));
    if (isPanas) {
      /* uap panas */
      cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 1.2;
      var uap = ((t || 0) / 300) % 4;
      cx.beginPath(); cx.moveTo(-3, -18 - uap); cx.quadraticCurveTo(-5, -22 - uap, -2, -25 - uap); cx.moveTo(3, -17 - uap); cx.quadraticCurveTo(5, -21 - uap, 2, -24 - uap); cx.stroke();
      /* cup kertas meruncing */
      cx.fillStyle = '#f5ead6';
      cx.beginPath(); cx.moveTo(-7, -14); cx.lineTo(7, -14); cx.lineTo(5.2, 3); cx.lineTo(-5.2, 3); cx.closePath(); cx.fill();
      /* sleeve pelindung panas teal */
      cx.fillStyle = '#1f8a80';
      cx.beginPath(); cx.moveTo(-6.4, -9); cx.lineTo(6.4, -9); cx.lineTo(5.8, -2); cx.lineTo(-5.8, -2); cx.closePath(); cx.fill();
      bulat(0, -5.5, 2, '#f2a516');
      /* tutup kopi panas hitam/putih */
      kotakBulat(-8, -17, 16, 3.5, 1.5, '#2b2420');
      kotak(-5.5, -18.5, 11, 2, '#3d342f');
    } else {
      /* lapisan warna kopi es realistis */
      var bawah = id === 'aren' ? '#7a3f11' : id === 'mocha' ? '#4a2414' : id === 'susu' || id === 'cappuccino' ? '#d9bc96' : '#26140c';
      var tengah = id === 'aren' ? '#d8bd97' : id === 'susu' ? '#c49a6c' : id === 'mocha' ? '#7a452b' : id === 'cappuccino' ? '#b88960' : '#3a2116';
      var atas = id === 'cappuccino' ? '#f5efe6' : id === 'aren' || id === 'susu' ? '#5c341d' : '#4e2c1a';
      /* badan cup plastik bening */
      var grd = cx.createLinearGradient(0, -14, 0, 3);
      grd.addColorStop(0, atas); grd.addColorStop(0.55, tengah); grd.addColorStop(1, bawah);
      cx.fillStyle = grd;
      cx.beginPath(); cx.moveTo(-7.2, -14); cx.lineTo(7.2, -14); cx.lineTo(5.2, 3); cx.lineTo(-5.2, 3); cx.closePath(); cx.fill();
      /* es batu mengambang */
      cx.fillStyle = 'rgba(235,248,255,.55)';
      kotak(-4.5, -12, 3.5, 3.2, 'rgba(235,248,255,.55)');
      kotak(1, -11, 3.2, 3, 'rgba(235,248,255,.48)');
      kotak(-1.5, -8, 3, 2.8, 'rgba(235,248,255,.38)');
      /* kilau kaca */
      cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fillRect(-5.2, -13, 2, 14);
      /* tutup kubah (dome lid) + sedotan */
      cx.fillStyle = 'rgba(230,245,252,.78)';
      cx.beginPath(); cx.arc(0, -14, 7.5, Math.PI, 0); cx.closePath(); cx.fill();
      kotak(-8.2, -15, 16.4, 2.2, '#e8f4f8');
      cx.strokeStyle = '#1f8a80'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(2, -12); cx.lineTo(4, -26); cx.stroke();
    }
    cx.restore();
  }
  function aturPembeli(daftar, dMenit, dt) {
    daftar.forEach(function (o) {
      if (o.tx == null) o.tx = o.x;
      if (o.keadaan === 'pulang') { o.tx = o.arahPulang < 0 ? -50 : W + 50; }
      else if (o.keadaan === 'duduk') { o.tx = KURSI_X[o.kursi || 0]; }
      else o.tx = X_DEPAN - (o.slot || 0) * JARAK;
      var laju = (o.keadaan === 'pulang' || o.keadaan === 'duduk') ? 70 * dt / 1000 : 37 * dMenit;
      var d = o.tx - o.x; o.x += Math.sign(d) * Math.min(Math.abs(d), laju);
      if (o.lompat > 0) o.lompat = Math.max(0, o.lompat - dt / 450);
      if (o.efek) {
        var e = o.efek; o.efek = null;
        anim.teks.push({ teks: e.teks, x: o.x, y: 0, umur: 0, warna: e.warna });
        if (e.cup) { anim.cup.push({ x0: X_DEPAN, x1: o.x, u: 0, menu: o.menu, panas: o.panas, id: o.id }); o.bawaCup = false; o.tundaCup = true; }
      }
      if (o.keadaan === 'pulang' && (o.x < -45 || o.x > W + 45)) o.hilang = true;
    });
  }

  /* motor milik pemain, desain sesuai merk & tipe asli (Honda, Yamaha, Suzuki, Kawasaki, Vespa, BMW, Ducati, Harley, Alva) */
  var WARNA_MOTOR = {
    dazz: '#2f6fb0', revo: '#d9443a', mio: '#7a4fa0', beat: '#d9443a', gear: '#2b2f36', supra: '#1f4e8c',
    scoopy: '#f0e2c8', vario: '#c62828', vario160: '#1f2328', mxking: '#1f57a8', aerox: '#232830', aeroxalpha: '#1b3a70',
    icon: '#7fd3e8', em1e: '#e8eef2', alvacervo: '#1f6e8c', fazzio: '#6ec6b8', lexi155: '#3a4654', filano: '#d9c5a0', stylo160: '#2d6a4f',
    nmax: '#2c323b', nmaxturbo: '#4a3d2a', pcx160: '#f4f2ec', pcxroadsync: '#dcd8cf', adv160: '#8a2b2b', xmax250: '#374151', forza250: '#1e293b',
    vespa: '#529b8e', vespasprint: '#e6b800', vespagts: '#2b3a4a', vespa946: '#d4af37',
    satriafu: '#1e64b8', cb150r: '#c62828', klx150: '#3da337', w175: '#2d4a3e', crf150l: '#d93829', wr155r: '#1d4ed8', rxking: '#2b2b2b'
  };
  function gambarParkir(x, y, id, m) {
    gambarMotorKu(x, y + 12, id, { kiri: true }, 0);
    if (gelap(m) > 0.4) { cx.fillStyle = 'rgba(10,18,45,' + (gelap(m) * 0.28).toFixed(2) + ')'; cx.fillRect(x - 34, y - 28, 68, 48); }
  }

  /* ---------- wajah & proporsi karakter anatomis 1:1 dengan potret profil (kulit, rambut, mata, kacamata, mulut) ---------- */
  /* P94: pakai data penampilan yang tersimpan apa adanya (kulit/rambut id), agar pemain tidak berganti rupa saat rumah/kerja/narik */
  /* P254: Satu sumber kebenaran penampilan karakter & NPC — foto profil dan seluruh adegan 100% identik dengan avatar utama! */
  function _lumaHex(h) {
    var s = String(h || '').replace('#', '');
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    if (s.length !== 6) return 240;
    var r = parseInt(s.slice(0, 2), 16) || 0, gr = parseInt(s.slice(2, 4), 16) || 0, b = parseInt(s.slice(4, 6), 16) || 0;
    return 0.299 * r + 0.587 * gr + 0.114 * b;
  }
  function _kulitCerahObj(tp, isBoy) {
    var ED = g.KK_KARAKTER_ED;
    if (ED && tp && tp.kulit) {
      var klE = ED.cari(ED.KULIT, tp.kulit, ED.ALIAS_KULIT);
      return { hex: klE.hex, mid: klE.mid || klE.hex, bayang: klE.bayang || '#e2c2aa' };
    }
    if (tp && tp.kulitHex && _lumaHex(tp.kulitHex) >= 198) {
      return { hex: tp.kulitHex, mid: tp.kulitMid || tp.kulitHex, bayang: tp.kulitBayang || '#e2c2aa' };
    }
    if (ED && ED.KULIT && ED.KULIT.length) {
      var klDef = ED.KULIT[isBoy ? 1 : 0];
      return { hex: klDef.hex, mid: klDef.mid || klDef.hex, bayang: klDef.bayang || '#e2c2aa' };
    }
    return { hex: isBoy ? '#fdf0e4' : '#fff6ef', mid: isBoy ? '#f7e2d0' : '#fae9dc', bayang: '#e2c2aa' };
  }
  function tampilanPakai(tp, label, gender, isAnak) {
    var gnd = gender === 'cowok' ? 'cowok' : 'cewek';
    if (!tp || (!tp.kulitHex && !tp.kulit && tp.rambut === undefined)) return tampilanDariNama(label || '', gnd, isAnak);
    var ED = g.KK_KARAKTER_ED;
    var out = Object.assign({}, tp);
    var kl = _kulitCerahObj(out, gnd === 'cowok');
    out.kulitHex = kl.hex; out.kulitBayang = kl.bayang;
    if (ED && out.warnaRambut) {
      var wr = ED.cari(ED.WARNA_RAMBUT, out.warnaRambut);
      out.rambutHex = wr.hex; out.rambutKilau = wr.kilau || wr.hi || 'rgba(226,232,255,0.34)';
    } else if (!out.rambutHex) {
      var wr0 = ED ? ED.cari(ED.WARNA_RAMBUT, out.warnaRambut) : { hex: '#1b1824', hi: 'rgba(226,232,255,0.34)' };
      out.rambutHex = wr0.hex; out.rambutKilau = wr0.kilau || wr0.hi || 'rgba(226,232,255,0.34)';
    }
    if (ED && out.warnaMata) {
      var wm = ED.cari(ED.WARNA_MATA, out.warnaMata);
      out.mataHex = wm.mid || wm.top;
    }
    return out;
  }
  function tampilanDariNama(nama, gender, isAnak) {
    var isBoy = gender === 'cowok';
    var ED = g.KK_KARAKTER_ED;
    var h = hashNama((nama || 'warga') + '|' + (isBoy ? 'cowok' : 'cewek'));
    if (ED) {
      var kl = ED.KULIT[h % ED.KULIT.length];
      var wr = ED.WARNA_RAMBUT[(h >>> 3) % ED.WARNA_RAMBUT.length];
      var wm = ED.WARNA_MATA[(h >>> 6) % ED.WARNA_MATA.length];
      var wh = ED.WARNA_HIJAB[(h >>> 8) % ED.WARNA_HIJAB.length];
      var bw = ED.BENTUK_WAJAH[(h >>> 10) % ED.BENTUK_WAJAH.length];
      var detPool = ED.DETAIL_WAJAH.filter(function (d) { return d.gender === 'all' || (isBoy ? d.gender === 'cowok' : d.gender === 'cewek'); });
      var dw = ((h >>> 12) % 3 === 0) ? detPool[(h >>> 14) % detPool.length].id : 'polos';
      var rMax = isBoy ? ED.NAMA_RAMBUT_COWOK.length : ED.NAMA_RAMBUT.length;
      var rNum = isAnak ? ((h >>> 2) % (isBoy ? 8 : 30)) : ((h >>> 2) % rMax);
      return {
        tubuh: 'normal',
        kulit: kl.id, kulitHex: kl.hex, kulitBayang: kl.bayang || kl.mid || '#ead2c4',
        warnaRambut: wr.id, rambutHex: wr.hex, rambutKilau: wr.hi || 'rgba(226,232,255,0.34)',
        warnaHijab: wh.id, warnaMata: wm.id, mataHex: wm.mid || wm.top,
        bentukWajah: bw.id, detailWajah: isAnak ? 'polos' : dw,
        rambut: rNum,
        mata: (h >>> 5) % 30, alis: (h >>> 7) % 30, hidung: (h >>> 9) % 30, mulut: (h >>> 11) % 30,
        atasan: 'kaos', bawahan: 'panjang', isAnak: !!isAnak
      };
    }
    return { kulitHex: '#fff7f2', kulitBayang: '#ead2c4', rambutHex: '#1b1824', rambutKilau: '#3e3533', rambut: isBoy ? 0 : 30, mata: 0, alis: 0, hidung: 0, mulut: 0, isAnak: !!isAnak };
  }
  /* P679: Parser usia aman (usia 0 = Bayi, tidak pernah jadi 24!) + 8 tahap usia nyata */
  function _parseUsiaAman(val, fallback) {
    if (val === 0 || val === '0') return 0;
    var n = Number(val);
    if (val == null || val === '' || isNaN(n)) return fallback != null ? fallback : 24;
    return Math.max(0, Math.min(95, n));
  }
  function _faseDariUsia(u) {
    if (u < 2) return 'bayi';
    if (u < 6) return 'balita';
    if (u < 13) return 'anak';
    if (u < 18) return 'remaja';
    if (u < 24) return 'muda';
    if (u < 45) return 'dewasa';
    if (u < 60) return 'paruh_baya';
    return 'tua';
  }
  function _headYUntukUsia(u) {
    var f = _faseDariUsia(u);
    if (f === 'bayi') return -58;
    if (f === 'balita') return -75;
    if (f === 'anak') return -89;
    if (f === 'remaja') return -101;
    return -109;
  }

  var _kepalaSpriteCache = {}, _kepalaSpriteKeys = [];
  function gambarKepalaMini(targetCtx, x, y, r, gender, tp, opts) {
    opts = opts || {};
    var gnd = gender === 'cowok' ? 'cowok' : 'cewek';
    var tpUse = tampilanPakai(tp, opts.nama || '', gnd, !!opts.isAnak);
    var uUse = _parseUsiaAman(opts.usia != null ? opts.usia : (tpUse && tpUse.usia != null ? tpUse.usia : 24), 24);
    var rot = opts.rot || 0;
    var ronaHb = opts.ronaHb || 0;
    if (typeof document !== 'undefined' && document.createElement && Math.abs(rot) < 0.001 && !ronaHb) {
      var uBucket = _faseDariUsia(uUse);
      var kSp = gnd + '|' + (tpUse.kulit || '') + '|' + (tpUse.rambut != null ? tpUse.rambut : '') + '|' + (tpUse.warnaRambut || '') + '|' + (tpUse.warnaMata || '') + '|' + (tpUse.bentukWajah || '') + '|' + (tpUse.detailWajah || '') + '|' + (tpUse.mata != null ? tpUse.mata : '') + '|' + (tpUse.alis != null ? tpUse.alis : '') + '|' + (tpUse.hidung != null ? tpUse.hidung : '') + '|' + (tpUse.mulut != null ? tpUse.mulut : '') + '|' + (tpUse.warnaHijab || '') + '|' + (opts.pakaiHelm ? 1 : 0) + '|' + (opts.tanpaLeher ? 1 : 0) + '|' + (opts.merem ? 1 : 0) + '|' + (opts.ekspresi || '') + '|' + uBucket;
      var qK = Math.min(4, Math.max(1, Math.ceil(skalaPiksel(targetCtx) * (r / 20) * 2) / 2)); kSp += '|q' + qK;
      var spC = _kepalaSpriteCache[kSp];
      if (!spC) {
        var cvK = document.createElement('canvas');
        var rRef = 20;
        cvK.width = Math.ceil(128 * qK); cvK.height = Math.ceil(128 * qK);
        var gK = cvK.getContext('2d');
        if (gK) {
          gK.scale(qK, qK);
          gambarKarakterAnime(gK, 64, 64, gnd, 1000, {
            headOnly: true,
            skala: (rRef / 14.8) / 0.64,
            tampilan: tpUse,
            usia: uUse,
            rot: 0,
            merem: !!opts.merem,
            pakaiHelm: !!opts.pakaiHelm,
            tanpaLeher: !!opts.tanpaLeher,
            baju: opts.baju,
            ekspresi: opts.ekspresi || ''
          });
          if (_kepalaSpriteKeys.length >= 60) {
            var oldK = _kepalaSpriteKeys.shift();
            delete _kepalaSpriteCache[oldK];
          }
          _kepalaSpriteKeys.push(kSp);
          spC = _kepalaSpriteCache[kSp] = cvK;
        }
      }
      if (spC) {
        var scK = r / 20;
        targetCtx.drawImage(spC, x - 64 * scK, y - 64 * scK, 128 * scK, 128 * scK);
        return;
      }
    }
    gambarKarakterAnime(targetCtx, x, y, gnd, opts.t || 1000, {
      headOnly: true,
      skala: (r / 14.8) / 0.64,
      tampilan: tpUse,
      usia: uUse,
      rot: rot,
      merem: !!opts.merem,
      ronaHb: ronaHb,
      pakaiHelm: !!opts.pakaiHelm,
      tanpaLeher: !!opts.tanpaLeher,
      baju: opts.baju,
      ekspresi: opts.ekspresi || ''
    });
  }
  function gambarKepalaPotret(x, y, r, gender, tp, opts) {
    opts = opts || {};
    if (opts.tanpaClip) {
      gambarKepalaMini(cx, x, y, r, gender, tp, opts);
      return;
    }
    /* P276: Clip otomatis tepat di garis leher/bahu agar rambut panjang TIDAK PERNAH menutupi tubuh di scene WC/berak, mandi, tidur, me-time, kerja, & HB */
    var batasBawah = opts.batasBawah != null ? opts.batasBawah : (r * 1.22);
    cx.save();
    cx.beginPath();
    cx.rect(x - r * 2.2, y - r * 2.4, r * 4.4, r * 2.4 + batasBawah);
    cx.clip();
    gambarKepalaMini(cx, x, y, r, gender, tp, opts);
    cx.restore();
  }
  function _gambarKepalaPotretLegacy(x, y, r, gender, tp, opts) {
    opts = opts || {};
    var cewek = gender === 'cewek';
    var T = tampilanPakai(tp, opts.nama, gender, opts.isAnak);
    var kulit = T.kulitHex || '#fdeee4', bayang = T.kulitBayang || '#ecd2c2';
    var rambut = T.rambutHex || '#1c1817', kilau = T.rambutKilau || '#3e3533';
    var gayaR = T.rambut || (cewek ? 'panjang' : 'rapi');
    var gayaM = T.mata || 'cerah', gayaB = T.mulut || 'senyum';
    var baju = opts.baju || (cewek ? '#c94872' : '#1b6b63');
    cx.save();
    cx.translate(x, y);
    if (opts.rot) cx.rotate(opts.rot);
    var s = r / 13; /* unit dasar setara r=13 pada proporsi fotoWajah */

    /* 1. Rambut belakang */
    if (opts.isAnak) {
      bulat(-11 * s, -6 * s, 4.8 * s, rambut); bulat(11 * s, -6 * s, 4.8 * s, rambut);
    } else if (!cewek) {
      if (gayaR === 'gondrong') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.moveTo(-13 * s, -2 * s); cx.quadraticCurveTo(-15 * s, 11 * s, -11 * s, 16 * s);
        cx.lineTo(11 * s, 16 * s); cx.quadraticCurveTo(15 * s, 11 * s, 13 * s, -2 * s);
        cx.arc(0, -3 * s, 13.5 * s, 0, Math.PI, true); cx.closePath(); cx.fill();
      } else if (gayaR === 'ikal') {
        bulat(-9 * s, -9 * s, 5.6 * s, rambut); bulat(0, -12 * s, 6.4 * s, rambut); bulat(9 * s, -9 * s, 5.6 * s, rambut);
      }
    } else {
      if (gayaR === 'hijab') {
        cx.fillStyle = baju;
        cx.beginPath(); cx.arc(0, -1 * s, 15 * s, Math.PI, 0);
        cx.quadraticCurveTo(16 * s, 14 * s, 11 * s, 21 * s); cx.lineTo(-11 * s, 21 * s);
        cx.quadraticCurveTo(-16 * s, 14 * s, -15 * s, -1 * s); cx.closePath(); cx.fill();
      } else if (gayaR === 'gelombang') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.arc(0, -2 * s, 14.5 * s, Math.PI, 0);
        cx.quadraticCurveTo(17 * s, 11 * s, 13 * s, 21 * s); cx.lineTo(-13 * s, 21 * s);
        cx.quadraticCurveTo(-17 * s, 11 * s, -14.5 * s, -2 * s); cx.closePath(); cx.fill();
        bulat(-13.5 * s, 9 * s, 4.2 * s, rambut); bulat(13.5 * s, 9 * s, 4.2 * s, rambut);
      } else if (gayaR === 'bob') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.arc(0, -2 * s, 14 * s, Math.PI, 0);
        cx.quadraticCurveTo(15 * s, 8 * s, 11 * s, 13 * s); cx.lineTo(-11 * s, 13 * s);
        cx.quadraticCurveTo(-15 * s, 8 * s, -14 * s, -2 * s); cx.closePath(); cx.fill();
      } else if (gayaR === 'kuncir') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.moveTo(9 * s, -8 * s); cx.quadraticCurveTo(20 * s, -10 * s, 18 * s, 6 * s);
        cx.quadraticCurveTo(14 * s, 1 * s, 9 * s, -2 * s); cx.closePath(); cx.fill();
        bulat(10.5 * s, -8 * s, 2.4 * s, '#f2a516');
      } else {
        /* panjang lurus / poni */
        cx.fillStyle = rambut;
        cx.beginPath(); cx.arc(0, -2 * s, 14.2 * s, Math.PI, 0);
        cx.lineTo(14.5 * s, 21 * s); cx.lineTo(-14.5 * s, 21 * s); cx.closePath(); cx.fill();
      }
    }

    /* 2. Leher, telinga & kontur wajah proporsional */
    if (!opts.tanpaLeher) kotakBulat(-3.6 * s, 9.5 * s, 7.2 * s, 7.5 * s, 3 * s, bayang);
    if (gayaR !== 'hijab') {
      bulat(-11.2 * s, 1.5 * s, 2.5 * s, kulit); bulat(11.2 * s, 1.5 * s, 2.5 * s, kulit);
    }
    cx.fillStyle = kulit;
    cx.beginPath();
    cx.moveTo(-10.8 * s, -2 * s);
    cx.bezierCurveTo(-10.8 * s, -11 * s, -5.5 * s, -13.2 * s, 0, -13.2 * s);
    cx.bezierCurveTo(5.5 * s, -13.2 * s, 10.8 * s, -11 * s, 10.8 * s, -2 * s);
    cx.bezierCurveTo(10.8 * s, 6.2 * s, 5.2 * s, 12.2 * s, 0, 12.8 * s);
    cx.bezierCurveTo(-5.2 * s, 12.2 * s, -10.8 * s, 6.2 * s, -10.8 * s, -2 * s);
    cx.closePath(); cx.fill();

    /* rona pipi & garis hidung lembut */
    cx.fillStyle = cewek ? 'rgba(232,122,130,.34)' : 'rgba(232,122,130,.20)';
    cx.beginPath(); cx.ellipse(-6.5 * s, 4 * s, 2.6 * s, 1.4 * s, 0, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(6.5 * s, 4 * s, 2.6 * s, 1.4 * s, 0, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = bayang; cx.lineWidth = Math.max(1, 1.05 * s); cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(-0.3 * s, 0.5 * s); cx.lineTo(-0.8 * s, 3.6 * s); cx.quadraticCurveTo(0, 4.3 * s, 1.1 * s, 3.6 * s); cx.stroke();

    /* 3. Alis & Mata sesuai pilihan (cerah, tajam, sipit, lembut, kacamata) */
    cx.strokeStyle = rambut; cx.lineWidth = (cewek ? 1.15 : 1.55) * s;
    cx.beginPath(); cx.moveTo(-7.5 * s, -3 * s); cx.quadraticCurveTo(-4.8 * s, -4.4 * s, -2.2 * s, -3.2 * s);
    cx.moveTo(2.2 * s, -3.2 * s); cx.quadraticCurveTo(4.8 * s, -4.4 * s, 7.5 * s, -3 * s); cx.stroke();
    if (opts.merem || anim.kedip > 0) {
      cx.strokeStyle = '#231815'; cx.lineWidth = 1.35 * s;
      cx.beginPath(); cx.arc(-4.8 * s, 0.8 * s, 2.2 * s, 0.15 * Math.PI, 0.85 * Math.PI); cx.stroke();
      cx.beginPath(); cx.arc(4.8 * s, 0.8 * s, 2.2 * s, 0.15 * Math.PI, 0.85 * Math.PI); cx.stroke();
    } else if (gayaM === 'sipit') {
      cx.strokeStyle = '#1e1513'; cx.lineWidth = 1.5 * s;
      cx.beginPath(); cx.moveTo(-7.2 * s, 0.8 * s); cx.quadraticCurveTo(-4.8 * s, -0.6 * s, -2.4 * s, 0.8 * s);
      cx.moveTo(2.4 * s, 0.8 * s); cx.quadraticCurveTo(4.8 * s, -0.6 * s, 7.2 * s, 0.8 * s); cx.stroke();
      bulat(-4.8 * s, 0.9 * s, 1.25 * s, '#1e1513'); bulat(4.8 * s, 0.9 * s, 1.25 * s, '#1e1513');
    } else if (gayaM === 'tajam') {
      cx.fillStyle = '#fff';
      cx.beginPath(); cx.ellipse(-4.8 * s, 0.9 * s, 2.4 * s, 1.5 * s, 0.1, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.ellipse(4.8 * s, 0.9 * s, 2.4 * s, 1.5 * s, -0.1, 0, Math.PI * 2); cx.fill();
      bulat(-4.7 * s, 1 * s, 1.5 * s, '#231815'); bulat(4.7 * s, 1 * s, 1.5 * s, '#231815');
      bulat(-4.2 * s, 0.5 * s, 0.55 * s, '#fff'); bulat(5.2 * s, 0.5 * s, 0.55 * s, '#fff');
      cx.strokeStyle = '#1b1311'; cx.lineWidth = 1.35 * s;
      cx.beginPath(); cx.moveTo(-7.4 * s, -0.1 * s); cx.lineTo(-2.2 * s, 0.6 * s); cx.moveTo(7.4 * s, -0.1 * s); cx.lineTo(2.2 * s, 0.6 * s); cx.stroke();
    } else {
      var ryM = gayaM === 'lembut' ? 1.85 : 2.15;
      cx.fillStyle = '#fff';
      cx.beginPath(); cx.ellipse(-4.8 * s, 0.8 * s, 2.45 * s, ryM * s, 0, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.ellipse(4.8 * s, 0.8 * s, 2.45 * s, ryM * s, 0, 0, Math.PI * 2); cx.fill();
      bulat(-4.7 * s, 0.9 * s, 1.65 * s, gayaM === 'lembut' ? '#3a251d' : '#221714');
      bulat(4.7 * s, 0.9 * s, 1.65 * s, gayaM === 'lembut' ? '#3a251d' : '#221714');
      bulat(-4.1 * s, 0.3 * s, 0.62 * s, '#fff'); bulat(5.3 * s, 0.3 * s, 0.62 * s, '#fff');
    }
    if (gayaM === 'kacamata') {
      cx.strokeStyle = '#2c353d'; cx.lineWidth = 1.15 * s;
      cx.strokeRect(-8.4 * s, -1.6 * s, 7.2 * s, 4.8 * s);
      cx.strokeRect(1.2 * s, -1.6 * s, 7.2 * s, 4.8 * s);
      cx.beginPath(); cx.moveTo(-1.2 * s, 0.6 * s); cx.lineTo(1.2 * s, 0.6 * s); cx.stroke();
    }

    /* 4. Mulut sesuai pilihan (senyum, lebar, kalem, smirk, mungil) */
    var bibir = cewek ? '#d65a6e' : '#b3665d';
    cx.strokeStyle = bibir; cx.lineWidth = 1.35 * s;
    if (gayaB === 'lebar' && !opts.merem) {
      cx.fillStyle = '#fff';
      cx.beginPath(); cx.moveTo(-3.8 * s, 6.4 * s); cx.quadraticCurveTo(0, 10.2 * s, 3.8 * s, 6.4 * s); cx.closePath(); cx.fill(); cx.stroke();
    } else if (gayaB === 'kalem') {
      cx.beginPath(); cx.moveTo(-2.7 * s, 7 * s); cx.quadraticCurveTo(0, 8 * s, 2.7 * s, 7 * s); cx.stroke();
    } else if (gayaB === 'smirk') {
      cx.beginPath(); cx.moveTo(-2.8 * s, 7.3 * s); cx.quadraticCurveTo(1 * s, 7.8 * s, 3.4 * s, 6 * s); cx.stroke();
    } else if (gayaB === 'mungil') {
      cx.beginPath(); cx.moveTo(-2 * s, 6.9 * s); cx.quadraticCurveTo(0, 8.6 * s, 2 * s, 6.9 * s); cx.stroke();
    } else {
      cx.beginPath(); cx.moveTo(-3.4 * s, 6.5 * s); cx.quadraticCurveTo(0, 9.3 * s, 3.4 * s, 6.5 * s); cx.stroke();
    }

    /* 5. Rambut depan / Hijab / Peci */
    if (!cewek) {
      cx.fillStyle = rambut;
      if (gayaR === 'koma') {
        cx.beginPath(); cx.arc(0, -2.5 * s, 11.8 * s, Math.PI, 0);
        cx.quadraticCurveTo(8 * s, -7 * s, 3 * s, -4 * s); cx.quadraticCurveTo(0, -8.5 * s, -2 * s, -3.5 * s);
        cx.quadraticCurveTo(-7 * s, -7 * s, -11.8 * s, -2.5 * s); cx.closePath(); cx.fill();
      } else if (gayaR === 'undercut') {
        cx.beginPath(); cx.arc(0, -5 * s, 11.2 * s, Math.PI * 1.04, Math.PI * 1.96);
        cx.quadraticCurveTo(0, -9.5 * s, -10.8 * s, -5 * s); cx.closePath(); cx.fill();
      } else if (gayaR === 'peci') {
        cx.beginPath(); cx.arc(0, -4 * s, 11.4 * s, Math.PI, 0); cx.closePath(); cx.fill();
        kotakBulat(-11.2 * s, -16.5 * s, 22.4 * s, 9.5 * s, 2.4 * s, '#17191d');
        cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 1 * s;
        cx.beginPath(); cx.moveTo(-9.5 * s, -13 * s); cx.lineTo(9.5 * s, -13 * s); cx.stroke();
      } else {
        cx.beginPath(); cx.arc(0, -3 * s, 11.8 * s, Math.PI * 0.98, Math.PI * 2.02);
        cx.quadraticCurveTo(3 * s, -8.8 * s, -3 * s, -8.2 * s);
        cx.quadraticCurveTo(-8 * s, -7.2 * s, -11.8 * s, -2.5 * s); cx.closePath(); cx.fill();
      }
      if (gayaR !== 'peci' && gayaR !== 'ikal') {
        cx.strokeStyle = kilau; cx.lineWidth = 1.2 * s;
        cx.beginPath(); cx.moveTo(-6 * s, -10.5 * s); cx.quadraticCurveTo(0, -12.8 * s, 6 * s, -10.2 * s); cx.stroke();
      }
    } else if (gayaR === 'hijab') {
      cx.strokeStyle = baju; cx.lineWidth = 3.2 * s;
      cx.beginPath(); cx.arc(0, 0, 11.6 * s, 0, Math.PI * 2); cx.stroke();
      cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 1.1 * s;
      cx.beginPath(); cx.arc(0, -0.5 * s, 10.6 * s, Math.PI * 1.08, Math.PI * 1.92); cx.stroke();
    } else if (gayaR === 'poni') {
      cx.fillStyle = rambut;
      cx.beginPath(); cx.arc(0, -2.8 * s, 12.2 * s, Math.PI * 0.96, Math.PI * 2.04);
      cx.lineTo(9.5 * s, -4.5 * s); cx.lineTo(-9.5 * s, -4.5 * s); cx.closePath(); cx.fill();
    } else {
      cx.fillStyle = rambut;
      cx.beginPath(); cx.arc(0, -2.8 * s, 12.2 * s, Math.PI * 0.95, Math.PI * 2.05);
      cx.quadraticCurveTo(5 * s, -8.5 * s, -1 * s, -8.5 * s);
      cx.quadraticCurveTo(-7 * s, -7.5 * s, -12.2 * s, -2 * s); cx.closePath(); cx.fill();
      cx.strokeStyle = kilau; cx.lineWidth = 1.2 * s;
      cx.beginPath(); cx.moveTo(-6 * s, -10.5 * s); cx.quadraticCurveTo(1 * s, -12.8 * s, 7 * s, -10 * s); cx.stroke();
    }
    if (opts.topiBarista) {
      kotakBulat(-12.5 * s, -18 * s, 25 * s, 8.5 * s, 4 * s, '#155e57');
      kotak(1.5 * s, -11.5 * s, 15 * s, 3 * s, '#155e57');
    }
    /* P83 + P86 (Fix #2): Aksesori wajah bersih & tampan/cantik tanpa tahi lalat / freckles */
    var aks = T.aksesori || 'none';
    if (aks === 'kacamata_bulat' || aks === 'kacamata_tipis') {
      cx.strokeStyle = '#334155'; cx.lineWidth = (aks === 'kacamata_tipis' ? 0.85 : 1.15) * s;
      cx.beginPath(); cx.arc(-4.8 * s, 0.8 * s, 3.2 * s, 0, Math.PI * 2); cx.stroke();
      cx.beginPath(); cx.arc(4.8 * s, 0.8 * s, 3.2 * s, 0, Math.PI * 2); cx.stroke();
      cx.beginPath(); cx.moveTo(-1.6 * s, 0.8 * s); cx.lineTo(1.6 * s, 0.8 * s); cx.stroke();
    } else if (aks === 'jepit_rambut') {
      kotakBulat(5.5 * s, -8.8 * s, 5.2 * s, 1.8 * s, 0.8 * s, '#f472b6');
    } else if (aks === 'anting_bulat' || aks === 'anting_mutiara') {
      var wAnt = aks === 'anting_mutiara' ? '#f8fafc' : '#fbbf24';
      bulat(-11.4 * s, 4.2 * s, 1.3 * s, wAnt); bulat(11.4 * s, 4.2 * s, 1.3 * s, wAnt);
    } else if (aks === 'anting_kiri') {
      bulat(-11.4 * s, 4.2 * s, 1.2 * s, '#cbd5e1');
    } else if (aks === 'bando') {
      cx.strokeStyle = '#fb7185'; cx.lineWidth = 2.1 * s;
      cx.beginPath(); cx.arc(0, -1.5 * s, 12.2 * s, Math.PI * 1.12, Math.PI * 1.88); cx.stroke();
    } else if (aks === 'kumis_tipis') {
      cx.strokeStyle = rambut; cx.lineWidth = 1.1 * s;
      cx.beginPath(); cx.moveTo(-3.2 * s, 5.2 * s); cx.quadraticCurveTo(0, 4.2 * s, 3.2 * s, 5.2 * s); cx.stroke();
    } else if (aks === 'jenggot_rapi') {
      cx.strokeStyle = rambut; cx.lineWidth = 1.4 * s;
      cx.beginPath(); cx.arc(0, 5.5 * s, 6.2 * s, 0.2 * Math.PI, 0.8 * Math.PI); cx.stroke();
    }
    cx.restore();
  }

  /* Karakter berdiri penuh dengan proporsi anatomis realistis (~165–170 cm = ~136–142 px pada skala 1.0) */
  var _charSpriteCache = {}, _charSpriteKeys = [];
  function gambarKarakterRumah(x, y, gender, t, o) {
    o = o || {};
    if (_sembunyiPemain && o.label && (o.label === _namaPemainAktif || o.label === 'Kamu')) { if (!_posPemain) _posPemain = { tf: cx.getTransform(), x: x, y: y, sk: 0.81 * (o.skala || 1) * (o.diRumah ? 1.12 : 0.64 * (_modeAkt ? 1.4 : 1)) }; return; }
    if (_modeAkt && !o.diRumah && o.skala && !o._boost) { o = Object.assign({}, o, { skala: o.skala * 1.4, _boost: 1 }); }
    if (o.diRumah && !o._rb && !o.hb && !o.tidur) { o = Object.assign({}, o, { skala: (o.skala || 1) * 1.40, _rb: 1 }); }
    var sk = o.skala || 1, cewek = gender === 'cewek';
    var sedangJalan = !!o.jalan;
    if (typeof document !== 'undefined' && document.createElement && !o.hb && !o.tidur && !o.duduk && !o.mandi && !o.nunduk && sk <= 1.2) {
      var step = sedangJalan ? (((Math.floor(t / 130) % 4) + 4) % 4) : 0;
      var arahK = (o.arah != null && o.arah < 0) ? -1 : 1;
      var tpK = tampilanPakai(o.tampilan, o.label, gender, sk < 0.72);
      var uK = _parseUsiaAman(o.usia != null ? o.usia : (tpK && tpK.usia != null ? tpK.usia : 24), 24);
      var kC = (cewek ? 'c' : 'm') + '|' + _faseDariUsia(uK) + '|' + Math.round(sk * 100) + '|' + step + '|' + arahK + '|' + (o.baju || '') + '|' + (o.celana || '') + '|' + (o.label || '') + '|' + (o.driver ? 1 : 0) + '|' + (tpK.kulit || '') + '|' + (tpK.rambut != null ? tpK.rambut : '') + '|' + (tpK.warnaRambut || '') + '|' + (tpK.warnaMata || '') + '|' + (tpK.bentukWajah || '') + '|' + (tpK.detailWajah || '') + '|' + (tpK.mata != null ? tpK.mata : '') + '|' + (tpK.mulut != null ? tpK.mulut : '') + '|' + (tpK.warnaHijab || '') + '|' + (tpK.atasan || '') + '|' + (tpK.bawahan || '');
      var qC = skalaPiksel(cx); kC += '|q' + qC + '|h' + (o.hamilBln != null ? Math.round(Math.min(9, o.hamilBln) * 2) : (o.hamil ? 12 : 0));
      var spC = _charSpriteCache[kC];
      if (!spC) {
        var cwS = Math.ceil(120 * sk), chS = Math.ceil(190 * sk);
        var oxS = Math.round(cwS * 0.5), oyS = chS - Math.round(18 * sk);
        var cvC = document.createElement('canvas');
        cvC.width = Math.ceil(cwS * qC); cvC.height = Math.ceil(chS * qC);
        var gC = cvC.getContext('2d');
        if (gC) {
          gC.scale(qC, qC);
          var tFake = sedangJalan ? (step * 220) : 1000;
          gambarKarakterAnime(gC, oxS, oyS, gender, tFake, o);
          if (_charSpriteKeys.length >= 48) {
            var oldCk = _charSpriteKeys.shift();
            delete _charSpriteCache[oldCk];
          }
          _charSpriteKeys.push(kC);
          spC = _charSpriteCache[kC] = { cv: cvC, ox: oxS, oy: oyS, w: cwS, h: chS };
        }
      }
      if (spC) {
        cx.drawImage(spC.cv, x - spC.ox, y - spC.oy, spC.w || spC.cv.width, spC.h || spC.cv.height);
        return;
      }
    }
    gambarKarakterAnime(cx, x, y, gender, t, o);
    return;
  }

  var _jasHujanAktif = false, _namaPemainAktif = '', _sembunyiPemain = false, _posPemain = null;
  /* P114: tekstur rambut realistis: helaian halus, volume (gelap di tepi) dan kilau. Dipakai setelah path rambut di-fill (path aktif jadi area klip). */
  function _helaiAcak(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function _teksturRambut(c, wr, jenis, p) {
    p = p || {};
    var hi = (wr && wr.hi) || 'rgba(226,232,255,0.34)';
    c.save(); c.clip(); c.lineCap = 'round';
    if (jenis === 'depan') {
      var gr = c.createRadialGradient(0, -16, 3, 0, -8, 25);
      gr.addColorStop(0, 'rgba(255,255,255,0.07)'); gr.addColorStop(0.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.26)');
      c.fillStyle = gr; c.fillRect(-26, -34, 52, 58);
      var n = p.n || 19;
      for (var a = 0; a < n; a++) {
        var u = (a / (n - 1)) * 2 - 1, r1 = _helaiAcak(a, 1), r2 = _helaiAcak(a, 2);
        var xe = u * (16.5 + r1 * 2), ye = -4 + Math.abs(u) * 12 + r2 * 3;
        c.globalAlpha = 1;
        c.strokeStyle = a % 3 === 0 ? hi : (a % 3 === 1 ? 'rgba(10,5,4,0.34)' : 'rgba(255,255,255,0.11)');
        c.lineWidth = a % 3 === 0 ? 0.6 : 0.5;
        c.beginPath(); c.moveTo(u * 3 + (r1 - 0.5) * 2, -24.5);
        c.bezierCurveTo(u * 9, -23 + r2 * 2, xe * 0.95, -14 + Math.abs(u) * 6, xe, ye); c.stroke();
      }
      c.globalAlpha = 0.55; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(-3.5, -12.5, 11.5, Math.PI * 1.22, Math.PI * 1.5); c.stroke();
    } else if (jenis === 'belakang') {
      var top = p.atas, bw = p.lebar, bot = p.bawah, wv = p.gelombang || 0;
      var gx = c.createLinearGradient(-bw - 4, 0, bw + 4, 0);
      gx.addColorStop(0, 'rgba(0,0,0,0.30)'); gx.addColorStop(0.28, 'rgba(0,0,0,0)'); gx.addColorStop(0.5, 'rgba(255,255,255,0.05)'); gx.addColorStop(0.72, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,0.30)');
      c.fillStyle = gx; c.fillRect(-bw - 6, top, bw * 2 + 12, bot - top + 12);
      var m = p.n || 15;
      for (var b = 0; b < m; b++) {
        var v = (b / (m - 1)) * 2 - 1, q1 = _helaiAcak(b, 3), q2 = _helaiAcak(b, 4);
        var x0 = v * 13, xb = v * (bw - 1.5) + (q1 - 0.5) * 2;
        c.strokeStyle = b % 3 === 0 ? hi : (b % 3 === 1 ? 'rgba(10,5,4,0.30)' : 'rgba(255,255,255,0.10)');
        c.lineWidth = b % 3 === 0 ? 0.65 : 0.5;
        c.beginPath(); c.moveTo(x0, top + 8);
        c.bezierCurveTo(x0 + v * 5 + wv * (q2 - 0.5), top + (bot - top) * 0.35, xb + wv * (0.5 - q2), top + (bot - top) * 0.7, xb, bot - 3 - q2 * 6); c.stroke();
      }
    } else if (jenis === 'ekor') {
      var L = p.panjang || 30, sd = p.sisi || 1;
      for (var e = 0; e < 9; e++) {
        var w = (e / 8) * 2 - 1, z1 = _helaiAcak(e, 5);
        c.strokeStyle = e % 3 === 0 ? hi : (e % 3 === 1 ? 'rgba(10,5,4,0.32)' : 'rgba(255,255,255,0.10)');
        c.lineWidth = e % 3 === 0 ? 0.65 : 0.5;
        c.beginPath(); c.moveTo(sd * 3, 1); c.bezierCurveTo(sd * (12 + w * 3), 0, sd * (17 + w * 4), L * 0.5, sd * (12 + w * 5), L + 2 + z1 * 3); c.stroke();
      }
    }
    c.restore();
  }

  function _rrAnime(c, x, y, w, h, r, fill, stroke) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.15; c.stroke(); }
  }

  function gambarKarakterAnime(c, x, y, gender, t, o) {
    o = o || {};
    var sk = (o.skala || 1) * (o.diRumah ? 0.80 : 0.64);
    var isBoy = gender === 'cowok';
    var walk = !!o.jalan;
    var dir = o.arah === -1 ? -1 : 1;
    var tp = o.tampilan || {};
    var ED = g.KK_KARAKTER_ED;
    var KO = (g.KK_NYATA && g.KK_NYATA.karakterOpsi) || {};
    var tb = (!isBoy && ED) ? ED.cari(ED.TUBUH, tp.tubuh) : { bahu: 1, dada: 1, pinggang: 1, pinggul: 1, paha: 1, lengan: 1, pipi: 1 };
    /* Gym: otot yang dilatih membesar, perut mengecil (maks +18%/-8% saat fokus penuh) */
    if (tp.gymFokus) {
      var gfk = tp.gymFokus;
      tb = Object.assign({}, tb, {
        lengan: tb.lengan * (1 + 0.18 * (gfk.lengan || 0)),
        dada: tb.dada * (1 + 0.15 * (gfk.dada || 0)),
        bahu: tb.bahu * (1 + 0.12 * (gfk.bahu || 0)),
        paha: tb.paha * (1 + 0.1 * (gfk.paha || 0)),
        pinggul: tb.pinggul * (1 + 0.06 * (gfk.pinggul || 0)),
        pinggang: tb.pinggang * (1 - 0.08 * (gfk.perut || 0))
      });
    }
    /* P257 (Poin 1 & 3): Warna kulit selalu cerah natural (tidak ada wajah hitam/gelap) + prioritas penuh pada hasil edit tp.kulit/warnaRambut/warnaMata! */
    var klObj = _kulitCerahObj(tp, isBoy);
    var wrObj = { hex: isBoy ? '#241a16' : '#1b1824', hi: 'rgba(226,232,255,0.34)' };
    if (ED && tp.warnaRambut) {
      wrObj = ED.cari(ED.WARNA_RAMBUT, tp.warnaRambut);
    } else if (tp.rambutHex) {
      wrObj = { hex: tp.rambutHex, hi: tp.rambutKilau || 'rgba(226,232,255,0.34)' };
    } else if (tp.warnaRambut && KO.warnaRambut) {
      var rKo = KO.warnaRambut.filter(function (x) { return x.id === tp.warnaRambut; })[0];
      if (rKo) wrObj = { hex: rKo.hex, hi: rKo.kilau || 'rgba(226,232,255,0.34)' };
    }
    var usiaChar = _parseUsiaAman(o.usia != null ? o.usia : (tp.usia != null ? tp.usia : 24), 24);
    var faseUsia = _faseDariUsia(usiaChar);
    var isBayi = faseUsia === 'bayi';
    var isBalita = faseUsia === 'balita';
    var isAnakKecil = usiaChar < 13; /* bayi, balita, anak */
    var isRemaja = faseUsia === 'remaja';
    var bodyScaleY = isBayi ? 0.50 : isBalita ? 0.62 : faseUsia === 'anak' ? 0.78 : isRemaja ? 0.92 : 1.0;
    var bodyScaleX = isBayi ? 0.80 : isBalita ? 0.84 : faseUsia === 'anak' ? 0.90 : isRemaja ? 0.95 : 1.0;
    var headY = _headYUntukUsia(usiaChar);
    var headScale = isBayi ? 1.02 : isBalita ? 1.06 : faseUsia === 'anak' ? 1.03 : 1.0;
    if (isAnakKecil) {
      tb = { bahu: 0.88, dada: 0.76, pinggang: 1.04, pinggul: 0.82, paha: 0.90, lengan: 0.90, pipi: isBayi ? 1.08 : isBalita ? 1.05 : 1.02 };
    } else if (isRemaja && !isBoy) {
      tb = Object.assign({}, tb, { bahu: tb.bahu * 0.95, dada: Math.min(1.0, tb.dada * 0.90), pinggul: Math.min(1.02, tb.pinggul * 0.94) });
    }
    /* P251 (Poin 4): Rambut mulai beruban alami di usia 50+ dan memutih perak di usia 65+ */
    if (usiaChar >= 65) {
      wrObj = { hex: '#cbd5e1', hi: 'rgba(255,255,255,0.62)', uban: 2 };
    } else if (usiaChar >= 50) {
      wrObj = { hex: wrObj.hex, hi: 'rgba(226,232,240,0.58)', uban: 1 };
    }
    var wmObj = { top: '#23181a', mid: '#4c3230', bot: '#8c6258' };
    if (ED && tp.warnaMata) {
      wmObj = ED.cari(ED.WARNA_MATA, tp.warnaMata);
    } else if (tp.mataHex) {
      wmObj = { top: '#1c1416', mid: tp.mataHex, bot: tp.mataHex };
    }
    var gayaStr = (typeof tp.rambut === 'string') ? tp.rambut : '';
    var MAP_R_CEWEK = {
      sebahu_kuncir_ka: 0, kuncir: 31, poni: 1, sebahu_belah: 2, sebahu_side: 3, sebahu: 4, sebahu_layer: 4,
      sebahu_kuncir_ki: 5, sebahu_half: 6, sebahu_tipis: 8, wolfcut: 9, sebahu_curtain: 10, sebahu_blow: 11,
      sebahu_flip: 12, sebahu_shaggy: 13, sebahu_pita: 14, bob: 15, bob_asimetris: 16, pixie_manis: 17,
      bob_lengkung: 18, bob_keriting: 19, tomboy_layer: 20, bob_mini: 21, french_bob: 22, bob_samping: 23,
      short_fluffy: 24, blunt_bob: 25, aline_bob: 26, bixie_cut: 27, bob_wispy: 28, bob_klasik: 29,
      panjang: 30, twintail: 32, twintail_rendah: 33, kepang: 34, kepang_dua: 35, gelombang: 36,
      hime: 37, bun: 38, panjang_tirai: 39, panjang_korea: 40, panjang_ikal: 41, low_ponytail: 42,
      halfup_pita: 43, kepang_mahkota: 44, chignon: 45, sleek_tengah: 46, space_buns: 47,
      hijab: 48, hijab_pashmina: 48, hijab_segiempat: 49, hijab_syari: 50, hijab_bergo: 51, hijab_turban: 52,
      hijab_ceruty: 53, hijab_satin: 54, hijab_sporty: 55, hijab_melayu: 56, hijab_plisket: 57, hijab_cadar: 58, hijab_pita: 59,
      butterfly: 60, balayage: 61, hush_cut: 62, half_crown: 63
    };
    var MAP_R_COWOK = {
      rapi: 0, undercut: 1, crew: 2, buzz: 3, pompadour: 4, spiky: 5, sidepart: 6, koma: 7, peci: 8,
      quiff: 9, fauxhawk: 10, frenchcrop: 11, taperfade: 12, midfade: 13, highfade: 14, burstfade: 15,
      slickback: 16, combover: 17, ivyleague: 18, caesar: 19, texturedcrop: 20, flattop: 21, mohawk_rapi: 22,
      curtain_rapi: 23, twoblock: 24, twoblock_tex: 25, broflow: 26, waves360: 27, afro_pendek: 28, edgar: 29,
      dropfade: 30, razorpart: 31, messy_fringe: 32, spiky_fade: 33, pomp_fade: 34, quiff_fade: 35,
      side_sweep: 36, brush_up: 37, military_high: 38, skin_fade: 39, temple_fade: 40, low_fade: 41,
      shadow_fade: 42, classic_taper: 43, executive_slick: 44, preppy_part: 45, sporty_crop: 46,
      kopiah_putih: 47, blangkon_rapi: 48, kupluk_santai: 49,
      mullet_modern: 50, comma_tebal: 51, quiff_volume: 52, curtain_twoblock: 53, messy_wavy: 54,
      mid_wolf: 55, gentleman: 56, drop_crop: 57, slick_pomp: 58, topi_baseball: 59
    };
    var nRamC = (ED && ED.NAMA_RAMBUT) ? ED.NAMA_RAMBUT.length : 80;
    var nRamB = (ED && ED.NAMA_RAMBUT_COWOK) ? ED.NAMA_RAMBUT_COWOK.length : 76;
    var nMata = (ED && ED.NAMA_MATA) ? ED.NAMA_MATA.length : 40;
    var nAlis = (ED && ED.NAMA_ALIS) ? ED.NAMA_ALIS.length : 36;
    var nHid = (ED && ED.NAMA_HIDUNG) ? ED.NAMA_HIDUNG.length : 36;
    var nMul = (ED && ED.NAMA_MULUT) ? ED.NAMA_MULUT.length : 36;
    var idR = (!isBoy && tp.rambut != null)
      ? (!isNaN(parseInt(tp.rambut, 10)) ? ((parseInt(tp.rambut, 10) % nRamC + nRamC) % nRamC) : (MAP_R_CEWEK[gayaStr] != null ? MAP_R_CEWEK[gayaStr] : 30))
      : 0;
    var idBoyR = (isBoy && tp.rambut != null)
      ? (!isNaN(parseInt(tp.rambut, 10)) ? ((parseInt(tp.rambut, 10) % nRamB + nRamB) % nRamB) : (MAP_R_COWOK[gayaStr] != null ? MAP_R_COWOK[gayaStr] : 0))
      : 0;
    var isHijab = !isBoy && !isBayi && (/^hijab/.test(gayaStr) || (idR >= 48 && idR <= 59));
    var hijabSub = isHijab ? (idR >= 48 && idR <= 59 ? (idR - 48) : 0) : -1; /* 0..11 = 12 model hijab */
    var hijabObj = (ED && ED.WARNA_HIJAB && tp.warnaHijab) ? ED.cari(ED.WARNA_HIJAB, tp.warnaHijab) : null;
    var MAP_MATA_STR = { cerah: 0, lembut: 2, sipit: 3, bulat: 4, tajam: 5, sayu: 6, kacamata: 1 };
    var MAP_ALIS_STR = { lengkung: 0, lurus: 1, tebal: 2, tipis: 3, tegas: 4 };
    var MAP_MULUT_STR = { senyum: 0, lebar: 1, kalem: 3, smirk: 4, mungil: 6 };
    var MAP_AKS_DW = { kacamata_bulat: 'kacamata_bulat', kacamata_tipis: 'kacamata_tipis', kacamata_kotak: 'kacamata_kotak', kumis_tipis: 'kumis_rapi', jenggot_rapi: 'jenggot_tipis' };
    var idM = (tp.mata != null && !isNaN(parseInt(tp.mata, 10))) ? ((parseInt(tp.mata, 10) % nMata + nMata) % nMata) : (MAP_MATA_STR[tp.mata] != null ? MAP_MATA_STR[tp.mata] : (isBoy ? (idBoyR % 12) : 0));
    var idA = (tp.alis != null && !isNaN(parseInt(tp.alis, 10))) ? ((parseInt(tp.alis, 10) % nAlis + nAlis) % nAlis) : (MAP_ALIS_STR[tp.alis] != null ? MAP_ALIS_STR[tp.alis] : (isBoy ? ((idBoyR + 3) % 12) : 0));
    var idH = (tp.hidung != null && !isNaN(parseInt(tp.hidung, 10))) ? ((parseInt(tp.hidung, 10) % nHid + nHid) % nHid) : (isBoy ? ((idBoyR + 5) % 12) : 0);
    var idB = (tp.mulut != null && !isNaN(parseInt(tp.mulut, 10))) ? ((parseInt(tp.mulut, 10) % nMul + nMul) % nMul) : (MAP_MULUT_STR[tp.mulut] != null ? MAP_MULUT_STR[tp.mulut] : (isBoy ? ((idBoyR + 7) % 12) : 0));
    var bentukWajah = tp.bentukWajah || (['oval', 'lembut', 'bulat', 'tirus', 'tegas', 'hati'][(idR + idBoyR + idM) % 6]);
    var detailWajah = tp.detailWajah || (tp.aksesori && MAP_AKS_DW[tp.aksesori]) || (tp.mata === 'kacamata' ? 'kacamata_bulat' : 'polos');
    var growCm = Math.max(0, Number(tp.ekstraCm || o.ekstraCm || 0));
    var pxGrow = !isBoy ? Math.min(34, growCm * 1.35) : 0;
    var pxBoyGrow = isBoy ? Math.min(3.8, growCm * 0.55) : 0;
    var headOnly = !!o.headOnly;
    var topWear = (tp.atasan && tp.atasan !== 'undefined') ? tp.atasan : (o.driver ? 'driver' : 'kaos');
    var botWear = (tp.bawahan && tp.bawahan !== 'undefined') ? tp.bawahan : (o.driver ? 'jeans' : 'panjang');
    var topId = String(tp.atasanId || '');
    var botId = String(tp.bawahanId || '');
    var customTopCol = tp.warnaBaju || ((topWear !== 'none' || !o.diRumah) ? o.baju : null) || tp.baju || null;
    var customBotCol = tp.warnaCelana || ((botWear !== 'none' || !o.diRumah) ? o.celana : null) || tp.celana || null;
    var INK = '#3b2826';
    var step = walk ? Math.sin(t / 125) : 0;
    var bob = (walk && !headOnly) ? Math.abs(step) * 2.4 : 0;
    var breath = headOnly ? 0 : Math.sin(t / 740 + (isBoy ? 1.4 : 0) + x * 0.03) * 0.85;
    var tailSway = headOnly ? 0 : (Math.sin(t / 520 + x * 0.02) * 0.12 + (walk ? -dir * 0.16 : 0));
    var blink = !!o.merem || (!o.tanpaKedip && ((t + (isBoy ? 1700 : 0) + Math.round(x * 7)) % 4100) < 125);

    c.save();
    c.translate(x, y);
    if (o.rot) c.rotate(o.rot);
    c.scale(sk, sk);

    if (!headOnly) {
      /* Bayangan pijakan lantai */
      var shG = c.createRadialGradient(0, 1, 2, 0, 1, 22);
      shG.addColorStop(0, 'rgba(42,26,22,0.38)'); shG.addColorStop(1, 'rgba(42,26,22,0)');
      c.fillStyle = shG; c.beginPath(); c.ellipse(0, 1, 22, 4.8, 0, 0, Math.PI * 2); c.fill();
    }

    c.scale(dir, 1);
    c.translate(0, -bob);

    /* 1. Rambut belakang (P252: 100% proporsional mengikuti kepala & 64 model cewek / 60 model cowok berbeda nyata sesuai nama!) */
    if (isBoy && (gayaStr === 'gondrong' || gayaStr === 'shaggy' || gayaStr === 'ikal' || gayaStr === 'belah_tengah')) {
      gayaStr = 'undercut';
    }
    var CEWEK_SPEC = [
      /* 0-14: Sebahu */
      { len: -82, w: 15.2, back: 'taper', bangs: 'sideR', side: 'chin', ex: 'kuncirR' },
      { len: -81, w: 15.4, back: 'straight', bangs: 'blunt', side: 'chin' },
      { len: -80, w: 15.2, back: 'straight', bangs: 'center', side: 'chin' },
      { len: -80, w: 15.4, back: 'taper', bangs: 'sideR', side: 'chin' },
      { len: -79, w: 15.8, back: 'shaggy', bangs: 'wispy', side: 'chin' },
      { len: -82, w: 15.2, back: 'taper', bangs: 'sideL', side: 'chin', ex: 'kuncirL' },
      { len: -78, w: 15.4, back: 'straight', bangs: 'wispy', side: 'chin', ex: 'halfUp' },
      { len: -78, w: 16.4, back: 'wave', bangs: 'curtain', side: 'chin' },
      { len: -81, w: 15.0, back: 'straight', bangs: 'wispy', side: 'cheek' },
      { len: -76, w: 16.6, back: 'shaggy', bangs: 'curtain', side: 'shoulder', ex: 'wolf' },
      { len: -79, w: 15.8, back: 'inward', bangs: 'curtain', side: 'chin' },
      { len: -81, w: 15.8, back: 'inward', bangs: 'sideR', side: 'chin' },
      { len: -80, w: 16.2, back: 'flip', bangs: 'sideL', side: 'chin' },
      { len: -77, w: 16.0, back: 'shaggy', bangs: 'wispy', side: 'chin' },
      { len: -80, w: 15.4, back: 'straight', bangs: 'arched', side: 'chin', ex: 'ribbonSide' },
      /* 15-29: Bob & Pixie */
      { len: -93, w: 15.0, back: 'inward', bangs: 'sideR', side: 'cheek' },
      { len: -91, w: 15.2, back: 'asym', bangs: 'sideL', side: 'asym' },
      { len: -102, w: 14.0, back: 'pixie', bangs: 'short', side: 'short' },
      { len: -92, w: 15.2, back: 'inward', bangs: 'arched', side: 'cheek' },
      { len: -91, w: 16.4, back: 'curl', bangs: 'fluffy', side: 'cheek' },
      { len: -99, w: 14.6, back: 'pixie', bangs: 'shaggy', side: 'short' },
      { len: -95, w: 14.8, back: 'taper', bangs: 'wispy', side: 'cheek', ex: 'kuncirR' },
      { len: -93, w: 15.4, back: 'blunt', bangs: 'blunt', side: 'cheek' },
      { len: -92, w: 15.0, back: 'straight', bangs: 'sideR', side: 'cheek' },
      { len: -98, w: 16.0, back: 'curl', bangs: 'fluffy', side: 'short' },
      { len: -91, w: 15.2, back: 'blunt', bangs: 'center', side: 'chin' },
      { len: -89, w: 15.6, back: 'asym', bangs: 'sideR', side: 'chin' },
      { len: -97, w: 15.0, back: 'shaggy', bangs: 'short', side: 'cheek' },
      { len: -92, w: 15.0, back: 'inward', bangs: 'wispy', side: 'cheek' },
      { len: -90, w: 15.2, back: 'inward', bangs: 'sleek', side: 'cheek' },
      /* 30-47: Panjang, Kuncir, Kepang, Bun */
      { len: -52, w: 15.8, back: 'straight', bangs: 'center', side: 'shoulder' },
      { len: 0, w: 14.4, back: 'none', bangs: 'wispy', side: 'cheek', ex: 'ponytailHi' },
      { len: -98, w: 14.6, back: 'none', bangs: 'blunt', side: 'cheek', ex: 'twinHi' },
      { len: -90, w: 14.8, back: 'taper', bangs: 'center', side: 'chin', ex: 'twinLo' },
      { len: -76, w: 15.0, back: 'taper', bangs: 'sideR', side: 'chin', ex: 'braidSide' },
      { len: -88, w: 14.8, back: 'none', bangs: 'arched', side: 'cheek', ex: 'braidTwo' },
      { len: -50, w: 16.8, back: 'wave', bangs: 'curtain', side: 'shoulder' },
      { len: -52, w: 15.8, back: 'blunt', bangs: 'hime', side: 'hime' },
      { len: 0, w: 14.2, back: 'none', bangs: 'wispy', side: 'cheek', ex: 'bunTop' },
      { len: -54, w: 16.0, back: 'taper', bangs: 'curtain', side: 'shoulder' },
      { len: -56, w: 16.4, back: 'shaggy', bangs: 'wispy', side: 'shoulder' },
      { len: -52, w: 17.2, back: 'curl', bangs: 'fluffy', side: 'shoulder' },
      { len: 0, w: 14.4, back: 'none', bangs: 'sleek', side: 'cheek', ex: 'ponytailLo' },
      { len: -54, w: 16.0, back: 'wave', bangs: 'arched', side: 'chin', ex: 'halfRibbon' },
      { len: -58, w: 15.8, back: 'wave', bangs: 'center', side: 'chin', ex: 'braidCrown' },
      { len: 0, w: 14.4, back: 'none', bangs: 'sleek', side: 'cheek', ex: 'chignon' },
      { len: -48, w: 15.4, back: 'straight', bangs: 'sleek', side: 'shoulder' },
      { len: 0, w: 14.4, back: 'none', bangs: 'blunt', side: 'cheek', ex: 'spaceBuns' },
      /* 48-59: Hijab placeholder */
      null, null, null, null, null, null, null, null, null, null, null, null,
      /* 60-63: Modern Luxury Cuts */
      { len: -50, w: 17.0, back: 'shaggy', bangs: 'butterfly', side: 'shoulder', ex: 'wolf' },
      { len: -48, w: 16.8, back: 'wave', bangs: 'curtain', side: 'shoulder', ex: 'balayage' },
      { len: -64, w: 16.2, back: 'inward', bangs: 'wispy', side: 'chin' },
      { len: -54, w: 16.2, back: 'wave', bangs: 'sideR', side: 'shoulder', ex: 'braidCrown' },
      /* 64-79: 16 Model Rambut Cewek & Anak Terbaru P679 */
      { len: -95, w: 15.0, back: 'inward', bangs: 'wispy', side: 'cheek', ex: 'twinLo' },          /* 64 Pita Kembar Imut */
      { len: -102, w: 14.4, back: 'pixie', bangs: 'wispy', side: 'short', ex: 'appleTop' },        /* 65 Kuncir Apel Balita */
      { len: -94, w: 15.2, back: 'inward', bangs: 'arched', side: 'cheek' },                       /* 66 Bob Poni Bayi Halus */
      { len: -82, w: 15.2, back: 'taper', bangs: 'wispy', side: 'cheek', ex: 'braidTwo' },         /* 67 Kepang Pita Manis */
      { len: -50, w: 16.2, back: 'straight', bangs: 'hime', side: 'hime', ex: 'balayage' },        /* 68 K-Pop Hime Layer */
      { len: -62, w: 16.8, back: 'shaggy', bangs: 'wispy', side: 'shoulder', ex: 'wolf' },         /* 69 Soft Wolf Shag */
      { len: -46, w: 16.4, back: 'straight', bangs: 'curtain', side: 'shoulder' },                 /* 70 Long Silky Curtain */
      { len: 0, w: 14.4, back: 'none', bangs: 'sideR', side: 'cheek', ex: 'chignon' },             /* 71 French Twist Elegan */
      { len: -80, w: 15.2, back: 'none', bangs: 'curtain', side: 'cheek', ex: 'braidTwo' },        /* 72 Bubble Braid Trendy */
      { len: 0, w: 14.6, back: 'none', bangs: 'wispy', side: 'chin', ex: 'ponytailHi' },           /* 73 High Messy Ponytail */
      { len: -48, w: 17.2, back: 'wave', bangs: 'sideL', side: 'shoulder' },                       /* 74 Side Swept Glam Waves */
      { len: -58, w: 16.0, back: 'wave', bangs: 'curtain', side: 'chin', ex: 'halfUp' },           /* 75 Half-Up Claw Clip */
      { len: -92, w: 14.8, back: 'none', bangs: 'wispy', side: 'cheek', ex: 'spaceBuns' },         /* 76 Ribbon Low Twin-Buns */
      { len: -48, w: 16.2, back: 'taper', bangs: 'wispy', side: 'shoulder' },                      /* 77 Korean Airy Bangs Long */
      { len: -88, w: 16.8, back: 'curl', bangs: 'fluffy', side: 'cheek' },                         /* 78 Curly Bob Mengembang */
      { len: -50, w: 16.2, back: 'wave', bangs: 'arched', side: 'shoulder', ex: 'halfRibbon' }     /* 79 Velvet Ribbon Long */
    ];
    var spC = (!isBoy && !isHijab) ? (CEWEK_SPEC[idR] || CEWEK_SPEC[30]) : null;
    /* Mullet / Wolf cowok punya lapisan rambut belakang tengkuk proporsional */
    var isBoyMullet = isBoy && (idBoyR === 50 || idBoyR === 55 || idBoyR === 26 || idBoyR === 71);

    c.save();
    if (headOnly) {
      c.translate(0, 109);
      if (o.pakaiHelm) {
        c.beginPath(); c.rect(-36, -124, 72, 46); c.clip();
      }
    } else {
      c.translate(0, headY + breath * 0.65);
      if (headScale !== 1) c.scale(headScale, headScale);
      c.translate(0, 109);
    }
    if (isHijab) {
      var colHijab = (hijabObj && hijabObj.hex) || customTopCol || '#0f766e';
      var colHijabSh = (hijabObj && hijabObj.bayang) || 'rgba(0,0,0,0.22)';
      var syariLen = hijabSub === 2 || hijabSub === 10 ? -62 : hijabSub === 5 || hijabSub === 8 ? -72 : hijabSub === 4 || hijabSub === 7 ? -89 : -79;
      var syariW = hijabSub === 2 || hijabSub === 10 ? 19.5 : hijabSub === 4 || hijabSub === 7 ? 14.5 : 16.8;
      c.fillStyle = colHijab; c.strokeStyle = INK; c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(-15.5, -118); c.quadraticCurveTo(-syariW - 1.2, (-118 + syariLen) * 0.5, -syariW, syariLen);
      c.quadraticCurveTo(0, syariLen + 6, syariW, syariLen); c.quadraticCurveTo(syariW + 1.2, (-118 + syariLen) * 0.5, 15.5, -118);
      c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = colHijabSh; c.lineWidth = 0.95;
      c.beginPath(); c.moveTo(-10, -96); c.quadraticCurveTo(-11.5, syariLen - 7, -9, syariLen + 1);
      c.moveTo(10, -96); c.quadraticCurveTo(11.5, syariLen - 7, 9, syariLen + 1); c.stroke();
    } else if (isBoyMullet) {
      /* Rambut belakang tengkuk Mullet / Mid Taper Wolf / Bro Flow / Soft Mullet Korea (rapi & 100% maskulin di tengkuk) */
      var mLen = idBoyR === 50 ? -91 : idBoyR === 55 ? -93 : idBoyR === 71 ? -94 : -95;
      c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.0;
      c.beginPath();
      c.moveTo(-12.5, -110); c.quadraticCurveTo(-13.8, -101, -11.6, mLen);
      c.lineTo(-6.5, mLen + 2.2); c.lineTo(-2.0, mLen + 0.4); c.lineTo(2.0, mLen + 2.4); c.lineTo(6.8, mLen + 0.6);
      c.lineTo(11.6, mLen); c.quadraticCurveTo(13.8, -101, 12.5, -110);
      c.closePath(); c.fill(); c.stroke();
    } else if (!isBoy && spC) {
      var hrG = c.createLinearGradient(0, -124, 0, -45);
      hrG.addColorStop(0, wrObj.hex); hrG.addColorStop(0.58, wrObj.hex); hrG.addColorStop(1, geserHex(wrObj.hex, -22));
      c.fillStyle = hrG; c.strokeStyle = INK; c.lineWidth = 1.1;
      if (spC.back !== 'none' && spC.len < 0) {
        var lenB = Math.min(-24, spC.len + pxGrow);
        if (isBayi) lenB = Math.min(lenB, -94);
        else if (isBalita) lenB = Math.min(lenB, -76);
        var wB = spC.w;
        c.beginPath();
        if (spC.back === 'pixie') {
          c.moveTo(-14.2, -118); c.quadraticCurveTo(-14.6, -106, -11.5, lenB);
          c.quadraticCurveTo(0, lenB + 3, 11.5, lenB); c.quadraticCurveTo(14.6, -106, 14.2, -118);
        } else if (spC.back === 'inward') {
          /* Blow masuk C-curl proporsional */
          c.moveTo(-15.2, -118); c.bezierCurveTo(-wB - 1.5, (-118 + lenB) * 0.55, -wB - 1.0, lenB - 4, -wB + 2.8, lenB + 2);
          c.quadraticCurveTo(0, lenB + 4.5, wB - 2.8, lenB + 2);
          c.bezierCurveTo(wB + 1.0, lenB - 4, wB + 1.5, (-118 + lenB) * 0.55, 15.2, -118);
        } else if (spC.back === 'flip') {
          /* Ujung flip keluar manis */
          c.moveTo(-15.2, -118); c.bezierCurveTo(-wB + 0.8, (-118 + lenB) * 0.5, -wB - 0.5, lenB - 5, -wB - 3.2, lenB + 1);
          c.quadraticCurveTo(-wB * 0.5, lenB + 4, 0, lenB + 2.5);
          c.quadraticCurveTo(wB * 0.5, lenB + 4, wB + 3.2, lenB + 1);
          c.bezierCurveTo(wB + 0.5, lenB - 5, wB - 0.8, (-118 + lenB) * 0.5, 15.2, -118);
        } else if (spC.back === 'blunt') {
          /* Potongan rata horizontal tegas */
          c.moveTo(-15.2, -118); c.lineTo(-wB, lenB); c.lineTo(wB, lenB); c.lineTo(15.2, -118);
        } else if (spC.back === 'asym') {
          /* Asimetris jelas kanan lebih panjang dari kiri */
          c.moveTo(-15.2, -118); c.quadraticCurveTo(-wB, (-118 + lenB) * 0.5, -wB + 1.2, lenB - 7);
          c.lineTo(0, lenB - 1); c.lineTo(wB, lenB + 5); c.quadraticCurveTo(wB + 1, (-118 + lenB) * 0.5, 15.2, -118);
        } else if (spC.back === 'wave' || spC.back === 'curl') {
          /* Kontur bergelombang / ikal nyata di sisi kiri & kanan */
          var amp = spC.back === 'curl' ? 2.6 : 1.7;
          var segs = Math.max(3, Math.round((-118 - lenB) / -13));
          c.moveTo(-15.2, -118);
          for (var wi = 1; wi <= segs; wi++) {
            var wy = -118 + (lenB - (-118)) * (wi / segs);
            var wx = -wB - (wi % 2 ? amp : -amp * 0.55);
            c.quadraticCurveTo(wx - amp * 0.5, wy - (lenB + 118) / (segs * 2), wx, wy);
          }
          c.quadraticCurveTo(-wB * 0.45, lenB + 4.5, 0, lenB + 2.5);
          c.quadraticCurveTo(wB * 0.45, lenB + 4.5, wB, lenB);
          for (var wj = segs - 1; wj >= 0; wj--) {
            var wy2 = -118 + (lenB - (-118)) * (wj / segs);
            var wx2 = wB + (wj % 2 ? amp : -amp * 0.55);
            c.quadraticCurveTo(wx2 + amp * 0.5, wy2 + (lenB + 118) / (segs * 2), wj === 0 ? 15.2 : wx2, wy2);
          }
        } else if (spC.back === 'shaggy') {
          /* Layer berbulu / Wolfcut / Butterfly berujung lancip bertingkat */
          c.moveTo(-15.2, -118); c.lineTo(-wB - 1.5, (lenB - 118) * 0.52);
          c.lineTo(-wB + 1.4, (lenB - 118) * 0.58); c.lineTo(-wB - 0.8, lenB - 3);
          c.lineTo(-wB * 0.55, lenB + 4.5); c.lineTo(-wB * 0.2, lenB - 1);
          c.lineTo(0, lenB + 5.5); c.lineTo(wB * 0.2, lenB - 1);
          c.lineTo(wB * 0.55, lenB + 4.5); c.lineTo(wB + 0.8, lenB - 3);
          c.lineTo(wB - 1.4, (lenB - 118) * 0.58); c.lineTo(wB + 1.5, (lenB - 118) * 0.52);
          c.lineTo(15.2, -118);
        } else {
          /* Straight / Taper elegan proporsional */
          var botW = spC.back === 'taper' ? (wB - 2.4) : wB;
          c.moveTo(-15.2, -118); c.quadraticCurveTo(-wB - 0.8, (-118 + lenB) * 0.5, -botW, lenB);
          c.quadraticCurveTo(0, lenB + (spC.back === 'taper' ? 5.5 : 2.5), botW, lenB);
          c.quadraticCurveTo(wB + 0.8, (-118 + lenB) * 0.5, 15.2, -118);
        }
        c.closePath(); c.fill(); c.stroke();
        _teksturRambut(c, wrObj, 'belakang', { atas: -118, lebar: wB, bawah: lenB, gelombang: spC.back === 'curl' ? 3 : spC.back === 'wave' ? 1.8 : 0.4 });
        c.strokeStyle = wrObj.hi; c.lineWidth = 0.9; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-10, -106); c.quadraticCurveTo(-11, (-104 + lenB) * 0.5, -9, lenB - 4);
        c.moveTo(0, -108); c.lineTo(0, lenB - 3);
        c.moveTo(10, -106); c.quadraticCurveTo(11, (-104 + lenB) * 0.5, 9, lenB - 4);
        c.stroke();
        if (spC.ex === 'balayage') {
          var balG = c.createLinearGradient(0, lenB - 20, 0, lenB + 5);
          balG.addColorStop(0, 'rgba(218,170,92,0)'); balG.addColorStop(1, 'rgba(218,170,92,0.52)');
          c.fillStyle = balG; c.fillRect(-wB - 2, lenB - 20, (wB + 2) * 2, 26);
        }
      }
      /* Twin-tails (32,33), Kepang Dua (35), Space Buns (47) */
      if (spC.ex === 'twinHi' || spC.ex === 'twinLo' || spC.ex === 'braidTwo' || spC.ex === 'spaceBuns') {
        var ty = (spC.ex === 'twinHi' || spC.ex === 'spaceBuns') ? -118 : -101;
        var twinLen = (spC.ex === 'twinHi' ? 38 : 30) + Math.min(18, pxGrow * 0.6);
        [-1, 1].forEach(function (sd) {
          c.save(); c.translate(sd * 13.8, ty); c.rotate(sd * tailSway * 0.65);
          c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.05;
          if (spC.ex === 'spaceBuns') {
            c.beginPath(); c.arc(0, -4.5, 5.6, 0, Math.PI * 2); c.fill(); c.stroke();
            c.strokeStyle = wrObj.hi; c.lineWidth = 0.85; c.beginPath(); c.arc(-sd * 1, -5.5, 3, Math.PI * 1.1, Math.PI * 1.7); c.stroke();
          } else if (spC.ex === 'braidTwo') {
            for (var bi = 0; bi < 5; bi++) {
              c.beginPath(); c.ellipse(sd * (2.5 + bi * 0.7), 4 + bi * 6.2, 3.6 - bi * 0.25, 4.2, sd * 0.15, 0, Math.PI * 2); c.fill(); c.stroke();
            }
            c.fillStyle = '#fb7185'; c.beginPath(); c.arc(sd * 5.2, 35, 1.9, 0, Math.PI * 2); c.fill();
          } else {
            c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sd * 10, 12, sd * 6.5, twinLen); c.quadraticCurveTo(sd * 2, twinLen + 3.5, 0, twinLen - 5); c.closePath(); c.fill(); c.stroke();
            c.fillStyle = '#fb7185'; c.beginPath(); c.arc(0, 0, 2.2, 0, Math.PI * 2); c.fill();
          }
          c.restore();
        });
      }
    }
    c.restore();

    if (!headOnly && isBayi) {
      /* P679: Avatar Tubuh BAYI (0-1 thn) — proporsi bayi mungil asli (romper/onesie pastel, bib lucu, kaki & lengan mungil, bebas tubuh dewasa!) */
      var colRomper = customTopCol || (isBoy ? '#93c5fd' : '#fbcfe8');
      var colRomperSh = isBoy ? '#60a5fa' : '#f472b6';
      var bSw = Math.sin(t / 460 + x * 0.05) * 0.14;
      /* Kaki mungil bayi & kaus kaki/booties */
      [-7.2, 7.2].forEach(function (lxB, liB) {
        var swB = walk ? (liB === 0 ? -step * 3.5 : step * 3.5) : 0;
        _rrAnime(c, lxB - 4.4 + swB * 0.3, -21, 8.8, 16, 4.2, colRomper, INK);
        _rrAnime(c, lxB - 4.8 + swB * 0.5, -7.5, 9.6, 7.5, 3.6, '#ffffff', INK);
        c.fillStyle = colRomperSh; c.beginPath(); c.arc(lxB + swB * 0.5, -3.5, 1.9, 0, Math.PI * 2); c.fill();
      });
      /* Lengan mungil bayi */
      [-12.8, 12.8].forEach(function (axB, aiB) {
        c.save();
        c.translate(axB, -40 + breath * 0.4);
        c.rotate((aiB === 0 ? 0.32 : -0.32) + (aiB === 0 ? bSw : -bSw));
        _rrAnime(c, -4.0, -1, 8.0, 14.5, 4.0, colRomper, INK);
        c.fillStyle = klObj.mid; c.strokeStyle = INK; c.lineWidth = 1.0;
        c.beginPath(); c.arc(0, 14.2, 3.4, 0, Math.PI * 2); c.fill(); c.stroke();
        c.restore();
      });
      /* Badan chubby romper/onesie bayi */
      c.save(); c.translate(0, breath * 0.45);
      c.fillStyle = colRomper; c.strokeStyle = INK; c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(-8.5, -45); c.quadraticCurveTo(0, -47, 8.5, -45);
      c.bezierCurveTo(15.5, -40, 16.5, -24, 12.2, -17.5);
      c.quadraticCurveTo(0, -14.5, -12.2, -17.5);
      c.bezierCurveTo(-16.5, -24, -15.5, -40, -8.5, -45);
      c.closePath(); c.fill(); c.stroke();
      /* Bib / celemek bayi putih lucu di dada + ikon bintang/hati */
      c.fillStyle = '#ffffff'; c.strokeStyle = colRomperSh; c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(-7.2, -44.2); c.quadraticCurveTo(0, -42.5, 7.2, -44.2);
      c.quadraticCurveTo(8.5, -35.5, 0, -33.2);
      c.quadraticCurveTo(-8.5, -35.5, -7.2, -44.2);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = colRomperSh;
      c.beginPath(); c.arc(0, -38.5, 2.2, 0, Math.PI * 2); c.fill();
      /* Kancing romper mungil */
      c.fillStyle = '#ffffff';
      [-26, -21.5].forEach(function (kyB) { c.beginPath(); c.arc(0, kyB, 1.3, 0, Math.PI * 2); c.fill(); });
      c.restore();
    } else if (!headOnly) {
    c.save();
    if (bodyScaleX !== 1 || bodyScaleY !== 1) c.scale(bodyScaleX, bodyScaleY);
    /* 2. Kaki artikulasi & bawahan (skala paha mengikuti bentuk tubuh & tahap usia) */
    var lA = step * 9, lB = -step * 9;
    function drawLeg(ox, swing, dark) {
      c.save(); c.translate(ox, -51);
      c.strokeStyle = INK; c.lineWidth = 1.1;
      var skinL = dark ? klObj.bayang : klObj.mid;
      c.fillStyle = skinL;
      c.beginPath();
      if (isBoy) {
        var sw = swing * 0.68;
        c.moveTo(-5.2, -2); c.bezierCurveTo(-5.8, 10, -3.8 + sw * 0.35, 24, -3.7 + sw * 0.65, 33); c.bezierCurveTo(-4.0 + sw * 0.8, 38, -3.2 + sw, 42, -3.1 + sw, 45);
        c.lineTo(3.1 + sw, 45); c.bezierCurveTo(3.2 + sw, 42, 4.0 + sw * 0.8, 38, 3.7 + sw * 0.65, 33); c.bezierCurveTo(3.8 + sw * 0.35, 24, 5.8, 10, 5.2, -2);
      } else {
        var sw = swing * 0.68, pf = tb.paha;
        c.moveTo(-5.4 * pf, -2);
        c.bezierCurveTo(-6.2 * pf, 10, -4.4 * pf + sw * 0.35, 22, -3.8 * pf + sw * 0.65, 32);
        c.quadraticCurveTo(-3.2 * pf + sw * 0.85, 39, -2.5 + sw, 45);
        c.lineTo(2.5 + sw, 45);
        c.quadraticCurveTo(3.4 * pf + sw * 0.85, 39, 4.0 * pf + sw * 0.65, 32);
        c.bezierCurveTo(4.6 * pf + sw * 0.35, 22, 6.0 * pf, 10, 5.2 * pf, -2);
      }
      c.closePath(); c.fill(); c.stroke();

      if (botWear === 'pendek' || botWear === 'rok') {
        c.fillStyle = customBotCol || (isBoy ? (dark ? '#334155' : '#475569') : (botWear === 'rok' ? (dark ? '#9d174d' : '#be185d') : (dark ? '#3b5978' : '#4f7396')));
        var widRok = botWear === 'rok' ? 2.4 : 0;
        var lenRok = botWear === 'rok' ? 18.5 : 14.5;
        c.beginPath();
        c.moveTo(-5.5 * tb.paha, -4); c.lineTo(5.5 * tb.paha, -4);
        c.lineTo((5.0 + widRok) * tb.paha + swing * 0.22, lenRok); c.quadraticCurveTo(swing * 0.22, lenRok + 2, (-5.0 - widRok) * tb.paha + swing * 0.22, lenRok);
        c.closePath(); c.fill();
        if (botWear === 'rok') {
          c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(-2 * tb.paha, -2); c.lineTo(-2.5 * tb.paha + swing * 0.2, lenRok); c.moveTo(2 * tb.paha, -2); c.lineTo(2.5 * tb.paha + swing * 0.2, lenRok); c.stroke();
        }
        c.strokeStyle = INK; c.lineWidth = 1.05;
        c.beginPath(); c.moveTo(5.5 * tb.paha, -2); c.lineTo((5.0 + widRok) * tb.paha + swing * 0.22, lenRok); c.quadraticCurveTo(swing * 0.22, lenRok + 2, (-5.0 - widRok) * tb.paha + swing * 0.22, lenRok); c.lineTo(-5.5 * tb.paha, -2); c.stroke();
      } else if (botWear !== 'none') {
        var pCol = customBotCol || (botWear === 'jeans' ? (dark ? '#25446b' : '#315b8e') : botWear === 'cargo' ? (dark ? '#4b5320' : '#5f6a2e') : botWear === 'chino' ? (dark ? '#9a7b4f' : '#b89463') : botWear === 'jogger' ? (dark ? '#334155' : '#475569') : botWear === 'kulot' ? (dark ? '#574238' : '#785a4a') : botWear === 'training' ? (dark ? '#0f172a' : '#1e293b') : (dark ? '#2b303a' : '#3c4352'));
        var widBot = botWear === 'kulot' ? 2.2 : botWear === 'jogger' ? -0.6 : 0;
        c.fillStyle = pCol;
        c.beginPath();
        c.moveTo(-5.5 * tb.paha, -4); c.lineTo(5.5 * tb.paha, -4);
        c.bezierCurveTo(5.6 * tb.paha, 12, (4.4 + widBot * 0.5) * tb.paha + swing * 0.4, 28, 3.3 + widBot + swing * 0.68, 44);
        c.lineTo(-3.3 - widBot + swing * 0.68, 44);
        c.bezierCurveTo((-4.4 - widBot * 0.5) * tb.paha + swing * 0.4, 28, -5.6 * tb.paha, 12, -5.5 * tb.paha, -4);
        c.closePath(); c.fill();
        if (botWear === 'training') {
          c.strokeStyle = 'rgba(255,255,255,0.72)'; c.lineWidth = 1.05;
          c.beginPath(); c.moveTo((dark ? -4.2 : 4.2) * tb.paha, -2); c.lineTo((dark ? -2.8 : 2.8) + swing * 0.68, 43); c.stroke();
        } else if (botWear === 'cargo') {
          c.fillStyle = 'rgba(0,0,0,0.18)'; c.strokeStyle = INK; c.lineWidth = 0.85;
          _rrAnime(c, (dark ? -5.0 : 1.0) * tb.paha + swing * 0.25, 11, 3.8, 7.5, 1, 'rgba(0,0,0,0.18)', INK);
        } else if (botWear === 'jogger') {
          c.fillStyle = 'rgba(15,23,42,0.45)';
          c.fillRect(-3.0 + swing * 0.68, 40.5, 6.0, 3.5);
        } else if (botWear === 'jeans') {
          c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(0, -1); c.lineTo(swing * 0.68, 42); c.stroke();
        } else if (botWear === 'kulot') {
          c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 0.75;
          c.beginPath(); c.moveTo(-1.5, 2); c.lineTo(-2.2 + swing * 0.68, 43); c.moveTo(1.5, 2); c.lineTo(2.2 + swing * 0.68, 43); c.stroke();
        }
        c.strokeStyle = INK; c.lineWidth = 1.05;
        c.beginPath();
        c.moveTo(5.5 * tb.paha, -2); c.bezierCurveTo(5.6 * tb.paha, 12, (4.4 + widBot * 0.5) * tb.paha + swing * 0.4, 28, 3.3 + widBot + swing * 0.68, 44);
        c.lineTo(-3.3 - widBot + swing * 0.68, 44);
        c.bezierCurveTo((-4.4 - widBot * 0.5) * tb.paha + swing * 0.4, 28, -5.6 * tb.paha, 12, -5.5 * tb.paha, -2);
        c.stroke();
      }

      if (botWear === 'none') {
        _rrAnime(c, -3.8 + swing * 0.68, 43.5, 9.6, 5.4, 2.7, skinL, INK);
      } else {
        _rrAnime(c, -4.8 + swing * 0.68, 43.5, 11.6, 6.4, 3, '#f8fafc', INK);
        c.fillStyle = botWear === 'jeans' ? '#3b82f6' : '#64748b';
        c.fillRect(-3.8 + swing * 0.68, 47.6, 9.6, 1.7);
      }
      c.restore();
    }
    drawLeg(isBoy ? -5.6 : -5.1 * tb.paha, lB, true);
    drawLeg(isBoy ? 5.6 : 5.1 * tb.paha, lA, false);

    /* 3. Lengan belakang */
    var armCol = topWear === 'none' ? klObj.mid
      : topWear === 'rompi' ? '#f1f5f9'
      : topWear === 'driver' ? (customTopCol || '#00aa13')
      : customTopCol ? customTopCol
      : topWear === 'kaos' ? (isBoy ? '#3b82f6' : '#fbcfe8')
      : topWear === 'kemeja' ? '#f8fafc'
      : (isBoy ? '#1e293b' : '#334155');
    var shortSlv = (topWear === 'none' || topWear === 'kaos' || topWear === 'polo' || topWear === 'crop' || topWear === 'jersey');
    function drawArm(tx, rot) {
      c.save(); c.translate(tx, -86 + breath * 0.5); c.rotate(rot);
      var aw = 3.0 * tb.lengan;
      _rrAnime(c, -aw, 0, aw * 2, 29, aw, klObj.mid, INK);
      if (topWear !== 'none') {
        var sw = ((!isBoy && topWear === 'kaos') ? 8.2 : 6.8) * tb.lengan;
        var slvLen = shortSlv ? ((!isBoy && topWear === 'kaos') ? 15 : 12.5) : 26;
        _rrAnime(c, -sw / 2, -1, sw, slvLen, 3.3, armCol, INK);
        if (topWear === 'polo' || topWear === 'jersey') {
          c.fillStyle = 'rgba(255,255,255,0.65)';
          c.fillRect(-sw / 2 + 0.5, slvLen - 3, sw - 1, 2);
        } else if (topWear === 'driver') {
          c.fillStyle = '#fde047';
          c.fillRect(-sw / 2 + 0.5, 11, sw - 1, 2.2);
        } else if (topWear === 'hoodie' || topWear === 'sweater' || topWear === 'jaket') {
          c.fillStyle = 'rgba(0,0,0,0.22)';
          c.fillRect(-sw / 2 + 0.5, slvLen - 3.5, sw - 1, 2.5);
        }
      }
      c.fillStyle = klObj.mid; c.beginPath(); c.arc(0, 30.2, 2.9, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    }
    drawArm(isBoy ? -14.2 : -11.4 * tb.bahu, -step * 0.28 + 0.10);

    /* 4. Badan dasar (warna kulit asli mengikuti klObj!) + Pakaian modular */
    c.save(); c.translate(0, breath * 0.55);
    if (isBoy) {
      c.fillStyle = klObj.mid; c.strokeStyle = INK; c.lineWidth = 1.15;
      c.beginPath();
      c.moveTo(-4.2, -92.5); c.lineTo(4.2, -92.5);
      c.quadraticCurveTo(13.5, -90.5, 14.8, -83.5);
      c.bezierCurveTo(15.2, -76, 11.8, -66, 12.0, -60); c.bezierCurveTo(12.2, -57, 12.4, -54, 12.2, -52); c.lineTo(-12.2, -52);
      c.bezierCurveTo(-12.4, -54, -12.2, -57, -12.0, -60); c.bezierCurveTo(-11.8, -66, -15.2, -76, -14.8, -83.5);
      c.quadraticCurveTo(-13.5, -90.5, -4.2, -92.5);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#334155'; c.strokeStyle = INK; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(-12.2, -56); c.lineTo(12.2, -56); c.lineTo(11.6, -45); c.lineTo(2, -45); c.lineTo(0, -48); c.lineTo(-2, -45); c.lineTo(-11.6, -45); c.closePath(); c.fill(); c.stroke();
    } else {
      var bh = tb.bahu, dd = tb.dada, pg = tb.pinggang, pl = tb.pinggul;
      c.fillStyle = klObj.mid; c.strokeStyle = INK; c.lineWidth = 1.15;
      c.beginPath();
      c.moveTo(-3.4, -92.5); c.lineTo(3.4, -92.5);
      c.quadraticCurveTo(10.2 * bh, -90.8, 11.4 * bh, -84.2);
      c.bezierCurveTo(13.4 * dd, -78.5, 12.6 * dd, -73, 8.2 * pg, -65.5);
      c.bezierCurveTo(11.2 * pl, -60, 14.0 * pl, -55, 13.4 * pl, -48.5);
      c.quadraticCurveTo(7.8 * pl, -43.5, 0, -43.0);
      c.quadraticCurveTo(-7.8 * pl, -43.5, -13.4 * pl, -48.5);
      c.bezierCurveTo(-14.0 * pl, -55, -11.2 * pl, -60, -8.2 * pg, -65.5);
      c.bezierCurveTo(-12.6 * dd, -73, -13.4 * dd, -78.5, -11.4 * bh, -84.2);
      c.quadraticCurveTo(-10.2 * bh, -90.8, -3.4, -92.5);
      c.closePath(); c.fill(); c.stroke();

      c.fillStyle = 'rgba(130,80,60,0.38)';
      c.beginPath(); c.ellipse(0, -61.5, 0.85, 1.25, 0, 0, Math.PI * 2); c.fill();

      /* Sport-Bra Super Slimfit — HANYA untuk remaja/dewasa (usia 13+), anak kecil/balita berbadan polos anak */
      if (!isAnakKecil) {
      c.fillStyle = '#334155'; c.strokeStyle = INK; c.lineWidth = 1.0;
      c.beginPath();
      c.moveTo(-7.4 * bh, -90.0); c.lineTo(-5.2 * bh, -90.0); c.lineTo(-5.0 * dd, -81.0);
      c.quadraticCurveTo(0, -78.5, 5.0 * dd, -81.0);
      c.lineTo(5.2 * bh, -90.0); c.lineTo(7.4 * bh, -90.0);
      c.lineTo(12.6 * dd, -76.5);
      c.quadraticCurveTo(12.0 * dd, -70.5, 10.6 * dd, -68.8);
      c.quadraticCurveTo(0, -67.8, -10.6 * dd, -68.8);
      c.quadraticCurveTo(-12.0 * dd, -70.5, -12.6 * dd, -76.5);
      c.closePath(); c.fill(); c.stroke();
      /* Highlight slimfit pada sport-bra */
      c.fillStyle = 'rgba(255,255,255,0.16)';
      c.beginPath(); c.ellipse(-5.6 * dd, -75.5, 3.8 * dd, 2.0, -0.15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(5.6 * dd, -75.5, 3.8 * dd, 2.0, 0.15, 0, Math.PI * 2); c.fill();
      }

      if (botWear === 'none') {
        c.fillStyle = '#334155'; c.strokeStyle = INK; c.lineWidth = 1.0;
        c.beginPath();
        c.moveTo(-12.4 * pl, -55.5); c.quadraticCurveTo(0, -53.2, 12.4 * pl, -55.5);
        c.quadraticCurveTo(13.4 * pl, -51.5, 11.0 * pl, -48.2); c.quadraticCurveTo(5.5 * pl, -44.2, 0, -43.2);
        c.quadraticCurveTo(-5.5 * pl, -44.2, -11.0 * pl, -48.2); c.quadraticCurveTo(-13.4 * pl, -51.5, -12.4 * pl, -55.5);
        c.closePath(); c.fill(); c.stroke();
      }
    }

    if (botWear !== 'none') {
      var wCol = customBotCol || (botWear === 'jeans' ? '#315b8e' : botWear === 'pendek' ? (isBoy ? '#475569' : '#4f7396') : botWear === 'cargo' ? '#5f6a2e' : botWear === 'chino' ? '#b89463' : botWear === 'rok' ? '#be185d' : botWear === 'kulot' ? '#785a4a' : botWear === 'training' ? '#1e293b' : '#3c4352');
      var legEdge = isBoy ? 11.1 : (botWear === 'rok' || botWear === 'kulot' ? 14.5 : 10.6);
      c.fillStyle = wCol; c.strokeStyle = INK; c.lineWidth = 1.1;
      c.beginPath();
      if (isBoy) {
        c.moveTo(-12.6, -56.5); c.lineTo(12.6, -56.5); c.lineTo(legEdge, -42.0); c.lineTo(-legEdge, -42.0);
        c.closePath(); c.fill();
        c.beginPath(); c.moveTo(-legEdge, -42.0); c.lineTo(-12.6, -56.5); c.lineTo(12.6, -56.5); c.lineTo(legEdge, -42.0); c.stroke();
      } else {
        c.moveTo(-10.2, -58.5); c.quadraticCurveTo(0, -57.8, 10.2, -58.5);
        c.bezierCurveTo(14.6, -54.8, 14.4, -48.5, legEdge, -41.5); c.lineTo(-legEdge, -41.5);
        c.bezierCurveTo(-14.4, -48.5, -14.6, -54.8, -10.2, -58.5);
        c.closePath(); c.fill();
        c.beginPath(); c.moveTo(-legEdge, -41.5); c.bezierCurveTo(-14.4, -48.5, -14.6, -54.8, -10.2, -58.5);
        c.quadraticCurveTo(0, -57.8, 10.2, -58.5); c.bezierCurveTo(14.6, -54.8, 14.4, -48.5, legEdge, -41.5); c.stroke();
      }
    }

    function drawSoftBustShade(shCol, hiCol) {
      if (isAnakKecil) return;
      c.save();
      c.fillStyle = shCol;
      c.beginPath();
      c.moveTo(-13.2, -72.2); c.quadraticCurveTo(-6.4, -66.5, 0, -70.8); c.quadraticCurveTo(6.4, -66.5, 13.2, -72.2);
      c.quadraticCurveTo(7.2, -62.5, 0, -67.2); c.quadraticCurveTo(-7.2, -62.5, -13.2, -72.2);
      c.closePath(); c.fill();
      c.fillStyle = hiCol;
      c.beginPath(); c.ellipse(-6.0, -76.5, 5.0, 2.8, -0.15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(6.0, -76.5, 5.0, 2.8, 0.15, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    if (topWear === 'kaos' || topWear === 'polo' || topWear === 'crop' || topWear === 'hoodie' || topWear === 'sweater' || topWear === 'dress' || topWear === 'tunik' || topWear === 'jersey') {
      var colKaos = customTopCol || (isBoy ? '#3b82f6' : '#fbcfe8');
      c.fillStyle = colKaos; c.strokeStyle = INK; c.lineWidth = 1.15;
      var yBawahTop = topWear === 'crop' ? -63 : topWear === 'dress' ? -22 : topWear === 'tunik' ? -28 : (isBoy ? -53 : -37.5);
      c.beginPath();
      if (isBoy) {
        c.moveTo(-4.8, -92); c.lineTo(4.8, -92); c.quadraticCurveTo(14.0, -90.5, 15.2, -83.5);
        c.bezierCurveTo(15.6, -76, 12.2, -66, 12.4, -60); c.bezierCurveTo(12.6, -57, 13.6, -55, 13.4, yBawahTop); c.quadraticCurveTo(0, yBawahTop + 1.2, -13.4, yBawahTop); c.bezierCurveTo(-13.6, -55, -12.6, -57, -12.4, -60); c.bezierCurveTo(-12.2, -66, -15.6, -76, -15.2, -83.5); c.quadraticCurveTo(-14.0, -90.5, -4.8, -92);
      } else {
        var widBawah = topWear === 'dress' ? 21.5 : topWear === 'tunik' ? 19.6 : 17.0;
        c.moveTo(-4.5, -92); c.lineTo(4.5, -92); c.quadraticCurveTo(12.2, -90.5, 14.2, -83.0);
        c.bezierCurveTo(16.2, -79, 14.2, -70, 12.2, -64); c.bezierCurveTo(11.8, -58, widBawah - 1.5, -48, widBawah, yBawahTop); c.quadraticCurveTo(8, yBawahTop + 2.3, 0, yBawahTop + 1.0);
        c.quadraticCurveTo(-8, yBawahTop + 2.3, -widBawah, yBawahTop); c.bezierCurveTo(-widBawah + 1.5, -48, -11.8, -58, -12.2, -64); c.bezierCurveTo(-14.2, -70, -16.2, -79, -14.2, -83.0); c.quadraticCurveTo(-12.2, -90.5, -4.5, -92);
      }
      c.closePath(); c.fill(); c.stroke();
      if (topWear === 'hoodie') {
        /* Tudung hoodie di leher + tali + saku kanguru + rib bawah */
        c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(0, -89, 8.5, 3.6, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.72)'; c.lineWidth = 1.15;
        c.beginPath(); c.moveTo(-3.2, -88); c.lineTo(-3.2, -74); c.moveTo(3.2, -88); c.lineTo(3.2, -74); c.stroke();
        _rrAnime(c, -8.5, -66, 17, 9, 2.5, 'rgba(0,0,0,.18)', 'rgba(0,0,0,.28)');
        c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(-13, yBawahTop - 3, 26, 3);
      } else if (topWear === 'polo') {
        /* Kerah polo lipat + plaket kancing + logo dada */
        c.fillStyle = 'rgba(255,255,255,0.88)'; c.strokeStyle = INK; c.lineWidth = 0.85;
        c.beginPath(); c.moveTo(0, -87); c.lineTo(-5.6, -91.5); c.lineTo(-4.4, -84.5); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(0, -87); c.lineTo(5.6, -91.5); c.lineTo(4.4, -84.5); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.65)'; c.fillRect(-1.1, -86, 2.2, 10);
        c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(5.5, -79, 1.5, 0, Math.PI * 2); c.fill();
      } else if (topWear === 'sweater') {
        /* Rajut V-rib leher, tekstur rajut diagonal, & rib pinggang */
        c.strokeStyle = 'rgba(255,255,255,0.32)'; c.lineWidth = 1.0;
        c.beginPath(); c.moveTo(-10, -78); c.lineTo(10, -78); c.moveTo(-11, -70); c.lineTo(11, -70); c.moveTo(-11, -62); c.lineTo(11, -62); c.stroke();
        c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(-13, yBawahTop - 3, 26, 3);
      } else if (topWear === 'jersey') {
        /* Strip bahu olahraga, garis dada & badge nomor */
        c.fillStyle = 'rgba(255,255,255,0.82)';
        c.fillRect(-13.5, -75, 27, 3.6);
        c.fillStyle = 'rgba(15,23,42,0.55)';
        c.fillRect(-13.5, -71.4, 27, 1.6);
        c.fillStyle = '#fde047'; c.beginPath(); c.arc(6.5, -81, 2.2, 0, Math.PI * 2); c.fill();
      } else if (topWear === 'dress') {
        /* Sabuk pinggang & lipit bawah rok dress */
        c.fillStyle = 'rgba(15,23,42,0.42)'; c.fillRect(-12, -57, 24, 3.2);
        c.fillStyle = '#fde047'; c.fillRect(-2, -57.2, 4, 3.6);
        c.strokeStyle = 'rgba(255,255,255,0.30)'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-8, -53); c.lineTo(-14, yBawahTop); c.moveTo(0, -53); c.lineTo(0, yBawahTop); c.moveTo(8, -53); c.lineTo(14, yBawahTop); c.stroke();
      } else if (topWear === 'tunik') {
        /* Ikat pinggang tunik & plaket kancing panjang */
        c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(-1.2, -88, 2.4, 34);
        c.fillStyle = 'rgba(0,0,0,0.24)'; c.fillRect(-12, -58, 24, 2.8);
      } else if (topWear === 'crop') {
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-12, yBawahTop - 2.5, 24, 2.5);
      } else if (topWear === 'kaos') {
        /* Variasi grafis kaos distro sesuai atasanId */
        if (/erigo|hitam|bloods|maroon/.test(topId)) {
          _rrAnime(c, -6.5, -81, 13, 6.5, 1.5, 'rgba(255,255,255,0.82)', 'rgba(0,0,0,0.25)');
        } else if (/mustard|retro/.test(topId)) {
          c.fillStyle = 'rgba(255,255,255,0.72)'; c.fillRect(-13, -76, 26, 2.5); c.fillRect(-13, -72, 26, 2.0);
        } else {
          c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(3.2, -81, 5.2, 5.5);
        }
      }
      if (!isBoy) drawSoftBustShade('rgba(0,0,0,0.14)', 'rgba(255,255,255,0.28)');
      c.fillStyle = klObj.mid; c.beginPath(); c.arc(0, -91.5, 4.5, 0, Math.PI); c.fill(); c.stroke();
    } else if (topWear === 'kemeja' || topWear === 'flanel' || topWear === 'batik' || topWear === 'koko' || topWear === 'kebaya') {
      c.fillStyle = customTopCol || (topWear === 'batik' ? '#7c2d12' : topWear === 'flanel' ? '#991b1b' : topWear === 'koko' ? '#f8fafc' : topWear === 'kebaya' ? '#be185d' : '#f8fafc'); c.strokeStyle = INK; c.lineWidth = 1.15;
      c.beginPath();
      if (isBoy) {
        c.moveTo(-4.8, -92); c.lineTo(4.8, -92); c.quadraticCurveTo(14.2, -90.5, 15.5, -83.5);
        c.lineTo(13.2, -52); c.quadraticCurveTo(0, -51, -13.2, -52); c.lineTo(-15.5, -83.5); c.quadraticCurveTo(-14.2, -90.5, -4.8, -92);
      } else {
        var yKeb = topWear === 'kebaya' ? -41 : -55;
        c.moveTo(-4.0, -92); c.lineTo(4.0, -92); c.quadraticCurveTo(11.0, -90.5, 12.8, -83.5);
        c.bezierCurveTo(14.8, -76, 12.6, -69, 9.4, yKeb); c.quadraticCurveTo(0, yKeb + (topWear === 'kebaya' ? 4.5 : 1.5), -9.4, yKeb);
        c.bezierCurveTo(-12.6, -69, -14.8, -76, -12.8, -83.5); c.quadraticCurveTo(-11.0, -90.5, -4.0, -92);
      }
      c.closePath(); c.fill(); c.stroke();
      if (topWear === 'flanel') {
        c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.25;
        c.beginPath(); c.moveTo(-11, -78); c.lineTo(11, -78); c.moveTo(-10, -68); c.lineTo(10, -68); c.moveTo(-6, -89); c.lineTo(-6, -54); c.moveTo(6, -89); c.lineTo(6, -54); c.stroke();
        _rrAnime(c, -8.5, -81, 4.8, 5.2, 0.8, 'rgba(0,0,0,0.16)', INK);
        _rrAnime(c, 3.7, -81, 4.8, 5.2, 0.8, 'rgba(0,0,0,0.16)', INK);
      } else if (topWear === 'batik') {
        c.fillStyle = 'rgba(251,191,36,.52)';
        for (var bi = -8; bi <= 8; bi += 4) { c.beginPath(); c.arc(bi, -78, 1.5, 0, Math.PI * 2); c.arc(bi, -68, 1.5, 0, Math.PI * 2); c.arc(bi, -58, 1.3, 0, Math.PI * 2); c.fill(); }
      } else if (topWear === 'koko') {
        /* Kerah Shanghai + bordir emas tengah */
        c.fillStyle = 'rgba(217,170,70,0.65)'; c.fillRect(-3.0, -90, 6.0, 26);
        c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(-4.5, -93, 9.0, 3.0);
      } else if (topWear === 'kebaya') {
        /* Kutubaru & bros emas di dada */
        c.fillStyle = 'rgba(253,224,71,0.62)';
        c.beginPath(); c.moveTo(-3.4, -88); c.lineTo(3.4, -88); c.lineTo(2.2, -42); c.lineTo(-2.2, -42); c.closePath(); c.fill();
        c.fillStyle = '#fbbf24'; c.strokeStyle = '#92400e'; c.lineWidth = 0.8;
        c.beginPath(); c.arc(0, -78, 2.4, 0, Math.PI * 2); c.fill(); c.stroke();
      } else {
        c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(3.4, -80, 5.2, 5.5);
      }
      if (!isBoy) drawSoftBustShade('rgba(100,116,139,0.18)', 'rgba(255,255,255,0.38)');
      c.strokeStyle = 'rgba(15,23,42,.35)'; c.lineWidth = 1.0; c.beginPath(); c.moveTo(0, -87); c.lineTo(0, -55); c.stroke();
      if (topWear !== 'koko' && topWear !== 'kebaya') {
        c.fillStyle = 'rgba(255,255,255,.82)'; c.strokeStyle = INK; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(0, -86); c.lineTo(-5.5, -90.5); c.lineTo(-4.5, -83); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(0, -86); c.lineTo(5.5, -90.5); c.lineTo(4.5, -83); c.closePath(); c.fill(); c.stroke();
      }
    } else if (topWear === 'formal' || topWear === 'driver' || topWear === 'jaket' || topWear === 'cardigan' || topWear === 'rompi') {
      var colOuter = topWear === 'driver' ? (customTopCol || '#00aa13') : (customTopCol || (isBoy ? '#1e293b' : '#334155'));
      if (topWear === 'rompi') {
        /* Kaos/kemeja dalam putih saat memakai rompi tanpa lengan */
        c.fillStyle = '#f1f5f9'; c.strokeStyle = INK; c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(-4.5, -92); c.lineTo(4.5, -92); c.lineTo(13.2, -52); c.lineTo(-13.2, -52); c.closePath();
        c.fill(); c.stroke();
      }
      c.fillStyle = colOuter; c.strokeStyle = INK; c.lineWidth = 1.15;
      c.beginPath();
      if (isBoy) {
        c.moveTo(-5.0, -92); c.lineTo(5.0, -92); c.quadraticCurveTo(14.5, -90.5, 15.8, -83.5);
        c.lineTo(13.6, -49); c.quadraticCurveTo(0, -48, -13.6, -49); c.lineTo(-15.8, -83.5); c.quadraticCurveTo(-14.5, -90.5, -5.0, -92);
      } else {
        c.moveTo(-4.2, -92); c.lineTo(4.2, -92); c.quadraticCurveTo(11.4, -90.5, 13.0, -83.5);
        c.bezierCurveTo(15.0, -76, 12.6, -69, 9.6, -62); c.quadraticCurveTo(12.2, -56, 11.8, -51);
        c.quadraticCurveTo(0, -49.5, -11.8, -51); c.quadraticCurveTo(-12.2, -56, -9.6, -62);
        c.bezierCurveTo(-12.6, -69, -15.0, -76, -13.0, -83.5); c.quadraticCurveTo(-11.4, -90.5, -4.2, -92);
      }
      c.closePath(); c.fill(); c.stroke();
      if (topWear === 'driver') {
        /* Jaket Ojol: kerah tegak, resleting tengah, & strip reflektif kuning */
        c.fillStyle = '#18181b'; c.fillRect(-13.2, -62, 26.4, 12);
        c.fillStyle = '#fde047'; c.fillRect(-13.4, -64.5, 26.8, 2.5);
        c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -91); c.lineTo(0, -50); c.stroke();
      } else if (topWear === 'jaket') {
        /* Jaket Bomber / Denim: resleting tengah + 2 saku dada + rib bawah */
        c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 1.15;
        c.beginPath(); c.moveTo(0, -91); c.lineTo(0, -50); c.stroke();
        _rrAnime(c, -9.5, -80, 5.2, 5.5, 1, 'rgba(0,0,0,0.18)', 'rgba(255,255,255,0.45)');
        _rrAnime(c, 4.3, -80, 5.2, 5.5, 1, 'rgba(0,0,0,0.18)', 'rgba(255,255,255,0.45)');
        c.fillStyle = 'rgba(0,0,0,0.28)'; c.fillRect(-13, -53, 26, 3.2);
      } else if (topWear === 'rompi') {
        /* Rompi Touring: belahan V dalam + strip reflektif + saku dada */
        c.fillStyle = '#f1f5f9'; c.beginPath(); c.moveTo(-4.8, -91.5); c.lineTo(4.8, -91.5); c.lineTo(0, -72); c.closePath(); c.fill();
        c.strokeStyle = '#94a3b8'; c.lineWidth = 1.0; c.beginPath(); c.moveTo(0, -72); c.lineTo(0, -50); c.stroke();
        c.fillStyle = '#fde047'; c.fillRect(-11.5, -62, 7.5, 2.0); c.fillRect(4.0, -62, 7.5, 2.0);
      } else if (topWear === 'cardigan') {
        /* Cardigan rajut terbuka dengan kaos dalam putih + deretan kancing */
        c.fillStyle = '#fef2f2'; c.beginPath(); c.moveTo(-4.2, -91.5); c.lineTo(4.2, -91.5); c.lineTo(2.4, -51); c.lineTo(-2.4, -51); c.closePath(); c.fill();
        c.fillStyle = '#78350f';
        [-80, -72, -64, -56].forEach(function (by) { c.beginPath(); c.arc(3.0, by, 1.1, 0, Math.PI * 2); c.fill(); });
      } else {
        /* Formal Blazer / Jas + kemeja putih + dasi / bros + sapu tangan saku */
        c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-4.6, -91.5); c.lineTo(4.6, -91.5); c.lineTo(2.6, -53); c.lineTo(-2.6, -53); c.closePath(); c.fill();
        if (isBoy) { c.fillStyle = '#dc2626'; c.fillRect(-1.4, -87, 2.8, 22); }
        else { c.fillStyle = '#fb7185'; c.beginPath(); c.arc(0, -84, 2.0, 0, Math.PI * 2); c.fill(); }
        c.fillStyle = '#f8fafc'; c.fillRect(4.5, -79, 4.2, 1.8);
      }
      if (!isBoy) drawSoftBustShade('rgba(15,23,42,0.28)', 'rgba(255,255,255,0.16)');
    }
    c.restore();

    /* P473: perut hamil membesar bertahap mulai bulan ke-4 (o.hamilBln); tanpa nilai tapi o.hamil = 6 bulan */
    var hBlnA = o.hamilBln != null ? o.hamilBln : (o.hamil ? 6 : 0);
    if (!isBoy && hBlnA >= 4 && topWear !== 'none') {
      var hkA = Math.min(5.4, hBlnA - 3), hyA = -47, rxA = 14.9 + hkA * 1.1, ryA = 6 + hkA * 1.2;
      c.save();
      c.fillStyle = customTopCol || '#fbcfe8'; c.strokeStyle = INK; c.lineWidth = 1.15;
      c.beginPath(); c.ellipse(1.6, hyA, rxA, ryA, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(1.6, hyA, rxA, ryA, 0, -0.18 * Math.PI, 1.18 * Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.30)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(1.6, hyA - 1, rxA * 0.7, ryA * 0.7, 0, 0.3 * Math.PI, 0.7 * Math.PI); c.stroke();
      c.restore();
    }

    /* 5. Lengan depan */
    drawArm(isBoy ? 14.2 : 11.4, step * 0.28 - 0.10);

    /* P87 (Ide #3): Jas Hujan otomatis tampak dipakai membungkus badan karakter saat hujan di luar ruangan! */
    if (o.jasHujan || (!o.diRumah && _jasHujanAktif && o.label && (o.driver || o.label === (_namaPemainAktif || 'Driver') || o.label === 'Kamu'))) {
      c.save();
      c.fillStyle = 'rgba(16, 185, 129, 0.64)';
      c.strokeStyle = 'rgba(209, 250, 229, 0.85)';
      c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(-14.5, -91);
      c.quadraticCurveTo(0, -94, 14.5, -91);
      c.lineTo(19.5, -34);
      c.quadraticCurveTo(0, -30, -19.5, -34);
      c.closePath();
      c.fill();
      c.stroke();
      /* Strip reflektif kuning keselamatan jas hujan */
      c.fillStyle = 'rgba(250, 204, 21, 0.88)';
      c.fillRect(-14, -68, 28, 3.2);
      c.fillRect(-15, -56, 30, 2.5);
      c.restore();
    }
    c.restore(); /* end bodyScale */
    } /* end if (!headOnly) */

    /* 6. Kepala, 80/76 Gaya Rambut Bertekstur, 40 Mata, 36 Alis, 36 Hidung, 36 Mulut */
    c.save();
    c.translate(0, headOnly ? 0 : (headY + breath * 0.65));
    if (!headOnly && headScale !== 1) c.scale(headScale, headScale);

    /* P252 + P679: Kuncir samping, Ponytail tinggi/rendah, Bun atas, Kuncir Apel Balita, Chignon, Kepang samping & Half-Up! */
    if (!isBoy && !isHijab && spC && spC.ex && !(o.pakaiHelm && (spC.ex === 'bunTop' || spC.ex === 'appleTop' || spC.ex === 'halfUp' || spC.ex === 'halfRibbon')) && (spC.ex === 'kuncirR' || spC.ex === 'kuncirL' || spC.ex === 'ponytailHi' || spC.ex === 'ponytailLo' || spC.ex === 'bunTop' || spC.ex === 'appleTop' || spC.ex === 'chignon' || spC.ex === 'braidSide' || spC.ex === 'halfUp' || spC.ex === 'halfRibbon')) {
      var sideP = (spC.ex === 'kuncirL') ? -1 : 1;
      var tailEx = Math.min(18, pxGrow * 0.6);
      c.save();
      if (spC.ex === 'appleTop') {
        /* Kuncir Apel imut khas bayi/balita di puncak kepala + pita */
        c.translate(0, -23.0);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 0.95;
        c.beginPath(); c.moveTo(-2.5, 1); c.bezierCurveTo(-9, -6, -6, -13, 0, -10.5); c.bezierCurveTo(6, -13, 9, -6, 2.5, 1); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.75;
        c.beginPath(); c.ellipse(-2.8, 0.5, 2.8, 1.5, -0.35, 0, Math.PI * 2); c.ellipse(2.8, 0.5, 2.8, 1.5, 0.35, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(0, 0.5, 1.2, 0, Math.PI * 2); c.fill();
      } else if (spC.ex === 'bunTop') {
        c.translate(0, -23.5);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.05;
        c.beginPath(); c.ellipse(0, 0, 6.8, 5.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeStyle = wrObj.hi; c.lineWidth = 0.9; c.beginPath(); c.arc(-1, -1, 3.8, Math.PI * 1.1, Math.PI * 1.8); c.stroke();
        c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(0, 4.2, 4.8, 1.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      } else if (spC.ex === 'chignon') {
        /* Sanggul rendah rapi di tengkuk kanan-bawah */
        c.translate(10.5, 7.5);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.05;
        c.beginPath(); c.ellipse(0, 0, 5.8, 4.8, 0.25, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#facc15'; c.beginPath(); c.arc(-2.5, -2.5, 1.6, 0, Math.PI * 2); c.fill();
      } else if (spC.ex === 'halfUp' || spC.ex === 'halfRibbon') {
        /* Half-up ikat setengah atas di belakang mahkota + pita */
        c.translate(0, -22.2);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.0;
        c.beginPath(); c.ellipse(0, 0, 5.4, 3.4, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        if (spC.ex === 'halfRibbon') {
          c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.8;
          c.beginPath(); c.ellipse(-3.8, 1.2, 3.4, 1.8, -0.3, 0, Math.PI * 2); c.ellipse(3.8, 1.2, 3.4, 1.8, 0.3, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.arc(0, 1.2, 1.4, 0, Math.PI * 2); c.fill();
        }
      } else if (spC.ex === 'braidSide') {
        /* Kepang samping bersegmen jelas menjuntai di bahu kanan */
        c.translate(12.2, 3); c.rotate(tailSway * 0.45);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.0;
        for (var bs = 0; bs < 6; bs++) {
          c.beginPath(); c.ellipse(bs * 0.45, bs * 5.2, 3.4 - bs * 0.2, 3.8, 0.15, 0, Math.PI * 2); c.fill(); c.stroke();
        }
        c.fillStyle = '#fb7185'; c.beginPath(); c.arc(2.6, 30.5, 1.8, 0, Math.PI * 2); c.fill();
      } else {
        var txP = (spC.ex === 'ponytailHi') ? 3.5 : (spC.ex === 'ponytailLo') ? 9.5 : sideP * 11.8;
        var tyP = (spC.ex === 'ponytailHi') ? -20.5 : (spC.ex === 'ponytailLo') ? 5.5 : -14.5;
        var tLen = (spC.ex === 'ponytailHi' ? 34 : spC.ex === 'ponytailLo' ? 24 : 23) + tailEx;
        c.translate(txP, tyP); c.rotate(sideP * tailSway);
        c.fillStyle = wrObj.hex; c.strokeStyle = INK; c.lineWidth = 1.05;
        c.beginPath();
        c.moveTo(0, 0); c.bezierCurveTo(sideP * 9.5, -4, sideP * 15, 6, sideP * 12, tLen);
        c.quadraticCurveTo(sideP * 8.5, tLen + 4.5, sideP * 4.5, tLen);
        c.bezierCurveTo(sideP * 6.5, 13, sideP * 3, 6.5, -sideP * 1.2, 2.2); c.closePath(); c.fill(); c.stroke();
        _teksturRambut(c, wrObj, 'ekor', { panjang: tLen, sisi: sideP });
        c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(-sideP * 0.6, 0, 3.0, 1.8, -sideP * 0.45, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      c.restore();
    }

    if (!o.tanpaLeher) _rrAnime(c, isBayi ? -2.8 : -3.4, isBayi ? 7.5 : 9, isBayi ? 5.6 : 6.8, isBayi ? 7.5 : 11, 2.8, klObj.bayang, INK);

    /* P257 + P679: Wajah anime bersih, enak dipandang & 100% sesuai tahap usia (Bayi -> Balita -> Anak -> Remaja -> Dewasa) tanpa mengubah design wajah sekarang! */
    var fW = bentukWajah === 'bulat' ? 1.05 : bentukWajah === 'manis' ? 1.07 : bentukWajah === 'lembut' ? 0.98 : bentukWajah === 'tirus' ? 0.94 : bentukWajah === 'tegas' ? 1.03 : bentukWajah === 'hati' ? 1.02 : bentukWajah === 'panjang' ? 0.95 : 1.0;
    var fJaw = bentukWajah === 'bulat' ? 1.04 : bentukWajah === 'manis' ? 1.05 : bentukWajah === 'lembut' ? 0.95 : bentukWajah === 'tirus' ? 0.91 : bentukWajah === 'tegas' ? 1.05 : bentukWajah === 'hati' ? 0.92 : bentukWajah === 'panjang' ? 0.94 : 1.0;
    var fChin = bentukWajah === 'tirus' ? 0.95 : bentukWajah === 'hati' ? 0.85 : bentukWajah === 'panjang' ? 1.05 : bentukWajah === 'lembut' ? 0.25 : bentukWajah === 'bulat' ? -0.65 : bentukWajah === 'manis' ? -0.95 : 0;
    if (isBayi) { fW *= 1.10; fJaw *= 1.08; fChin = Math.min(fChin, 0) - 2.6; }
    else if (isBalita) { fW *= 1.06; fJaw *= 1.05; fChin = Math.min(fChin, 0.2) - 1.7; }
    else if (faseUsia === 'anak') { fW *= 1.03; fJaw *= 1.02; fChin -= 0.85; }
    else if (isRemaja && isBoy) { fJaw *= 0.95; }
    var fTop = isBayi ? -19.2 : isBalita ? -19.8 : -20.6;
    var fAgeCheek = isBayi ? 1.04 : isBalita ? 1.03 : faseUsia === 'muda' ? 1.02 : faseUsia === 'tua' ? 0.96 : 1.0;
    var earX = (isBoy ? 13.6 : 14.0 * tb.pipi) * fW * fAgeCheek;

    var fcG = c.createRadialGradient(-2.0, -7.5, 2.5, 0, 2.0, 22.5);
    fcG.addColorStop(0, klObj.hex); fcG.addColorStop(0.76, klObj.mid); fcG.addColorStop(1, klObj.bayang);
    c.fillStyle = fcG; c.strokeStyle = INK; c.lineWidth = 1.08;
    c.beginPath();
    if (isBoy && !isBayi && !isBalita) {
      var bw = 13.5 * fW * fAgeCheek;
      var jawW = 12.2 * fJaw * fAgeCheek;
      c.moveTo(-bw, -4.8); c.lineTo(-jawW, 5.4);
      c.quadraticCurveTo(-6.8 * fJaw, 12.8 + fChin * 0.5, 0, 15.0 + fChin);
      c.quadraticCurveTo(6.8 * fJaw, 12.8 + fChin * 0.5, jawW, 5.4);
      c.lineTo(bw, -4.8);
      c.bezierCurveTo(bw, fTop + 3.0, 7.6 * fW, fTop, 0, fTop);
      c.bezierCurveTo(-7.6 * fW, fTop, -bw, fTop + 3.0, -bw, -4.8);
    } else {
      /* Kontur pipi membulat lembut untuk cewek, bayi & balita */
      var pp = (isBoy ? 1.0 : tb.pipi) * fW * fAgeCheek;
      var jwF = (isBoy ? 1.0 : tb.pipi) * fJaw * fAgeCheek;
      c.moveTo(-14.0 * pp, -4.2);
      c.bezierCurveTo(-14.2 * jwF, 7.2, -7.2 * jwF, 12.8 + fChin * 0.5, 0, 14.4 + fChin);
      c.bezierCurveTo(7.2 * jwF, 12.8 + fChin * 0.5, 14.2 * jwF, 7.2, 14.0 * pp, -4.2);
      c.bezierCurveTo(14.0 * fW, fTop + 3.0, 7.6 * fW, fTop, 0, fTop);
      c.bezierCurveTo(-7.6 * fW, fTop, -14.0 * fW, fTop + 3.0, -14.0 * pp, -4.2);
    }
    c.closePath(); c.fill(); c.stroke();

    /* Rona pipi sehat alami (cewek, bayi/balita/anak, atau detail blush_manis) */
    if (!isBoy || isAnakKecil || detailWajah === 'blush_manis') {
      var skCantik = Number(tp.skorCantik || o.skorCantik || 72);
      var glowLv = isAnakKecil ? 1 : (skCantik >= 85 ? 2 : skCantik >= 74 ? 1 : 0);
      var blushAlpha = isBayi ? 0.42 : isBalita ? 0.34 : faseUsia === 'anak' ? 0.24 : (detailWajah === 'blush_manis' ? 0.40 : (faseUsia === 'muda' ? 0.30 : faseUsia === 'tua' ? 0.10 : (glowLv >= 2 ? 0.34 : 0.24)));
      var blushTone = isBayi ? '252,148,168' : ((idB % 3 === 1) ? '251,146,142' : (idB % 3 === 2) ? '236,130,168' : '249,142,188');
      var blY = isBayi ? 4.8 : isBalita ? 4.6 : 4.4;
      var blRx = isBayi ? 3.8 : isBalita ? 3.5 : 3.2;
      c.fillStyle = 'rgba(' + blushTone + ',' + blushAlpha.toFixed(2) + ')';
      c.beginPath(); c.ellipse(-8.0 * fW, blY, blRx, 1.75, 0.06, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(8.0 * fW, blY, blRx, 1.75, -0.06, 0, Math.PI * 2); c.fill();
      if (!isBoy && glowLv >= 1 && faseUsia !== 'tua') {
        c.fillStyle = glowLv >= 2 ? 'rgba(255,255,255,0.44)' : 'rgba(255,255,255,0.28)';
        c.beginPath(); c.ellipse(-7.2 * fW, 3.0, 1.55, 0.65, -0.18, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(7.2 * fW, 3.0, 1.55, 0.65, 0.18, 0, Math.PI * 2); c.fill();
      }
      if (!isBoy && !isAnakKecil && glowLv >= 2 && faseUsia !== 'tua') {
        var spPulse = 0.55 + 0.45 * Math.abs(Math.sin(t / 320));
        c.fillStyle = 'rgba(254,240,138,' + spPulse.toFixed(2) + ')';
        c.beginPath(); c.arc(-15.5, -6, 1.15, 0, Math.PI * 2); c.arc(15.8, -3, 1.0, 0, Math.PI * 2); c.fill();
      }
    }

    /* P251 (Poin 4): Garis fisik usia yang halus & alami (hanya terlihat jelas di paruh baya & tua) */
    if (faseUsia === 'paruh_baya' || faseUsia === 'tua') {
      var aW = faseUsia === 'tua' ? 0.36 : 0.18;
      c.strokeStyle = 'rgba(130,86,68,' + aW.toFixed(2) + ')'; c.lineWidth = faseUsia === 'tua' ? 0.78 : 0.58; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-4.8, -9.2); c.quadraticCurveTo(0, -9.7, 4.8, -9.2); c.stroke();
      c.beginPath();
      c.moveTo(-3.8, 5.4); c.quadraticCurveTo(-5.0, 7.6, -4.4, 9.6);
      c.moveTo(3.8, 5.4); c.quadraticCurveTo(5.0, 7.6, 4.4, 9.6);
      c.stroke();
      if (faseUsia === 'tua') {
        c.beginPath();
        c.moveTo(-9.2, 0.4); c.lineTo(-10.6, -0.2); c.moveTo(9.2, 0.4); c.lineTo(10.6, -0.2);
        c.stroke();
      }
    }

    if (o.ronaHb) {
      c.save();
      c.fillStyle = 'rgba(244,114,156,' + Math.min(0.62, o.ronaHb).toFixed(2) + ')';
      c.beginPath(); c.ellipse(-7.8 * fW, 4.3, 4.2, 2.0, 0.08, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(7.8 * fW, 4.3, 4.2, 2.0, -0.08, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(225,75,120,' + Math.min(0.45, o.ronaHb * 0.72).toFixed(2) + ')';
      c.lineWidth = 0.6; c.lineCap = 'round';
      [-7.8 * fW, 7.8 * fW].forEach(function (bxR) {
        c.beginPath();
        c.moveTo(bxR - 1.6, 5.1); c.lineTo(bxR - 0.6, 3.6);
        c.moveTo(bxR + 0.1, 5.1); c.lineTo(bxR + 1.1, 3.6);
        c.stroke();
      });
      c.restore();
    }

    /* P257 + P679: 40 Model Mata Anime Bersih, Cerah & Berbinar (10 geometri halus + skala usia bayi/balita/anak/remaja/dewasa) */
    var eyeStyle = idM % 10;
    var eyeSpX = (isBoy ? 5.6 : 5.7) * (0.97 + fW * 0.03);
    var eyeY = isBayi ? 1.55 : isBalita ? 1.15 : faseUsia === 'anak' ? 0.88 : 0.65;
    var browArch = idA % 8;

    [-eyeSpX, eyeSpX].forEach(function (ex, idx) {
      var sd = idx === 0 ? -1 : 1;
      if (blink) {
        c.strokeStyle = INK; c.lineWidth = o.ronaHb ? 1.55 : 1.4; c.lineCap = 'round';
        if (o.ronaHb) {
          c.beginPath(); c.moveTo(ex - 2.9, eyeY + 0.7); c.quadraticCurveTo(ex, eyeY - 1.1, ex + 2.9, eyeY + 0.7); c.stroke();
          if (!isBoy) {
            c.lineWidth = 0.9;
            c.beginPath(); c.moveTo(ex + sd * 2.5, eyeY + 0.4); c.lineTo(ex + sd * 3.5, eyeY - 0.3); c.stroke();
          }
        } else {
          c.beginPath(); c.moveTo(ex - 2.9, eyeY + 0.4); c.quadraticCurveTo(ex, eyeY + 1.6, ex + 2.9, eyeY + 0.4); c.stroke();
        }
      } else {
        var ageEyeW = isBayi ? 1.08 : isBalita ? 1.05 : faseUsia === 'anak' ? 1.03 : 1.0;
        var ageEyeH = isBayi ? 1.18 : isBalita ? 1.12 : faseUsia === 'anak' ? 1.06 : 1.0;
        var ew = (isBoy && !isBayi ? 2.75 : 2.98) * ageEyeW *
          (eyeStyle === 0 || eyeStyle === 5 || eyeStyle === 6 ? 1.06 : eyeStyle === 2 || eyeStyle === 8 ? 1.08 : eyeStyle === 9 ? 1.04 : 1.0);
        var eh = (isBoy && !isBayi && !isBalita ? (faseUsia === 'tua' ? 1.55 : 1.92) : (faseUsia === 'tua' ? 1.85 : 2.42)) * ageEyeH *
          (eyeStyle === 0 ? 1.10 : eyeStyle === 1 ? 1.04 : eyeStyle === 2 ? 0.92 : eyeStyle === 3 ? 0.96 : eyeStyle === 4 ? 0.88 : eyeStyle === 5 ? 1.07 : eyeStyle === 6 ? 1.14 : eyeStyle === 7 ? 1.02 : eyeStyle === 8 ? 0.95 : 1.11);
        var outLift = (eyeStyle === 2 || eyeStyle === 8) ? -0.38 : (eyeStyle === 3 || eyeStyle === 7) ? 0.28 : 0;

        /* Sklera bersih putih lembut + bayangan kelopak tipis agar lebih hidup */
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(ex, eyeY + 0.08, ew, eh * 0.96, 0, 0, Math.PI * 2);
        c.fill();

        /* Iris anime bergradasi jernih, cincin dalam lembut & berbinar */
        c.save(); c.clip();
        c.fillStyle = 'rgba(180,190,215,0.22)';
        c.fillRect(ex - ew - 1, eyeY - eh, (ew + 1) * 2, eh * 0.42);
        var irX = ex - sd * 0.10;
        var irR = Math.min(ew * 0.74, eh * 0.98 + (isBoy && !isBayi ? 0.08 : 0.24));
        var irG = c.createRadialGradient(irX, eyeY + eh * 0.30, irR * 0.14, irX, eyeY, irR * 1.08);
        irG.addColorStop(0, wmObj.bot); irG.addColorStop(0.54, wmObj.mid); irG.addColorStop(0.90, wmObj.top); irG.addColorStop(1, '#1a1420');
        c.fillStyle = irG;
        c.beginPath(); c.ellipse(irX, eyeY + 0.1, irR, irR * 1.04, 0, 0, Math.PI * 2); c.fill();
        /* Cincin bawah iris bercahaya (membuat tatapan jauh lebih indah & bening!) */
        c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 0.55;
        c.beginPath(); c.arc(irX, eyeY + 0.2, irR * 0.72, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
        /* Pupil lembut */
        c.fillStyle = '#14101c';
        c.beginPath(); c.arc(irX, eyeY + 0.12, irR * 0.40, 0, Math.PI * 2); c.fill();
        /* Catchlight anime berbinar (lebih besar & bening untuk bayi/anak & gaya idol!) */
        var clBig = (isBayi || eyeStyle === 6 || eyeStyle === 9) ? 0.88 : (isBoy ? 0.60 : 0.80);
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(irX - 0.65, eyeY - eh * 0.32, clBig, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(irX + 0.62, eyeY + eh * 0.34, isBoy && !isBayi ? 0.30 : 0.44, 0, Math.PI * 2); c.fill();
        if (eyeStyle === 6 || eyeStyle === 9 || isBayi) {
          c.fillStyle = 'rgba(255,255,255,0.75)';
          c.beginPath(); c.arc(irX + 0.25, eyeY - eh * 0.42, 0.28, 0, Math.PI * 2); c.fill();
        }
        c.restore();

        /* Garis bulu mata atas lembut & lentik */
        c.strokeStyle = '#231920'; c.lineCap = 'round';
        c.lineWidth = (isBoy && !isBayi) ? 1.42 : (eyeStyle === 2 || eyeStyle === 5 || eyeStyle === 8 ? 1.72 : 1.52);
        c.beginPath();
        c.moveTo(ex - sd * (ew + 0.15), eyeY + 0.1);
        c.quadraticCurveTo(ex, eyeY - eh * 1.15, ex + sd * (ew + 0.2), eyeY + outLift);
        if (!isBoy && !isBayi && (eyeStyle === 0 || eyeStyle === 2 || eyeStyle === 5 || eyeStyle === 6 || eyeStyle === 8 || eyeStyle === 9)) {
          c.lineTo(ex + sd * (ew + 1.05), eyeY + outLift - 0.55);
        }
        c.stroke();

        /* Garis bawah mata sangat halus untuk definisi estetis */
        if (!isBoy && !isBayi && (eyeStyle === 5 || eyeStyle === 6 || eyeStyle === 8 || eyeStyle === 9)) {
          c.strokeStyle = 'rgba(59,40,38,0.28)'; c.lineWidth = 0.52;
          c.beginPath(); c.arc(ex, eyeY + 0.22, ew * 0.72, Math.PI * 0.22, Math.PI * 0.78); c.stroke();
        }

        /* Lipatan kelopak tipis & super halus */
        if (!isBoy && !isBayi && eyeStyle !== 4) {
          c.strokeStyle = 'rgba(90,56,48,0.22)'; c.lineWidth = 0.55;
          c.beginPath();
          c.moveTo(ex - sd * (ew * 0.7), eyeY - eh * 0.95);
          c.quadraticCurveTo(ex, eyeY - eh * 1.38, ex + sd * (ew * 0.75), eyeY - eh * 0.85);
          c.stroke();
        }
      }

      /* Alis rapi & proporsional (lebih lembut untuk bayi & balita) */
      var ay = (isBayi ? -3.15 : isBalita ? -3.45 : (isBoy ? -3.45 : -4.15)) - (idA % 3) * 0.20;
      var bCol = usiaChar >= 62 ? '#94a3b8' : wrObj.hex;
      var bW = ((isBoy && !isAnakKecil ? 1.30 : 0.86) + (browArch === 2 || browArch === 6 ? 0.26 : browArch === 5 ? -0.14 : 0)) * (isBayi ? 0.65 : isBalita ? 0.82 : 1.0);
      var bLen = isBayi ? 2.15 : 2.85;
      var inY = ay + (browArch === 1 || browArch === 5 ? 0.14 : browArch === 3 ? -0.14 : 0.10) - (o.ronaHb ? 0.55 : 0);
      var midY = ay - (browArch === 1 || browArch === 5 ? 0.22 : (browArch === 4 || browArch === 7) ? 0.95 : browArch === 6 ? 0.78 : 0.62) - (o.ronaHb ? 0.25 : 0);
      var outY = ay + (browArch === 3 || browArch === 7 ? 0.42 : 0.15) + (o.ronaHb ? 0.25 : 0);

      c.strokeStyle = bCol; c.lineWidth = bW; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(ex - sd * bLen * 0.85, inY);
      c.quadraticCurveTo(ex + sd * 0.25, midY, ex + sd * bLen, outY);
      c.stroke();
    });

    /* P257 + P679: 36 Model Hidung anime halus & mungil (6 gaya lembut) */
    var noseStyle = isBayi ? 0 : (idH % 6);
    var nY = isBayi ? 4.45 : isBalita ? 4.45 : (isBoy ? 4.85 : 4.45);
    c.strokeStyle = 'rgba(155,105,82,0.50)';
    c.fillStyle = 'rgba(155,105,82,0.40)';
    c.lineCap = 'round'; c.lineWidth = (isBoy && !isAnakKecil) ? 0.82 : 0.66;
    if (noseStyle === 0 || noseStyle === 4) {
      c.beginPath(); c.arc(0, nY, isBayi ? 0.36 : (isBoy && !isAnakKecil ? 0.54 : 0.44), 0, Math.PI * 2); c.fill();
      if (noseStyle === 4) {
        c.fillStyle = 'rgba(255,255,255,0.48)';
        c.beginPath(); c.arc(-0.22, nY - 0.35, 0.35, 0, Math.PI * 2); c.fill();
      }
    } else if (noseStyle === 1) {
      c.beginPath(); c.moveTo(-0.2, nY - 1.45); c.lineTo(-0.35, nY); c.lineTo(0.42, nY + 0.15); c.stroke();
    } else if (noseStyle === 2) {
      c.beginPath(); c.moveTo(-0.55, nY - 0.1); c.quadraticCurveTo(0, nY + 0.45, 0.55, nY - 0.1); c.stroke();
    } else if (noseStyle === 5) {
      /* Hidung Korea mancung halus + highlight lembut */
      c.beginPath(); c.moveTo(0, nY - 1.3); c.quadraticCurveTo(-0.32, nY - 0.1, 0.28, nY + 0.22); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.arc(-0.15, nY - 0.3, 0.36, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.moveTo(0.15, nY - 1.1); c.quadraticCurveTo(-0.35, nY - 0.1, 0.25, nY + 0.25); c.stroke();
    }

    /* P257 + P679: 36 Model Mulut & senyum anime manis natural (8 variasi ekspresif & ramah usia anak!) */
    var eksM = o.ekspresi || '';
    var mouthStyle = isBayi ? (idB % 2) : (idB % 8);
    var lipCol = (isBoy || isAnakKecil) ? '#d68a84' : ['#e28296', '#e68c82', '#d9788e', '#e8969e', '#d67e8a', '#e87890'][Math.floor(idB / 6) % 6];
    var mY = isBayi ? (7.35 + fChin * 0.15) : isBalita ? (7.75 + fChin * 0.18) : (isBoy ? (8.65 + fChin * 0.2) : (8.05 + fChin * 0.2));
    var mW = isBayi ? 1.85 : isBalita ? 2.10 : (isBoy ? 2.65 : 2.38);

    c.lineCap = 'round';
    if (eksM === 'nikmat') {
      c.fillStyle = '#d96b82'; c.strokeStyle = '#9c4e5c'; c.lineWidth = 0.85;
      c.beginPath(); c.ellipse(0, mY + 0.6, mW * 0.66, 1.85, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fda4af';
      c.beginPath(); c.ellipse(0, mY + 1.15, mW * 0.42, 0.78, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.52)';
      c.beginPath(); c.ellipse(-0.45, mY - 0.1, 0.58, 0.28, 0, 0, Math.PI * 2); c.fill();
    } else if (eksM === 'mesra') {
      c.fillStyle = '#f28b9c'; c.strokeStyle = '#9c4e5c'; c.lineWidth = 0.85;
      c.beginPath(); c.ellipse(0, mY + 0.45, mW * 0.62, 1.35, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.45)';
      c.beginPath(); c.ellipse(-0.4, mY + 0.05, 0.55, 0.3, 0, 0, Math.PI * 2); c.fill();
    } else if (eksM === 'netral' || eksM === 'cool') {
      c.strokeStyle = '#9a5856'; c.lineWidth = 1.15;
      c.beginPath(); c.moveTo(-mW * 0.85, mY); c.quadraticCurveTo(0, mY + 0.1, mW * 0.85, mY - (eksM === 'cool' ? 0.35 : 0)); c.stroke();
    } else if (mouthStyle === 1 || eksM === 'senyum') {
      c.fillStyle = '#f28b9c'; c.strokeStyle = '#9c4e5c'; c.lineWidth = 0.85;
      c.beginPath();
      c.moveTo(-mW * 0.92, mY - 0.1);
      c.quadraticCurveTo(0, mY + 0.35, mW * 0.92, mY - 0.1);
      c.quadraticCurveTo(0, mY + 2.05, -mW * 0.92, mY - 0.1);
      c.closePath(); c.fill(); c.stroke();
    } else if (mouthStyle === 2 || mouthStyle === 6) {
      /* Senyum lembut berona peach/cherry glossy */
      c.fillStyle = lipCol; c.globalAlpha = (isBoy || isAnakKecil) ? 0.26 : 0.54;
      c.beginPath(); c.ellipse(0, mY + 0.45, mW * 0.70, mouthStyle === 6 ? 0.86 : 0.72, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
      if (!isBoy && !isAnakKecil && mouthStyle === 6) {
        c.fillStyle = 'rgba(255,255,255,0.55)';
        c.beginPath(); c.ellipse(-0.35, mY + 0.52, 0.65, 0.24, 0, 0, Math.PI * 2); c.fill();
      }
      c.strokeStyle = '#9c525c'; c.lineWidth = 1.05;
      c.beginPath(); c.moveTo(-mW * 0.9, mY - 0.05); c.quadraticCurveTo(0, mY + 1.05, mW * 0.9, mY - 0.05); c.stroke();
    } else if (mouthStyle === 3) {
      c.strokeStyle = '#965454'; c.lineWidth = 1.15;
      c.beginPath(); c.moveTo(-mW * 0.8, mY + 0.2); c.quadraticCurveTo(0.25, mY + 0.55, mW * 0.95, mY - 0.55); c.stroke();
    } else if (mouthStyle === 4) {
      if (!isBoy && !isAnakKecil) {
        c.fillStyle = lipCol; c.globalAlpha = 0.42;
        c.beginPath(); c.ellipse(0, mY + 0.35, mW * 0.58, 0.62, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
      }
      c.strokeStyle = '#9c545c'; c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(-mW * 0.78, mY); c.quadraticCurveTo(0, mY + 0.65, mW * 0.78, mY); c.stroke();
    } else if (mouthStyle === 5) {
      /* Senyum imut kucing (:3) lembut */
      c.strokeStyle = '#9a5258'; c.lineWidth = 1.02;
      c.beginPath();
      c.moveTo(-mW * 0.85, mY - 0.05); c.quadraticCurveTo(-mW * 0.42, mY + 0.85, 0, mY + 0.15);
      c.quadraticCurveTo(mW * 0.42, mY + 0.85, mW * 0.85, mY - 0.05); c.stroke();
    } else if (mouthStyle === 7) {
      /* Senyum ceria hangat */
      c.fillStyle = '#f490a0'; c.strokeStyle = '#9c4e5c'; c.lineWidth = 0.85;
      c.beginPath();
      c.moveTo(-mW * 1.02, mY - 0.15);
      c.quadraticCurveTo(0, mY + 0.22, mW * 1.02, mY - 0.15);
      c.quadraticCurveTo(0, mY + 2.25, -mW * 1.02, mY - 0.15);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.rect(-mW * 0.62, mY - 0.05, mW * 1.24, 0.58); c.fill();
    } else {
      if (!isBoy && !isAnakKecil) {
        c.fillStyle = lipCol; c.globalAlpha = 0.36;
        c.beginPath(); c.ellipse(0, mY + 0.55, mW * 0.62, 0.62, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
      }
      c.strokeStyle = '#9a5258'; c.lineWidth = 1.08;
      c.beginPath(); c.moveTo(-mW * 0.92, mY - 0.1); c.quadraticCurveTo(0, mY + 1.25, mW * 0.92, mY - 0.1); c.stroke();
    }

    /* P255 + P679: Seluruh 20 Ciri Unik Wajah */
    if (detailWajah === 'tahi_lalat_pipi') {
      c.fillStyle = '#3b241d'; c.beginPath(); c.arc(6.8 * fW, 5.2, 0.85, 0, Math.PI * 2); c.fill();
    } else if (detailWajah === 'tahi_lalat_dagu') {
      c.fillStyle = '#3b241d'; c.beginPath(); c.arc(-4.2, 10.8 + fChin * 0.5, 0.85, 0, Math.PI * 2); c.fill();
    } else if (detailWajah === 'tahi_lalat_mata') {
      c.fillStyle = '#321c16'; c.beginPath(); c.arc(eyeSpX + 1.65, eyeY + 2.55, 0.82, 0, Math.PI * 2); c.fill();
    } else if (detailWajah === 'freckles') {
      c.fillStyle = 'rgba(138,76,48,0.56)';
      [[-8.2, 3.8], [-6.8, 4.6], [-9.2, 4.8], [-5.2, 4.2], [5.2, 4.2], [8.2, 3.8], [6.8, 4.6], [9.2, 4.8]].forEach(function (fp) {
        c.beginPath(); c.arc(fp[0] * fW, fp[1], 0.52, 0, Math.PI * 2); c.fill();
      });
    } else if (detailWajah === 'lesung_pipi') {
      c.strokeStyle = 'rgba(138,72,60,0.48)'; c.lineWidth = 0.85;
      c.beginPath(); c.arc(-5.6 * fW, mY - 0.2, 1.25, 0.4, 2.3); c.stroke();
      c.beginPath(); c.arc(5.6 * fW, mY - 0.2, 1.25, 0.8, 2.7); c.stroke();
    } else if (detailWajah === 'plester_imut') {
      c.save(); c.translate(7.4 * fW, 4.2); c.rotate(-0.22);
      _rrAnime(c, -2.8, -1.2, 5.6, 2.4, 0.8, '#fde68a', '#b45309');
      c.fillStyle = '#fef9c3'; c.fillRect(-1.1, -0.8, 2.2, 1.6);
      c.restore();
    } else if ((detailWajah === 'anting_mutiara' || detailWajah === 'anting_emas') && !isHijab && !isBayi) {
      [-1, 1].forEach(function (esd) {
        var axE = esd * (earX + 0.1);
        if (detailWajah === 'anting_emas') {
          c.strokeStyle = '#f59e0b'; c.lineWidth = 1.15;
          c.beginPath(); c.arc(axE, 6.0, 2.1, 0, Math.PI * 2); c.stroke();
        } else {
          c.fillStyle = '#fefce8'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 0.55;
          c.beginPath(); c.arc(axE, 5.4, 1.55, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = '#ffffff'; c.beginPath(); c.arc(axE - 0.4, 4.9, 0.52, 0, Math.PI * 2); c.fill();
        }
      });
    } else if ((detailWajah === 'kacamata_bulat' || detailWajah === 'kacamata_kotak' || detailWajah === 'kacamata_tipis' || detailWajah === 'kacamata_cat') && !isBayi) {
      c.save();
      c.strokeStyle = detailWajah === 'kacamata_cat' ? '#5c2434' : detailWajah === 'kacamata_tipis' ? '#d97706' : '#1e293b';
      c.lineWidth = detailWajah === 'kacamata_cat' ? 1.2 : detailWajah === 'kacamata_tipis' ? 0.85 : 1.05;
      c.fillStyle = 'rgba(219,234,254,0.20)';
      [-eyeSpX, eyeSpX].forEach(function (gx, gi) {
        var gsd = gi === 0 ? -1 : 1;
        c.beginPath();
        if (detailWajah === 'kacamata_bulat' || detailWajah === 'kacamata_tipis') {
          c.arc(gx, eyeY + 0.1, detailWajah === 'kacamata_tipis' ? 4.3 : 4.15, 0, Math.PI * 2);
        } else if (detailWajah === 'kacamata_cat') {
          c.moveTo(gx - gsd * 3.7, eyeY - 2.1);
          c.quadraticCurveTo(gx, eyeY - 2.6, gx + gsd * 4.9, eyeY - 3.3);
          c.quadraticCurveTo(gx + gsd * 4.3, eyeY + 2.8, gx, eyeY + 3.2);
          c.quadraticCurveTo(gx - gsd * 3.8, eyeY + 2.5, gx - gsd * 3.7, eyeY - 2.1);
          c.closePath();
        } else {
          c.rect(gx - 4.2, eyeY - 3.1, 8.4, 6.0);
        }
        c.fill(); c.stroke();
      });
      c.beginPath(); c.moveTo(-eyeSpX + 4.0, eyeY - 0.3); c.lineTo(eyeSpX - 4.0, eyeY - 0.3); c.stroke();
      c.restore();
    }
    if (isBoy && usiaChar >= 19 && (detailWajah === 'kumis_rapi' || detailWajah === 'jenggot_tipis' || detailWajah === 'brewok_maskulin' || detailWajah === 'goatee')) {
      var colBr = usiaChar >= 62 ? 'rgba(148,163,184,0.85)' : wrObj.hex;
      c.save(); c.strokeStyle = colBr; c.fillStyle = colBr; c.lineCap = 'round';
      if (detailWajah === 'kumis_rapi' || detailWajah === 'brewok_maskulin' || detailWajah === 'goatee') {
        c.lineWidth = detailWajah === 'goatee' ? 1.25 : 1.5;
        c.beginPath(); c.moveTo(-3.5, mY - 1.55); c.quadraticCurveTo(0, mY - 2.35, 3.5, mY - 1.55); c.stroke();
      }
      if (detailWajah === 'jenggot_tipis' || detailWajah === 'brewok_maskulin') {
        c.globalAlpha = detailWajah === 'brewok_maskulin' ? 0.82 : 0.44;
        c.beginPath(); c.moveTo(-6.4 * fJaw, 10.6 + fChin * 0.3); c.quadraticCurveTo(0, 16.8 + fChin, 6.4 * fJaw, 10.6 + fChin * 0.3);
        c.quadraticCurveTo(0, 12.8 + fChin * 0.5, -6.4 * fJaw, 10.6 + fChin * 0.3); c.closePath(); c.fill();
      }
      if (detailWajah === 'goatee') {
        c.globalAlpha = 0.78;
        c.beginPath();
        c.moveTo(-2.6, mY + 1.9); c.quadraticCurveTo(0, 15.8 + fChin, 2.6, mY + 1.9);
        c.quadraticCurveTo(0, mY + 3.2, -2.6, mY + 1.9); c.closePath(); c.fill();
        c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-3.3, mY - 1.3); c.lineTo(-2.6, mY + 2.0); c.moveTo(3.3, mY - 1.3); c.lineTo(2.6, mY + 2.0); c.stroke();
      }
      c.restore();
    }

    if (isBoy) {
      /* P252 (Poin 5 & 8): 60 Model Rambut Cowok 100% Proporsional & Benar-Benar Berbeda Sesuai Nama! */
      var BOY_SPEC = [
        { sh: 'sideR', fd: 'low', h: 2.2 },      /* 0 Belah Samping Rapi */
        { sh: 'undercut', fd: 'high', h: 3.4 },  /* 1 Undercut Modern */
        { sh: 'crew', fd: 'mid', h: 1.5 },       /* 2 Crew Cut Maskulin */
        { sh: 'buzz', fd: 'skin', h: 0.4 },      /* 3 Cepak Tentara (Buzz) */
        { sh: 'pomp', fd: 'low', h: 5.0 },       /* 4 Pompadour Tegas */
        { sh: 'spiky', fd: 'mid', h: 4.0 },      /* 5 Spiky Pendek */
        { sh: 'sideL', fd: 'low', h: 2.6 },      /* 6 Side Part Eksekutif */
        { sh: 'comma', fd: 'low', h: 2.6 },      /* 7 Comma Hair Pendek */
        { sh: 'peci', fd: 'low', h: 1.0 },       /* 8 Peci Hitam */
        { sh: 'quiff', fd: 'low', h: 4.4 },      /* 9 Quiff Klasik */
        { sh: 'fauxhawk', fd: 'high', h: 4.6 },  /* 10 Faux Hawk Rapi */
        { sh: 'crop', fd: 'mid', h: 2.0 },       /* 11 French Crop */
        { sh: 'sideR', fd: 'mid', h: 2.5 },      /* 12 Taper Fade */
        { sh: 'crew', fd: 'mid', h: 2.2 },       /* 13 Mid Fade Rapi */
        { sh: 'undercut', fd: 'skin', h: 2.8 },  /* 14 High Fade Tegas */
        { sh: 'fauxhawk', fd: 'skin', h: 3.5 },  /* 15 Burst Fade */
        { sh: 'slick', fd: 'low', h: 2.4 },      /* 16 Slick Back Klimis */
        { sh: 'sideL', fd: 'mid', h: 3.0 },      /* 17 Comb Over Rapi */
        { sh: 'crew', fd: 'low', h: 2.4 },       /* 18 Ivy League */
        { sh: 'crop', fd: 'low', h: 1.6 },       /* 19 Caesar Cut */
        { sh: 'wavy', fd: 'mid', h: 2.8 },       /* 20 Textured Crop */
        { sh: 'flattop', fd: 'high', h: 4.2 },   /* 21 Flat Top Maskulin */
        { sh: 'mohawk', fd: 'skin', h: 5.6 },    /* 22 Mohawk Pendek Rapi */
        { sh: 'curtain', fd: 'full', h: 2.8 },   /* 23 Curtain Pendek */
        { sh: 'twoblock', fd: 'low', h: 3.0 },   /* 24 Two-Block Rapi */
        { sh: 'wavy', fd: 'low', h: 3.4 },       /* 25 Two-Block Bertekstur */
        { sh: 'curtain', fd: 'full', h: 3.5 },   /* 26 Bro Flow Pendek */
        { sh: 'waves', fd: 'skin', h: 0.7 },     /* 27 Waves 360 */
        { sh: 'afro', fd: 'mid', h: 5.8 },       /* 28 Afro Pendek Rapi */
        { sh: 'edgar', fd: 'high', h: 2.0 },     /* 29 Edgar Cut */
        { sh: 'crop', fd: 'high', h: 2.6 },      /* 30 Drop Fade */
        { sh: 'razor', fd: 'high', h: 2.8 },     /* 31 Razor Part */
        { sh: 'wavy', fd: 'full', h: 2.6 },      /* 32 Messy Fringe Pendek */
        { sh: 'spiky', fd: 'skin', h: 4.5 },     /* 33 Spiky Fade */
        { sh: 'pomp', fd: 'skin', h: 5.4 },      /* 34 Pompadour Fade */
        { sh: 'quiff', fd: 'skin', h: 4.8 },     /* 35 Quiff Fade */
        { sh: 'sideR', fd: 'full', h: 3.2 },     /* 36 Side Sweep Maskulin */
        { sh: 'quiff', fd: 'high', h: 4.2 },     /* 37 Brush Up Tegas */
        { sh: 'buzz', fd: 'skin', h: 1.0 },      /* 38 Military High & Tight */
        { sh: 'crew', fd: 'skin', h: 1.6 },      /* 39 Skin Fade */
        { sh: 'afro', fd: 'high', h: 3.6 },      /* 40 Temple Fade */
        { sh: 'sideL', fd: 'low', h: 2.0 },      /* 41 Low Fade Klasik */
        { sh: 'crop', fd: 'low', h: 2.2 },       /* 42 Shadow Fade */
        { sh: 'sideR', fd: 'low', h: 2.6 },      /* 43 Classic Taper */
        { sh: 'slick', fd: 'mid', h: 3.2 },      /* 44 Executive Slick */
        { sh: 'razor', fd: 'low', h: 2.5 },      /* 45 Preppy Part */
        { sh: 'edgar', fd: 'mid', h: 1.8 },      /* 46 Sporty Crop */
        { sh: 'kopiah', fd: 'low', h: 1.0 },     /* 47 Kopiah Putih */
        { sh: 'blangkon', fd: 'low', h: 1.0 },   /* 48 Blangkon Jawa */
        { sh: 'kupluk', fd: 'low', h: 1.0 },     /* 49 Topi Kupluk Santai */
        { sh: 'wavy', fd: 'mid', h: 3.0 },       /* 50 Mullet Modern Rapi (+ rambut belakang tengkuk) */
        { sh: 'comma', fd: 'full', h: 3.4 },     /* 51 Comma Hair Korea Tebal */
        { sh: 'quiff', fd: 'mid', h: 5.0 },      /* 52 Textured Quiff Volume */
        { sh: 'curtain', fd: 'low', h: 3.2 },    /* 53 Curtain Two-Block */
        { sh: 'wavy', fd: 'full', h: 3.4 },      /* 54 Messy Wavy Natural */
        { sh: 'twoblock', fd: 'mid', h: 3.2 },   /* 55 Mid Taper Wolf (+ tengkuk) */
        { sh: 'slick', fd: 'low', h: 3.0 },      /* 56 Gentleman Sidepart */
        { sh: 'crop', fd: 'skin', h: 2.4 },      /* 57 Low Drop Fade Crop */
        { sh: 'pomp', fd: 'high', h: 4.8 },      /* 58 Slick Pomp Undercut */
        { sh: 'baseball', fd: 'low', h: 1.0 },   /* 59 Topi Baseball Santai */
        /* 60-75: 16 Model Rambut Cowok & Anak Terbaru P679 */
        { sh: 'babyTuft', fd: 'low', h: 2.2 },   /* 60 Jambul Bayi Imut */
        { sh: 'bowl', fd: 'full', h: 2.4 },      /* 61 Poni Mangkuk Anak */
        { sh: 'curtain', fd: 'low', h: 2.6 },    /* 62 Belah Tengah Anak Rapi */
        { sh: 'comma', fd: 'full', h: 3.0 },     /* 63 K-Pop Soft Comma */
        { sh: 'curtain', fd: 'full', h: 3.4 },   /* 64 Korean Leaf Cut */
        { sh: 'twoblock', fd: 'low', h: 3.2 },   /* 65 Textured Two-Block Airy */
        { sh: 'wavy', fd: 'full', h: 3.0 },      /* 66 Fluffy Fringe Modern */
        { sh: 'curtain', fd: 'mid', h: 2.8 },    /* 67 Low Taper Curtain */
        { sh: 'sideR', fd: 'full', h: 3.0 },     /* 68 Wavy Side Part Elegan */
        { sh: 'bowl', fd: 'mid', h: 2.8 },       /* 69 Mod Cut Eropa */
        { sh: 'sideL', fd: 'low', h: 2.8 },      /* 70 Classic Ivy Sweep */
        { sh: 'wavy', fd: 'low', h: 3.2 },       /* 71 Soft Mullet Korea (+ tengkuk) */
        { sh: 'slick', fd: 'low', h: 2.8 },      /* 72 Slick Mid-Part */
        { sh: 'afro', fd: 'low', h: 4.0 },       /* 73 Curly Top Taper */
        { sh: 'spiky', fd: 'full', h: 3.4 },     /* 74 Spiky Fluffy Boy */
        { sh: 'crop', fd: 'low', h: 2.2 }        /* 75 Clean Gentleman Crop */
      ];
      var bs = BOY_SPEC[idBoyR] || BOY_SPEC[0];
      var bSh = bs.sh, bFd = bs.fd, bH = bs.h + pxBoyGrow * 0.45;
      var sX = bFd === 'skin' ? 12.6 : bFd === 'high' ? 13.0 : bFd === 'mid' ? 13.5 : bFd === 'low' ? 13.9 : 14.3;
      var sY = bFd === 'skin' ? -8.5 : bFd === 'high' ? -6.5 : bFd === 'mid' ? -4.8 : -3.2;
      var topY = -20.8 - bH;
      var isHat = !o.pakaiHelm && (bSh === 'peci' || bSh === 'kopiah' || bSh === 'blangkon' || bSh === 'kupluk' || bSh === 'baseball');
      var hrBoyG = c.createLinearGradient(0, topY, 0, -4);
      hrBoyG.addColorStop(0, wrObj.hex); hrBoyG.addColorStop(1, geserHex(wrObj.hex, -18));
      c.fillStyle = hrBoyG; c.strokeStyle = INK; c.lineWidth = 1.0;

      if (isHat) {
        /* Dasar rambut pendek rapi menempel pas di pelipis sebelum topi/peci */
        c.beginPath();
        c.moveTo(-13.6, -4.5); c.quadraticCurveTo(-13.4, -15, 0, -17); c.quadraticCurveTo(13.4, -15, 13.6, -4.5);
        c.lineTo(12.2, -8.5); c.quadraticCurveTo(0, -10.5, -12.2, -8.5); c.closePath(); c.fill();
        if (bSh === 'peci' || bSh === 'kopiah') {
          _rrAnime(c, -13.4, -23.8, 26.8, 11.2, 2.8, bSh === 'kopiah' ? '#f8fafc' : '#181a1f', INK);
          c.strokeStyle = bSh === 'kopiah' ? 'rgba(15,23,42,0.16)' : 'rgba(255,255,255,0.16)'; c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(-12.2, -14.2); c.lineTo(12.2, -14.2); c.stroke();
        } else if (bSh === 'blangkon') {
          _rrAnime(c, -13.8, -22.2, 27.6, 10.0, 4.8, '#78350f', INK);
          c.fillStyle = '#d97706'; c.fillRect(-13.0, -14.8, 26.0, 2.2);
          c.strokeStyle = '#fde68a'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(-8, -19); c.lineTo(0, -15); c.lineTo(8, -19); c.stroke();
        } else if (bSh === 'kupluk') {
          c.fillStyle = '#334155'; c.strokeStyle = INK; c.lineWidth = 1.0;
          c.beginPath(); c.moveTo(-14.2, -11.5); c.bezierCurveTo(-14.5, -24.5, -7, -25.8, 0, -25.8); c.bezierCurveTo(7, -25.8, 14.5, -24.5, 14.2, -11.5); c.closePath(); c.fill(); c.stroke();
          _rrAnime(c, -14.5, -14.8, 29.0, 4.2, 1.8, '#475569', INK);
        } else {
          /* Topi Baseball Santai dengan visor lengkung nyata! */
          c.fillStyle = '#1e3a8a'; c.strokeStyle = INK; c.lineWidth = 1.0;
          c.beginPath(); c.moveTo(-13.8, -12.0); c.bezierCurveTo(-14.2, -23.5, -7, -24.8, 0, -24.8); c.bezierCurveTo(7, -24.8, 14.2, -23.5, 13.8, -12.0); c.closePath(); c.fill(); c.stroke();
          /* Visor / lidah topi baseball ke kanan-depan */
          c.fillStyle = '#172554';
          c.beginPath(); c.moveTo(-12.5, -12.2); c.quadraticCurveTo(3, -14.5, 18.5, -10.8); c.quadraticCurveTo(6, -8.5, -12.5, -11.2); c.closePath(); c.fill(); c.stroke();
          c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(0, -17.5, 2.0, 0, Math.PI * 2); c.fill();
        }
      } else if (bSh === 'babyTuft') {
        /* Jambul bayi/balita imut lembut + helai poni tipis manis di dahi */
        c.beginPath();
        c.moveTo(-12.6, -8.8); c.quadraticCurveTo(-11.8, -18.5, -3.2, -19.8);
        c.quadraticCurveTo(-5.2, -24.2, 0.6, -23.8); c.quadraticCurveTo(5.6, -23.2, 3.0, -19.5);
        c.quadraticCurveTo(11.8, -18.5, 12.6, -8.8);
        c.quadraticCurveTo(8.5, -11.5, 4.8, -8.5); c.quadraticCurveTo(2.5, -11.8, 0.2, -8.2);
        c.quadraticCurveTo(-2.5, -11.8, -5.2, -8.8); c.quadraticCurveTo(-8.8, -11.5, -12.6, -8.8);
        c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'bowl') {
        /* Poni mangkuk / Mod Cut lembut membingkai wajah anak/remaja */
        c.beginPath();
        c.moveTo(-sX, -2.8); c.bezierCurveTo(-sX - 0.8, -16.5, -8.5, topY, 0, topY);
        c.bezierCurveTo(8.5, topY, sX + 0.8, -16.5, sX, -2.8);
        c.quadraticCurveTo(8.0, -6.2, 3.2, -5.8); c.quadraticCurveTo(0, -6.8, -3.2, -5.8);
        c.quadraticCurveTo(-8.0, -6.2, -sX, -2.8); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'buzz' || bSh === 'waves' || bSh === 'crew') {
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-sX - 0.5, -17.5, -7.2, topY, 0, topY);
        c.bezierCurveTo(7.2, topY, sX + 0.5, -17.5, sX, sY);
        c.lineTo(sX - 1.2, sY - 3.0); c.quadraticCurveTo(0, -12.8, -(sX - 1.2), sY - 3.0); c.closePath(); c.fill(); c.stroke();
        if (bSh === 'waves') {
          c.strokeStyle = wrObj.hi; c.lineWidth = 0.8;
          for (var wv = 0; wv < 3; wv++) { c.beginPath(); c.arc(0, -13 - wv * 2.5, 7.5 - wv * 1.2, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
        }
      } else if (bSh === 'flattop') {
        /* Flat Top kotak tegas proporsional */
        c.beginPath();
        c.moveTo(-sX, sY); c.lineTo(-13.4, topY); c.lineTo(13.4, topY); c.lineTo(sX, sY);
        c.lineTo(sX - 1.2, -10.5); c.quadraticCurveTo(0, -12.0, -(sX - 1.2), -10.5); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'afro') {
        /* Afro pendek keriting berkontur awan bulat rapat */
        c.beginPath();
        c.moveTo(-sX, sY);
        var ptsAf = [[-14.8, -11], [-15.2, -17], [-12.2, -22], [-6.5, topY - 0.5], [0, topY - 1.2], [6.5, topY - 0.5], [12.2, -22], [15.2, -17], [14.8, -11]];
        for (var ai = 0; ai < ptsAf.length; ai++) {
          var p0 = ai === 0 ? [-sX, sY] : ptsAf[ai - 1], p1 = ptsAf[ai];
          c.quadraticCurveTo((p0[0] + p1[0]) * 0.52, (p0[1] + p1[1]) * 0.52 - 1.4, p1[0], p1[1]);
        }
        c.lineTo(sX, sY); c.quadraticCurveTo(0, -11.5, -sX, sY); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'mohawk' || bSh === 'fauxhawk') {
        /* Mohawk / Faux Hawk dengan jambul tengah mencolok & sisi tipis */
        var wM = bSh === 'mohawk' ? 5.2 : 8.5;
        c.beginPath();
        c.moveTo(-sX, sY); c.quadraticCurveTo(-sX, -15, -wM, -19.5);
        c.lineTo(-wM * 0.65, topY + 0.8); c.lineTo(-1.5, topY - 0.8); c.lineTo(0, topY - 1.5); c.lineTo(2.0, topY - 0.5); c.lineTo(wM * 0.65, topY + 0.8);
        c.lineTo(wM, -19.5); c.quadraticCurveTo(sX, -15, sX, sY);
        c.lineTo(sX - 1.2, -10.0); c.quadraticCurveTo(0, -12.6, -(sX - 1.2), -10.0); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'spiky') {
        /* Spiky runcing nyata di puncak kepala */
        c.beginPath();
        c.moveTo(-sX, sY); c.lineTo(-14.2, -15.5); c.lineTo(-11.2, -21.0); c.lineTo(-8.5, -18.5);
        c.lineTo(-5.8, topY + 0.5); c.lineTo(-2.5, -19.8); c.lineTo(0.2, topY - 0.6); c.lineTo(3.2, -19.5);
        c.lineTo(6.4, topY + 0.4); c.lineTo(9.0, -18.8); c.lineTo(11.8, -21.2); c.lineTo(14.2, -15.5);
        c.lineTo(sX, sY); c.lineTo(sX - 1.2, -8.5); c.quadraticCurveTo(0, -11.2, -(sX - 1.2), -8.5); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'pomp' || bSh === 'quiff') {
        /* Pompadour (bulat terangkat ke belakang) / Quiff (terangkat melengkung depan) */
        var shiftP = bSh === 'pomp' ? 2.5 : -2.0;
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-14.8, -14.5, -11.8, topY + 0.5, shiftP, topY - 0.8);
        c.bezierCurveTo(11.8, topY + 0.5, 14.8, -14.5, sX, sY);
        c.lineTo(sX - 1.2, -8.8); c.bezierCurveTo(5.5, -13.2, -5.5, -13.2, -(sX - 1.2), -8.8); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'crop' || bSh === 'edgar') {
        /* French Crop / Edgar — poni horizontal rata tegas di dahi */
        var frY = bSh === 'edgar' ? -8.2 : -9.4;
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-14.2, -17.5, -7.8, topY, 0, topY); c.bezierCurveTo(7.8, topY, 14.2, -17.5, sX, sY);
        c.lineTo(sX - 1.4, frY);
        if (bSh === 'edgar') { c.lineTo(-(sX - 1.4), frY); }
        else { c.lineTo(6, frY - 1.0); c.lineTo(2.5, frY + 0.8); c.lineTo(-1.5, frY - 0.8); c.lineTo(-5.5, frY + 0.6); c.lineTo(-(sX - 1.4), frY); }
        c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'comma') {
        /* Comma Hair Korea: poni melengkung ke dalam seperti tanda koma! */
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-14.8, -16.5, -8.2, topY, 0, topY); c.bezierCurveTo(8.2, topY, 14.8, -16.5, sX, sY);
        c.lineTo(sX - 1.4, -5.8); c.quadraticCurveTo(9.2, -4.0, 4.8, -8.2); c.quadraticCurveTo(2.0, -12.5, -0.5, -13.8);
        c.bezierCurveTo(-2.5, -9.0, -5.2, -4.6, -1.8, -4.0); /* lengkungan koma ke dalam */
        c.quadraticCurveTo(-8.8, -4.6, -(sX - 1.4), -5.8); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'curtain' || bSh === 'twoblock') {
        /* Curtain / Two-Block belah tengah berbentuk M membingkai pelipis */
        var drp = bSh === 'curtain' ? -4.2 : -6.2;
        c.beginPath();
        c.moveTo(-sX, sY + 1.2); c.bezierCurveTo(-15.0, -15.5, -8.8, topY, 0, topY); c.bezierCurveTo(8.8, topY, 15.0, -15.5, sX, sY + 1.2);
        c.lineTo(sX - 1.2, drp); c.quadraticCurveTo(6.8, drp - 1.2, 1.6, -11.5); c.lineTo(0, -14.2); c.lineTo(-1.6, -11.5);
        c.quadraticCurveTo(-6.8, drp - 1.2, -(sX - 1.2), drp); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'wavy') {
        /* Messy Wavy / Textured Crop berombak jatuh ke dahi */
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-15.0, -16.5, -8.5, topY, 0, topY - 0.5); c.bezierCurveTo(8.5, topY, 15.0, -16.5, sX, sY);
        c.lineTo(10.5, -6.5); c.lineTo(7.2, -9.2); c.lineTo(3.8, -5.2); c.lineTo(0.2, -8.8);
        c.lineTo(-3.4, -5.0); c.lineTo(-7.2, -8.8); c.lineTo(-10.8, -6.2); c.closePath(); c.fill(); c.stroke();
      } else if (bSh === 'slick') {
        /* Slick Back klimis rapi disisir ke belakang */
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-14.2, -16.5, -8.0, topY, 0, topY); c.bezierCurveTo(8.0, topY, 14.2, -16.5, sX, sY);
        c.lineTo(sX - 1.2, -10.5); c.quadraticCurveTo(6.5, -13.8, 0, -12.6); c.quadraticCurveTo(-6.5, -13.8, -(sX - 1.2), -10.5); c.closePath(); c.fill(); c.stroke();
      } else {
        /* Side Part Rapi (kiri/kanan), Undercut, Razor Part */
        var sdDir = (bSh === 'sideL' || bSh === 'undercut') ? -1 : 1;
        c.beginPath();
        c.moveTo(-sX, sY); c.bezierCurveTo(-14.6, -16.5, -8.5, topY, 0, topY); c.bezierCurveTo(8.5, topY, 14.6, -16.5, sX, sY);
        c.lineTo(sX - 1.2, -7.2);
        if (sdDir > 0) {
          c.quadraticCurveTo(6.0, -10.5, -3.5, -6.8); c.lineTo(-6.2, -12.5); c.quadraticCurveTo(-9.5, -10.0, -(sX - 1.2), -7.2);
        } else {
          c.quadraticCurveTo(9.5, -10.0, 6.2, -12.5); c.lineTo(3.5, -6.8); c.quadraticCurveTo(-6.0, -10.5, -(sX - 1.2), -7.2);
        }
        c.closePath(); c.fill(); c.stroke();
        if (bSh === 'razor') {
          c.strokeStyle = klObj.mid; c.lineWidth = 1.15;
          c.beginPath(); c.moveTo(-6.5, -13.0); c.lineTo(-9.5, -17.8); c.stroke();
        }
      }
      if (!isHat) {
        _teksturRambut(c, wrObj, 'depan');
        if (wrObj.uban === 1) {
          c.strokeStyle = 'rgba(226,232,240,0.68)'; c.lineWidth = 1.0;
          c.beginPath(); c.moveTo(-sX + 0.5, -5.5); c.lineTo(-sX + 1.2, -1.5); c.moveTo(sX - 0.5, -5.5); c.lineTo(sX - 1.2, -1.5); c.stroke();
        }
        c.strokeStyle = wrObj.hi; c.lineWidth = 1.05; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-6.5, topY + 4.5); c.quadraticCurveTo(0, topY + 2.2, 6.5, topY + 4.8); c.stroke();
      }
    } else if (isHijab) {
      /* P252 (Poin 2 & 5): 12 Model Hijab Proporsional dengan lipatan, pet, bros, pita, turban, plisket, syar'i & niqab! */
      var colHj = (hijabObj && hijabObj.hex) || customTopCol || '#0f766e';
      var colHjSh = (hijabObj && hijabObj.bayang) || 'rgba(0,0,0,0.22)';
      c.save();
      c.fillStyle = colHj; c.strokeStyle = INK; c.lineWidth = 1.05;
      if (hijabSub === 4) {
        c.beginPath();
        c.moveTo(-14.6, -2); c.bezierCurveTo(-15.2, -20.5, -7.8, -23.2, 0, -23.2); c.bezierCurveTo(7.8, -23.2, 15.2, -20.5, 14.6, -2);
        c.quadraticCurveTo(7.5, -10.5, 0, -12.5); c.quadraticCurveTo(-7.5, -10.5, -14.6, -2); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = colHjSh; c.beginPath(); c.ellipse(0, -15.2, 3.8, 2.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      } else {
        var dropY = hijabSub === 2 || hijabSub === 10 ? 25 : hijabSub === 5 || hijabSub === 8 ? 20 : hijabSub === 7 ? 12 : 15;
        var sideW = hijabSub === 2 || hijabSub === 10 ? 17.8 : hijabSub === 7 ? 14.4 : 15.8;
        c.beginPath();
        c.moveTo(-sideW, 2); c.bezierCurveTo(-sideW - 0.6, -20.5, -8.0, -23.0, 0, -23.0); c.bezierCurveTo(8.0, -23.0, sideW + 0.6, -20.5, sideW, 2);
        c.lineTo(sideW - 1.2, dropY); c.quadraticCurveTo(0, dropY + 4.5, -(sideW - 1.2), dropY); c.closePath();
        c.moveTo(11.8, -1); c.ellipse(0, -1, 11.8, 13.4, 0, 0, Math.PI * 2, true);
        c.fill('evenodd');
        c.beginPath();
        c.moveTo(-sideW, 2); c.bezierCurveTo(-sideW - 0.6, -20.5, -8.0, -23.0, 0, -23.0); c.bezierCurveTo(8.0, -23.0, sideW + 0.6, -20.5, sideW, 2);
        c.lineTo(sideW - 1.2, dropY); c.quadraticCurveTo(0, dropY + 4.5, -(sideW - 1.2), dropY); c.closePath(); c.stroke();
        c.strokeStyle = colHjSh; c.lineWidth = 1.3;
        c.beginPath(); c.arc(0, -1, 12.0, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        if (hijabSub === 0) {
          c.fillStyle = colHj; c.strokeStyle = colHjSh; c.lineWidth = 0.95;
          c.beginPath(); c.moveTo(-6, 12.5); c.quadraticCurveTo(4, 15.5, 13, 22); c.lineTo(16.5, 20.5); c.quadraticCurveTo(8, 12.5, 0, 10.5); c.closePath(); c.fill(); c.stroke();
        } else if (hijabSub === 3) {
          c.strokeStyle = colHjSh; c.lineWidth = 1.8;
          c.beginPath(); c.arc(0, -2.5, 13.2, Math.PI * 1.16, Math.PI * 1.84); c.stroke();
        } else if (hijabSub === 5) {
          c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.0;
          c.beginPath(); c.moveTo(-13, 14); c.quadraticCurveTo(0, 19.5, 13, 14); c.moveTo(-12, 18); c.quadraticCurveTo(0, 23.5, 12, 18); c.stroke();
        } else if (hijabSub === 6) {
          c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.6;
          c.beginPath(); c.arc(-4.5, -13.5, 6.2, Math.PI * 1.2, Math.PI * 1.6); c.stroke();
          c.fillStyle = '#facc15'; c.strokeStyle = '#92400e'; c.lineWidth = 0.75;
          c.beginPath(); c.arc(6.5, 13.0, 2.1, 0, Math.PI * 2); c.fill(); c.stroke();
        } else if (hijabSub === 9) {
          c.strokeStyle = colHjSh; c.lineWidth = 0.65;
          for (var pl = -10; pl <= 10; pl += 3.4) { c.beginPath(); c.moveTo(pl, 12.5); c.lineTo(pl * 1.04, dropY + 1); c.stroke(); }
        } else if (hijabSub === 10) {
          c.fillStyle = colHjSh; c.strokeStyle = INK; c.lineWidth = 0.85;
          c.beginPath(); c.moveTo(-11.8, 2.5); c.quadraticCurveTo(0, 3.8, 11.8, 2.5); c.lineTo(11.0, 14.0); c.quadraticCurveTo(0, 16.8, -11.0, 14.0); c.closePath(); c.fill(); c.stroke();
        } else if (hijabSub === 11) {
          c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.75;
          c.beginPath(); c.ellipse(-12.5, 8.5, 2.9, 1.8, -0.4, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(-9.8, 10.8, 2.9, 1.8, 0.5, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.arc(-11.2, 9.6, 1.2, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
    } else if (spC) {
      /* P252 (Poin 5 & 8): Rambut Depan Cewek Proporsional Ketat Mengikuti Kepala + 12 Tipe Poni & Side-Locks Unik! */
      var sideBaseL = spC.side === 'short' ? 1.5 : spC.side === 'cheek' ? 6.5 : spC.side === 'chin' ? 11.5 : spC.side === 'hime' ? 10.5 : spC.side === 'asym' ? 5.5 : 14.5;
      var sideBaseR = spC.side === 'asym' ? 14.5 : sideBaseL;
      var sideEx = Math.min(8, pxGrow * 0.25);
      var poniEx = Math.min(2.0, pxGrow * 0.07);
      var crW = spC.back === 'pixie' ? 14.8 : (spC.back === 'curl' || spC.back === 'wave' ? 15.8 : 15.2);
      var crTop = spC.bangs === 'fluffy' ? -23.6 : spC.back === 'pixie' ? -22.2 : -22.8;
      var hrDepG = c.createLinearGradient(0, crTop, 0, 14);
      hrDepG.addColorStop(0, wrObj.hex); hrDepG.addColorStop(0.72, wrObj.hex); hrDepG.addColorStop(1, geserHex(wrObj.hex, -18));
      c.fillStyle = hrDepG; c.strokeStyle = INK; c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(-crW, -1);
      c.bezierCurveTo(-crW - 0.6, -19.5, -7.8, crTop, 0, crTop);
      c.bezierCurveTo(7.8, crTop, crW + 0.6, -19.5, crW, -1);
      /* Side lock kanan */
      if (spC.side === 'hime') {
        c.lineTo(crW - 0.3, sideBaseR); c.lineTo(11.6, sideBaseR); c.lineTo(11.6, -4.5);
      } else {
        c.quadraticCurveTo(crW + 0.4, 4 + sideBaseR * 0.3, 13.6, sideBaseR + sideEx * 0.4);
        c.quadraticCurveTo(12.2, 3.5 + sideBaseR * 0.2, 11.6, -4.5 + poniEx * 0.4);
      }
      /* 12 Gaya Poni / Bangs Berbeda Nyata */
      if (spC.bangs === 'center' || spC.bangs === 'curtain' || spC.bangs === 'butterfly') {
        var cDip = spC.bangs === 'butterfly' ? -2.2 : spC.bangs === 'curtain' ? -3.4 : -5.5;
        c.quadraticCurveTo(6.2, cDip + poniEx, 1.4, -10.5); c.lineTo(0, -14.2); c.lineTo(-1.4, -10.5);
        c.quadraticCurveTo(-6.2, cDip + poniEx, -11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'sleek') {
        c.quadraticCurveTo(6.0, -9.8, 0.8, -13.6); c.lineTo(0, -15.2); c.lineTo(-0.8, -13.6);
        c.quadraticCurveTo(-6.0, -9.8, -11.6, -4.5);
      } else if (spC.bangs === 'sideR') {
        c.quadraticCurveTo(5.5, -4.0 + poniEx, -4.5, -7.5 + poniEx); c.lineTo(-7.2, -12.2);
        c.quadraticCurveTo(-9.8, -7.5, -11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'sideL') {
        c.quadraticCurveTo(9.8, -7.5, 7.2, -12.2); c.lineTo(4.5, -7.5 + poniEx);
        c.quadraticCurveTo(-5.5, -4.0 + poniEx, -11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'blunt' || spC.bangs === 'hime') {
        /* Poni rata horizontal klasik */
        c.lineTo(9.5, -4.6 + poniEx); c.lineTo(-9.5, -4.6 + poniEx); c.lineTo(-11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'arched') {
        c.quadraticCurveTo(0, -7.4 + poniEx, -11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'wispy') {
        /* Poni tipis Korea (celah dahi terlihat jelas!) */
        c.lineTo(8.5, -8.5); c.lineTo(5.5, -4.2 + poniEx); c.lineTo(3.2, -9.8);
        c.lineTo(0.3, -4.0 + poniEx); c.lineTo(-2.6, -9.8); c.lineTo(-5.5, -4.2 + poniEx);
        c.lineTo(-8.5, -8.5); c.lineTo(-11.6, -4.5 + poniEx * 0.4);
      } else if (spC.bangs === 'short' || spC.bangs === 'shaggy') {
        /* Pixie / Tomboy choppy bangs */
        c.lineTo(8.5, -7.2); c.lineTo(5.5, -10.2); c.lineTo(2.4, -6.5); c.lineTo(-0.5, -10.5);
        c.lineTo(-3.8, -6.8); c.lineTo(-7.5, -9.8); c.lineTo(-11.6, -5.5);
      } else {
        /* Fluffy soft curls bangs */
        c.quadraticCurveTo(7.0, -3.5 + poniEx, 3.6, -6.2); c.quadraticCurveTo(0, -3.0 + poniEx, -3.6, -6.2);
        c.quadraticCurveTo(-7.0, -3.5 + poniEx, -11.6, -4.5 + poniEx * 0.4);
      }
      /* Side lock kiri */
      if (spC.side === 'hime') {
        c.lineTo(-11.6, sideBaseL); c.lineTo(-(crW - 0.3), sideBaseL);
      } else {
        c.quadraticCurveTo(-12.2, 3.5 + sideBaseL * 0.2, -13.6, sideBaseL + sideEx * 0.4);
        c.quadraticCurveTo(-crW - 0.4, 4 + sideBaseL * 0.3, -crW, -1);
      }
      c.closePath(); c.fill(); c.stroke(); _teksturRambut(c, wrObj, 'depan');
      /* Aksesori khas: Kepang Mahkota (44, 63) & Pita Samping (14) */
      if (spC.ex === 'braidCrown') {
        c.fillStyle = geserHex(wrObj.hex, 18); c.strokeStyle = INK; c.lineWidth = 0.75;
        for (var bc = -9; bc <= 9; bc += 3.6) {
          c.beginPath(); c.ellipse(bc, -17.5 + Math.abs(bc) * 0.22, 2.1, 1.5, bc * 0.04, 0, Math.PI * 2); c.fill(); c.stroke();
        }
      } else if (spC.ex === 'ribbonSide') {
        c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.75;
        c.beginPath(); c.ellipse(11.5, -12.5, 2.8, 1.6, -0.35, 0, Math.PI * 2); c.ellipse(13.8, -10.5, 2.8, 1.6, 0.55, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(12.6, -11.5, 1.2, 0, Math.PI * 2); c.fill();
      }
      if (wrObj.uban === 1) {
        c.strokeStyle = 'rgba(226,232,240,0.68)'; c.lineWidth = 1.0;
        c.beginPath(); c.moveTo(-13.6, -5); c.lineTo(-12.6, 4); c.moveTo(13.6, -5); c.lineTo(12.6, 4); c.stroke();
      }
      if (detailWajah === 'jepit_rambut' && !isHijab) {
        c.save(); c.translate(9.2, -10.5); c.rotate(0.28);
        _rrAnime(c, -3.2, -1.1, 6.4, 2.2, 1.0, '#fb7185', '#9f1239');
        c.fillStyle = '#fef08a'; c.beginPath(); c.arc(1.5, 0, 0.75, 0, Math.PI * 2); c.fill();
        c.restore();
      } else if (detailWajah === 'bando_pita' && !isHijab) {
        c.save();
        c.strokeStyle = '#f43f5e'; c.lineWidth = 2.0;
        c.beginPath(); c.arc(0, -4.5, 14.2, Math.PI * 1.14, Math.PI * 1.86); c.stroke();
        c.fillStyle = '#fb7185'; c.strokeStyle = INK; c.lineWidth = 0.75;
        c.beginPath(); c.ellipse(-3.6, -19.2, 3.6, 2.1, -0.25, 0, Math.PI * 2); c.ellipse(3.6, -19.2, 3.6, 2.1, 0.25, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(0, -19.0, 1.5, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      c.strokeStyle = wrObj.hi; c.lineWidth = 1.25; c.lineCap = 'round';
      c.beginPath(); c.arc(-4.4, -13.2, 5.4, Math.PI * 1.18, Math.PI * 1.54); c.stroke();
      c.beginPath(); c.arc(4.4, -13.2, 5.4, Math.PI * 1.46, Math.PI * 1.82); c.stroke();
    }
    c.restore();
    c.restore();

    if (o.label) {
      var yLblH = y - (Math.abs(headY) + 35 * headScale) * sk - bob;
      c.save();
      c.font = '800 10.5px "Nunito", system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var twL = Math.min(118, (c.measureText ? c.measureText(o.label).width : o.label.length * 6) + 14);
      _rrAnime(c, x - twL / 2, yLblH - 8.5, twL, 17, 8.5, 'rgba(14,18,24,0.78)');
      c.fillStyle = '#fef3c7'; c.fillText(o.label, x, yLblH + 0.5);
      c.restore();
    }
  }

  function gambarKarakterPreview(canvasEl, gender, tp, now, opts) {
    if (!canvasEl || !canvasEl.getContext) return;
    opts = opts || {};
    var c = canvasEl.getContext('2d');
    var pw = canvasEl.width, ph = canvasEl.height;
    c.clearRect(0, 0, pw, ph);
    var bg = c.createLinearGradient(0, 0, 0, ph);
    bg.addColorStop(0, '#f7e9d4'); bg.addColorStop(0.65, '#e8cfa9'); bg.addColorStop(1, '#c8925a');
    c.fillStyle = bg; c.fillRect(0, 0, pw, ph);
    var uPrev = _parseUsiaAman(opts.usia != null ? opts.usia : (tp && tp.usia != null ? tp.usia : 24), 24);
    var headYPrev = _headYUntukUsia(uPrev);
    if (opts.zoom) {
      var skZ = 2.05;
      var yZ = (ph * 0.56) - headYPrev * (skZ * 0.64);
      gambarKarakterAnime(c, pw * 0.5, yZ, gender, now || Date.now(), { skala: skZ, tampilan: tp || {}, usia: uPrev, ekspresi: opts.ekspresi || '', tanpaKedip: !!opts.tanpaKedip });
    } else {
      gambarKarakterAnime(c, pw * 0.5, ph * 0.94, gender, now || Date.now(), { skala: 1.08, tampilan: tp || {}, usia: uPrev, ekspresi: opts.ekspresi || '', tanpaKedip: !!opts.tanpaKedip });
    }
  }

  /* P254 + P679: Render Foto Profil DataURL 100% Identik dengan Avatar Utama (mendukung usia 0..95 secara presisi!) */
  var _potretCv = null, _potretCtx = null, _potretCache = {}, _potretKeys = [];
  function renderPotretDataUrl(gender, tp, opts) {
    opts = opts || {};
    var gnd = gender === 'cowok' ? 'cowok' : 'cewek';
    var tpUse = tampilanPakai(tp, opts.nama || '', gnd, !!opts.isAnak);
    var uUse = _parseUsiaAman(opts.usia != null ? opts.usia : (tpUse && tpUse.usia != null ? tpUse.usia : 24), 24);
    var bj = opts.baju || (tpUse && (tpUse.warnaBaju || tpUse.baju)) || '';
    var key = gnd + '|' + _faseDariUsia(uUse) + '|' + uUse + '|' + bj + '|' + [
      tpUse.kulit || '', tpUse.kulitHex || '', tpUse.rambut != null ? tpUse.rambut : '',
      tpUse.warnaRambut || '', tpUse.rambutHex || '', tpUse.warnaHijab || '',
      tpUse.warnaMata || '', tpUse.mataHex || '', tpUse.bentukWajah || '', tpUse.detailWajah || '',
      tpUse.aksesori || '', tpUse.mata != null ? tpUse.mata : '', tpUse.alis != null ? tpUse.alis : '',
      tpUse.hidung != null ? tpUse.hidung : '', tpUse.mulut != null ? tpUse.mulut : '',
      tpUse.tubuh || '', tpUse.atasan || '', tpUse.ekstraCm || 0, opts.ekspresi || ''
    ].join(',');
    if (_potretCache[key]) return _potretCache[key];
    if (!_potretCv && typeof document !== 'undefined') {
      _potretCv = document.createElement('canvas');
      _potretCv.width = 112;
      _potretCv.height = 112;
      _potretCtx = _potretCv.getContext('2d');
    }
    if (!_potretCtx) return '';
    var pc = _potretCtx;
    pc.clearRect(0, 0, 112, 112);
    var bgP = pc.createLinearGradient(0, 0, 0, 112);
    if (gnd === 'cowok') { bgP.addColorStop(0, '#e8f1f8'); bgP.addColorStop(1, '#c3d9ec'); }
    else { bgP.addColorStop(0, '#fdf2f8'); bgP.addColorStop(1, '#f4cde3'); }
    pc.fillStyle = bgP; pc.fillRect(0, 0, 112, 112);
    var skP = 2.42;
    var yPort = 59 - _headYUntukUsia(uUse) * (skP * 0.64);
    gambarKarakterAnime(pc, 56, yPort, gnd, 1000, {
      skala: skP,
      tampilan: tpUse,
      usia: uUse,
      baju: bj || undefined,
      ekspresi: opts.ekspresi || '',
      tanpaKedip: true
    });
    var url = '';
    try { url = _potretCv.toDataURL('image/png'); } catch (eP) { url = ''; }
    if (url) {
      _potretCache[key] = url;
      _potretKeys.push(key);
      if (_potretKeys.length > 260) {
        var oldK = _potretKeys.shift();
        delete _potretCache[oldK];
      }
    }
    return url;
  }
  function clearPotretCache() {
    _potretCache = {};
    _potretKeys = [];
    _charSpriteCache = {};
    _charSpriteKeys = [];
    _kepalaSpriteCache = {};
    _kepalaSpriteKeys = [];
  }

  function _gambarKarakterRumahLegacy(x, y, gender, t, o) {
    var sk = o.skala || 1, cewek = gender === 'cewek';
    var sedangJalan = !!o.jalan;
    var ayunKaki = sedangJalan ? Math.sin(t / 140) * 6 : 0;
    var bob = sedangJalan ? Math.abs(Math.sin(t / 140)) * 2.2 : Math.sin(t / 520 + x * 0.1) * 1.1;
    var baju = o.baju || (cewek ? '#c85a7c' : '#1f7a72');
    var celana = o.celana || (cewek ? '#2f3d4c' : '#263340');
    var tp = tampilanPakai(o.tampilan, o.label, gender, sk < 0.72);
    var kulit = tp.kulitHex || '#fdeee4';
    var berhijab = cewek && tp.rambut === 'hijab';

    cx.save();
    cx.translate(x, y);
    cx.scale(sk, sk);
    /* bayangan pijakan lantai */
    cx.fillStyle = 'rgba(0,0,0,.20)';
    cx.beginPath(); cx.ellipse(0, 1, 17, 4.5, 0, 0, Math.PI * 2); cx.fill();
    cx.translate(0, -bob);

    var tKaki = cewek ? 58 : 62;
    var tBadan = cewek ? 45 : 49;
    var yPinggang = -tKaki;
    var yBahu = yPinggang - tBadan;

    /* sepatu & kaki proporsional */
    kotakBulat(-9.5 + ayunKaki * 0.5, -6, 8.5, 6.5, 2.8, '#1e242b');
    kotakBulat(1 - ayunKaki * 0.5, -6, 8.5, 6.5, 2.8, '#1e242b');
    /* tungkai celana panjang / rok panjang */
    if (berhijab) {
      cx.fillStyle = celana;
      cx.beginPath(); cx.moveTo(-11, yPinggang); cx.lineTo(11, yPinggang); cx.lineTo(14, -5); cx.lineTo(-14, -5); cx.closePath(); cx.fill();
    } else {
      cx.fillStyle = celana;
      cx.beginPath(); cx.moveTo(-10.5, yPinggang); cx.lineTo(-1, yPinggang); cx.lineTo(-1.8 + ayunKaki * 0.45, -5); cx.lineTo(-9 + ayunKaki * 0.45, -5); cx.closePath(); cx.fill();
      cx.beginPath(); cx.moveTo(1, yPinggang); cx.lineTo(10.5, yPinggang); cx.lineTo(9 - ayunKaki * 0.45, -5); cx.lineTo(1.8 - ayunKaki * 0.45, -5); cx.closePath(); cx.fill();
    }

    /* lengan kiri & kanan proporsional + telapak tangan sesuai warna kulit */
    var lBahu = cewek ? 13.5 : 15.5;
    var pLengan = cewek ? 39 : 42;
    cx.strokeStyle = baju; cx.lineWidth = cewek ? 6.2 : 7; cx.lineCap = 'round';
    cx.beginPath();
    cx.moveTo(-lBahu, yBahu + 5); cx.quadraticCurveTo(-lBahu - 3, yBahu + pLengan * 0.55, -lBahu - 1 - ayunKaki * 0.4, yBahu + pLengan);
    cx.moveTo(lBahu, yBahu + 5); cx.quadraticCurveTo(lBahu + 3, yBahu + pLengan * 0.55, lBahu + 1 + ayunKaki * 0.4, yBahu + pLengan);
    cx.stroke();
    bulat(-lBahu - 1 - ayunKaki * 0.4, yBahu + pLengan + 2, 3.2, kulit);
    bulat(lBahu + 1 + ayunKaki * 0.4, yBahu + pLengan + 2, 3.2, kulit);

    /* torso (bahu tegap cowok / siluet anggun cewek) dengan shading 3D halus (tidak datar seperti kertas) */
    var grBaju = cx.createLinearGradient(-15, yBahu, 15, yPinggang);
    grBaju.addColorStop(0, geserHex(baju, 24));
    grBaju.addColorStop(0.55, baju);
    grBaju.addColorStop(1, geserHex(baju, -34));
    cx.fillStyle = grBaju;
    cx.beginPath();
    if (cewek) {
      cx.moveTo(-13.5, yBahu + 2);
      cx.quadraticCurveTo(0, yBahu - 3, 13.5, yBahu + 2);
      cx.lineTo(11, yBahu + tBadan * 0.55);
      cx.lineTo(13, yPinggang + 3);
      cx.lineTo(-13, yPinggang + 3);
      cx.lineTo(-11, yBahu + tBadan * 0.55);
    } else {
      cx.moveTo(-15.5, yBahu + 2);
      cx.quadraticCurveTo(0, yBahu - 3, 15.5, yBahu + 2);
      cx.lineTo(12, yPinggang + 2);
      cx.lineTo(-12, yPinggang + 2);
    }
    cx.closePath(); cx.fill();
    cx.strokeStyle = 'rgba(15,23,42,0.18)'; cx.lineWidth = 0.9; cx.stroke();
    /* kerah baju / detail jaket */
    if (!berhijab) {
      cx.fillStyle = kulit;
      cx.beginPath(); cx.moveTo(-4.5, yBahu); cx.lineTo(0, yBahu + 6.5); cx.lineTo(4.5, yBahu); cx.closePath(); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(-5.5, yBahu + 0.5); cx.lineTo(0, yBahu + 7.5); cx.lineTo(5.5, yBahu + 0.5); cx.stroke();
    } else {
      /* kerudung menutup dada secara sopan & rapi */
      cx.fillStyle = baju;
      cx.beginPath(); cx.moveTo(-12, yBahu + 1); cx.quadraticCurveTo(0, yBahu + 18, 12, yBahu + 1); cx.closePath(); cx.fill();
    }
    /* P473: perut membesar bertahap mulai bulan ke-4 (hamilBln = usia kandungan dalam bulan; tanpa nilai = 6 bulan) */
    var hBln = o.hamilBln != null ? o.hamilBln : (o.hamil ? 6 : 0);
    if (hBln >= 4) {
      var hk = Math.min(5.4, hBln - 3), hpy = yPinggang - 8;
      cx.fillStyle = baju;
      cx.beginPath(); cx.ellipse(1.5, hpy - hk * 0.3, 11.5 + hk * 1.0, 3.6 + hk * 1.15, 0, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = 'rgba(15,23,42,0.16)'; cx.lineWidth = 0.9; cx.stroke();
      cx.strokeStyle = 'rgba(255,255,255,0.28)'; cx.lineWidth = 1.1;
      cx.beginPath(); cx.arc(1.5, hpy - hk * 0.3, 7 + hk * 0.8, 0.25 * Math.PI, 0.75 * Math.PI); cx.stroke();
    }

    /* kepala sama persis dengan foto profil! */
    var rKep = cewek ? 12.2 : 12.8;
    var yKep = yBahu - rKep - 1.5;
    gambarKepalaPotret(0, yKep, rKep, gender, tp, { baju: baju, nama: o.label });

    if (o.label) {
      var yLbl = yKep - rKep - (tp.rambut === 'peci' ? 14 : 10);
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center';
      var wL = cx.measureText(o.label).width + 10;
      kotakBulat(-wL / 2, yLbl - 8, wL, 14, 7, 'rgba(251,250,246,.86)');
      cx.fillStyle = '#1d2b33'; cx.fillText(o.label, 0, yLbl + 2.5);
    }
    cx.restore();
  }
  /* kepala profil samping tampan/cantik untuk adegan ciuman bibir & foreplay romantis (arah: 1 = hadap kanan, -1 = hadap kiri) */
  function gambarKepalaProfil(x, y, r, gender, tp, arah, opts) {
    opts = opts || {};
    var cewek = gender === 'cewek';
    var T = tampilanPakai(tp, '', gender, false);
    var kulit = T.kulitHex || '#fdeee4', bayang = T.kulitBayang || '#ecd2c2';
    var rambut = T.rambutHex || '#1c1817', kilau = T.rambutKilau || '#3e3533';
    var gayaR = T.rambut || (cewek ? 'panjang' : 'rapi');
    var baju = opts.baju || (cewek ? '#c85a7c' : '#1f7a72');
    var s = r / 14;
    cx.save();
    cx.translate(x, y);
    if (opts.rot) cx.rotate(opts.rot);
    if (arah < 0) cx.scale(-1, 1);

    /* rambut belakang (mengalir ke belakang kepala) */
    if (cewek) {
      if (gayaR === 'hijab') {
        cx.fillStyle = baju;
        cx.beginPath();
        cx.arc(-2 * s, -1 * s, 15.5 * s, Math.PI * 0.55, Math.PI * 1.92);
        cx.quadraticCurveTo(6 * s, 15 * s, -4 * s, 24 * s);
        cx.lineTo(-18 * s, 24 * s);
        cx.quadraticCurveTo(-20 * s, 8 * s, -16 * s, -2 * s);
        cx.closePath(); cx.fill();
      } else if (gayaR === 'kuncir') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.moveTo(-12 * s, -4 * s); cx.quadraticCurveTo(-26 * s, -2 * s, -24 * s, 16 * s);
        cx.quadraticCurveTo(-18 * s, 10 * s, -12 * s, 3 * s); cx.closePath(); cx.fill();
        bulat(-12.5 * s, -3 * s, 2.5 * s, '#f2a516');
      } else if (gayaR === 'bob') {
        cx.fillStyle = rambut;
        cx.beginPath(); cx.arc(-2 * s, -2 * s, 14.5 * s, Math.PI * 0.6, Math.PI * 1.9);
        cx.quadraticCurveTo(-17 * s, 10 * s, -12 * s, 16 * s); cx.lineTo(-2 * s, 14 * s); cx.closePath(); cx.fill();
      } else {
        /* rambut panjang / bergelombang */
        cx.fillStyle = rambut;
        cx.beginPath(); cx.arc(-2 * s, -2 * s, 14.8 * s, Math.PI * 0.55, Math.PI * 1.92);
        cx.quadraticCurveTo(-21 * s, 12 * s, -16 * s, 28 * s);
        cx.lineTo(-4 * s, 24 * s); cx.closePath(); cx.fill();
      }
    } else if (gayaR === 'gondrong') {
      cx.fillStyle = rambut;
      cx.beginPath(); cx.arc(-2 * s, -2 * s, 14.2 * s, Math.PI * 0.65, Math.PI * 1.9);
      cx.quadraticCurveTo(-18 * s, 12 * s, -13 * s, 20 * s); cx.lineTo(-4 * s, 16 * s); cx.closePath(); cx.fill();
    }

    /* leher anatomis */
    kotakBulat(-7.5 * s, 9.5 * s, 9.5 * s, 11 * s, 4 * s, bayang);

    /* kontur kepala & profil wajah samping (dahi, hidung, bibir atas-bawah, dagu, rahang) */
    cx.fillStyle = kulit;
    cx.beginPath();
    cx.moveTo(-11 * s, -2 * s);
    cx.bezierCurveTo(-11 * s, -12.5 * s, -3 * s, -14.5 * s, 4.5 * s, -13 * s);
    cx.quadraticCurveTo(10.5 * s, -11 * s, 11.2 * s, -4.5 * s); /* dahi */
    cx.lineTo(14.2 * s, 0.2 * s); /* ujung hidung */
    cx.quadraticCurveTo(14.4 * s, 1.8 * s, 11.8 * s, 2.2 * s); /* bawah hidung */
    cx.lineTo(13.2 * s, 4.2 * s); /* bibir atas */
    cx.lineTo(11.6 * s, 5.2 * s); /* celah bibir */
    cx.lineTo(12.8 * s, 6.8 * s); /* bibir bawah */
    cx.quadraticCurveTo(11.4 * s, 10.8 * s, 7.2 * s, 12.2 * s); /* dagu */
    cx.quadraticCurveTo(-1 * s, 13.4 * s, -7.5 * s, 9.5 * s); /* rahang */
    cx.quadraticCurveTo(-11.2 * s, 5.5 * s, -11 * s, -2 * s);
    cx.closePath(); cx.fill();

    /* rona pipi & warna bibir lembut */
    cx.fillStyle = cewek ? 'rgba(235,105,130,.38)' : 'rgba(225,115,120,.22)';
    cx.beginPath(); cx.ellipse(5.5 * s, 3.2 * s, 3.6 * s, 2.1 * s, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = cewek ? '#d95b7a' : '#c46a6a';
    cx.beginPath(); cx.ellipse(12.2 * s, 5.3 * s, 1.5 * s, 2.0 * s, 0.1, 0, Math.PI * 2); cx.fill();

    /* alis & mata terpejam lembut dengan bulu mata */
    cx.strokeStyle = rambut; cx.lineWidth = (cewek ? 1.1 : 1.5) * s; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(4.2 * s, -4.8 * s); cx.quadraticCurveTo(7.8 * s, -6.2 * s, 10.4 * s, -4.4 * s); cx.stroke();
    cx.strokeStyle = '#241816'; cx.lineWidth = (cewek ? 1.4 : 1.3) * s;
    cx.beginPath(); cx.moveTo(4.6 * s, -1.8 * s); cx.quadraticCurveTo(7.6 * s, 0.2 * s, 10.2 * s, -1.4 * s); cx.stroke();
    if (cewek) {
      cx.lineWidth = 1.0 * s;
      cx.beginPath(); cx.moveTo(9.8 * s, -1.3 * s); cx.lineTo(11.4 * s, -2.3 * s); cx.stroke();
    }

    /* telinga (kecuali hijab) */
    if (gayaR !== 'hijab') {
      bulat(-4.5 * s, 1.8 * s, 2.6 * s, kulit);
      cx.strokeStyle = bayang; cx.lineWidth = 0.9 * s;
      cx.beginPath(); cx.arc(-4.5 * s, 1.8 * s, 1.3 * s, -0.8, 1.5); cx.stroke();
    }

    /* rambut atas & poni depan */
    if (gayaR === 'hijab') {
      cx.strokeStyle = baju; cx.lineWidth = 3.2 * s;
      cx.beginPath(); cx.arc(-1.5 * s, -1 * s, 13.5 * s, Math.PI * 0.52, Math.PI * 1.82); cx.stroke();
      cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1.1 * s;
      cx.beginPath(); cx.arc(-1.5 * s, -1 * s, 12.2 * s, Math.PI * 0.8, Math.PI * 1.65); cx.stroke();
    } else {
      cx.fillStyle = rambut;
      cx.beginPath();
      cx.arc(-1.5 * s, -3 * s, 13.4 * s, Math.PI * 0.85, Math.PI * 1.95);
      cx.quadraticCurveTo(8 * s, -8.5 * s, 2 * s, -6.5 * s);
      cx.quadraticCurveTo(-4 * s, -4.5 * s, -8.5 * s, 2 * s);
      cx.quadraticCurveTo(-13 * s, -1 * s, -13.5 * s, -3 * s);
      cx.closePath(); cx.fill();
      cx.strokeStyle = kilau; cx.lineWidth = 1.2 * s;
      cx.beginPath(); cx.moveTo(-8 * s, -11 * s); cx.quadraticCurveTo(0, -14 * s, 7 * s, -10.5 * s); cx.stroke();
      if (!cewek && gayaR === 'peci') {
        kotakBulat(-12 * s, -17 * s, 22 * s, 8.5 * s, 2.2 * s, '#17191d');
      }
    }
    cx.restore();
  }
  /* adegan ciuman bibir romantis profil samping */
  /* P276: Semua adegan HB (ciuman, foreplay, ranjang, hotel, sofa, tv, mandi, pelukan, balkon, OnlyFans) kini memakai KARAKTER ASLI pemain & pasangan (gambarKepalaPotret), bukan karakter profil lama! */
  function gambarKepalaProfilAnime(x, y, sk, isBoy, dir, rot, tp, usia) {
    var gnd = isBoy ? 'cowok' : 'cewek';
    var tpAsli = tampilanPakai(tp, '', gnd, false) || {};
    var rKep = Math.max(12, 13.8 * (sk || 1.25));
    cx.save();
    cx.translate(x, y);
    if (rot) cx.rotate(rot);
    if (dir < 0) cx.scale(-1, 1);
    gambarKepalaPotret(0, 0, rKep, gnd, tpAsli, {
      merem: true,
      tanpaLeher: true,
      usia: usia != null ? usia : (tpAsli.usia != null ? tpAsli.usia : 24),
      baju: tpAsli.kulitHex || '#fdeee4',
      batasBawah: rKep * 1.15
    });
    /* Rona pipi hangat romantis di atas wajah karakter asli */
    cx.fillStyle = 'rgba(244,114,182,0.22)';
    cx.beginPath(); cx.ellipse(-rKep * 0.42, rKep * 0.22, rKep * 0.22, rKep * 0.12, 0, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(rKep * 0.42, rKep * 0.22, rKep * 0.22, rKep * 0.12, 0, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _gambarKepalaProfilAnimeLegacy(x, y, sk, isBoy, dir, rot, tp, usia) {
    var INK = '#3b2826';
    var ED = g.KK_KARAKTER_ED;
    tp = tampilanPakai(tp, '', isBoy ? 'cowok' : 'cewek', false) || {};
    var usiaP = _parseUsiaAman(usia != null ? usia : (tp.usia != null ? tp.usia : 24), 24);
    var klO = tp.kulitHex ? { hex: tp.kulitHex, bayang: tp.kulitBayang || '#e8cbb8' } : (ED ? ED.cari(ED.KULIT, tp.kulit) : { hex: '#fff5ee', bayang: '#f0d5c4' });
    var wrO = tp.rambutHex ? { hex: tp.rambutHex } : (ED ? ED.cari(ED.WARNA_RAMBUT, tp.warnaRambut) : { hex: isBoy ? '#2a1d18' : '#1b1824' });
    var colRam = usiaP >= 65 ? '#cbd5e1' : wrO.hex;
    var rStr = typeof tp.rambut === 'string' ? tp.rambut : '';
    var rNum = !isNaN(parseInt(tp.rambut, 10)) ? parseInt(tp.rambut, 10) : -1;
    var isHijabP = !isBoy && (/^hijab/.test(rStr) || (rNum >= 48 && rNum <= 59));
    var hjObjP = (ED && ED.WARNA_HIJAB && tp.warnaHijab) ? ED.cari(ED.WARNA_HIJAB, tp.warnaHijab) : null;
    var colHjP = (hjObjP && hjObjP.hex) || tp.warnaBaju || '#0f766e';
    var isShortF = !isBoy && !isHijabP && ((rNum >= 15 && rNum <= 29) || rStr === 'bob' || rStr === 'pixie_manis');
    var isLongF = !isBoy && !isHijabP && ((rNum >= 30 && rNum <= 47) || rNum >= 60 || rStr === 'panjang' || rStr === 'gelombang' || rStr === 'kepang');
    var hasPonyF = !isBoy && !isHijabP && (rNum === 0 || rNum === 5 || rNum === 21 || rNum === 31 || rNum === 32 || rNum === 33 || rNum === 42 || rStr === 'kuncir' || rStr === 'twintail');
    var hasBunF = !isBoy && !isHijabP && (rNum === 38 || rNum === 45 || rNum === 47 || rStr === 'bun');
    var detP = tp.detailWajah || tp.aksesori || 'polos';

    cx.save();
    cx.translate(x, y);
    if (rot) cx.rotate(rot);
    cx.scale(dir * sk, sk);

    if (isHijabP) {
      cx.fillStyle = colHjP; cx.strokeStyle = INK; cx.lineWidth = 1.1;
      cx.beginPath();
      cx.moveTo(-14, -12); cx.quadraticCurveTo(-21, 8, -14, 24); cx.lineTo(4, 22); cx.lineTo(4, -12);
      cx.closePath(); cx.fill(); cx.stroke();
    } else if (!isBoy) {
      var backLen = isShortF ? 10 : isLongF ? 28 : 19;
      cx.fillStyle = colRam; cx.strokeStyle = INK; cx.lineWidth = 1.1;
      cx.beginPath();
      cx.moveTo(-14, -12); cx.quadraticCurveTo(-20, backLen * 0.35, -15, backLen); cx.lineTo(-4, backLen - 2); cx.lineTo(-2, -10);
      cx.closePath(); cx.fill(); cx.stroke();
      if (hasBunF) {
        cx.beginPath(); cx.arc(-11, -18, 6.2, 0, Math.PI * 2); cx.fill(); cx.stroke();
      } else if (hasPonyF) {
        cx.beginPath();
        cx.moveTo(-12, -15); cx.bezierCurveTo(-26, -18, -28, -2, -20, 12); cx.quadraticCurveTo(-15, 4, -10, -10);
        cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = '#fb7185'; cx.beginPath(); cx.ellipse(-12, -14, 3.5, 2.2, -0.5, 0, Math.PI * 2); cx.fill(); cx.stroke();
      }
    } else if (rNum === 50 || rNum === 55 || rNum === 26) {
      cx.fillStyle = colRam; cx.strokeStyle = INK; cx.lineWidth = 1.0;
      cx.beginPath(); cx.moveTo(-12, -6); cx.quadraticCurveTo(-16, 6, -11, 14); cx.lineTo(-5, 11); cx.lineTo(-4, -6); cx.closePath(); cx.fill(); cx.stroke();
    }

    _rrAnime(cx, -5, 10, 8.5, 12, 3, klO.bayang || '#e8cbb8', INK);

    cx.fillStyle = klO.hex || '#fff5ee'; cx.strokeStyle = INK; cx.lineWidth = 1.15;
    cx.beginPath();
    cx.moveTo(-11, -16);
    cx.quadraticCurveTo(2, -19, 10, -11);
    cx.lineTo(11.5, -3);
    cx.lineTo(14.8, 1.8);
    cx.lineTo(11.8, 3.6);
    cx.quadraticCurveTo(14.2, 5.2, 12.2, 7.0);
    cx.quadraticCurveTo(13.6, 8.4, 11.4, 9.8);
    cx.quadraticCurveTo(9.8, 13.8, 4.5, 14.2);
    cx.quadraticCurveTo(-5, 13.8, -11, 5);
    cx.closePath(); cx.fill(); cx.stroke();

    cx.fillStyle = isBoy ? 'rgba(244,140,130,0.22)' : 'rgba(251,113,133,0.38)';
    cx.beginPath(); cx.ellipse(4.5, 4.5, 3.6, 1.8, 0, 0, Math.PI * 2); cx.fill();
    if (usiaP >= 48) {
      cx.strokeStyle = 'rgba(110,68,52,' + (usiaP >= 60 ? '0.45' : '0.25') + ')'; cx.lineWidth = 0.8;
      cx.beginPath(); cx.moveTo(6.5, 5.2); cx.quadraticCurveTo(7.5, 8.0, 6.2, 10.0); cx.stroke();
    }
    if (detP === 'kacamata_bulat' || detP === 'kacamata_kotak' || detP === 'kacamata_tipis') {
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.0; cx.fillStyle = 'rgba(219,234,254,0.24)';
      cx.beginPath(); cx.ellipse(7.5, -1.2, 3.4, 3.2, 0, 0, Math.PI * 2); cx.fill(); cx.stroke();
      cx.beginPath(); cx.moveTo(4.1, -1.5); cx.lineTo(-4.5, -2.0); cx.stroke();
    }
    if (isBoy && usiaP >= 20 && (detP === 'kumis_rapi' || detP === 'kumis_tipis' || detP === 'jenggot_tipis' || detP === 'jenggot_rapi' || detP === 'brewok_maskulin')) {
      cx.fillStyle = colRam; cx.strokeStyle = colRam;
      if (detP !== 'jenggot_tipis' && detP !== 'jenggot_rapi') { cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(8.5, 5.0); cx.lineTo(12.2, 5.6); cx.stroke(); }
      if (detP !== 'kumis_rapi' && detP !== 'kumis_tipis') { cx.globalAlpha = detP === 'brewok_maskulin' ? 0.8 : 0.45; cx.beginPath(); cx.moveTo(3, 12); cx.quadraticCurveTo(9, 15, 11.4, 10.5); cx.lineTo(6.5, 10.5); cx.closePath(); cx.fill(); cx.globalAlpha = 1; }
    }

    cx.strokeStyle = INK; cx.lineWidth = 1.5; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(2.5, -1.5); cx.quadraticCurveTo(6.2, 0.2, 9.5, -1.5); cx.stroke();
    cx.strokeStyle = colRam; cx.lineWidth = isBoy ? 1.35 : 1.0;
    cx.beginPath(); cx.moveTo(2.0, -5.8); cx.quadraticCurveTo(6.2, -6.8, 9.8, -5.2); cx.stroke();

    if (isHijabP) {
      cx.fillStyle = colHjP; cx.strokeStyle = INK; cx.lineWidth = 1.1;
      cx.beginPath();
      cx.moveTo(-14, 6); cx.bezierCurveTo(-16, -15, -7, -24, 3, -23.5);
      cx.quadraticCurveTo(12, -22, 12.2, -10.5); cx.quadraticCurveTo(5, -13, -1, -8);
      cx.quadraticCurveTo(-5, 2, 1, 13.5); cx.lineTo(-13, 15); cx.closePath(); cx.fill(); cx.stroke();
    } else if (isBoy) {
      var isBuzzB = rNum === 3 || rNum === 27 || rNum === 38 || rStr === 'buzz';
      var isPompB = rNum === 4 || rNum === 9 || rNum === 34 || rNum === 35 || rNum === 52 || rNum === 58 || rStr === 'pompadour';
      var topLift = isBuzzB ? -21 : isPompB ? -27.5 : -25;
      cx.fillStyle = colRam; cx.strokeStyle = INK; cx.lineWidth = 1.1;
      cx.beginPath();
      cx.moveTo(-13, 4); cx.bezierCurveTo(-16, -12, -10, topLift + 1, 2, topLift);
      cx.quadraticCurveTo(13, topLift + 1, 14, -12);
      cx.quadraticCurveTo(8, -12, 4, -8); cx.quadraticCurveTo(-2, -12, -6, -4);
      cx.lineTo(-8, 4); cx.closePath(); cx.fill(); cx.stroke();
    } else {
      cx.fillStyle = colRam; cx.strokeStyle = INK; cx.lineWidth = 1.1;
      cx.beginPath();
      cx.moveTo(-13, 6); cx.bezierCurveTo(-16, -12, -8, -24, 2, -24);
      cx.quadraticCurveTo(12, -23, 13.5, -9);
      cx.quadraticCurveTo(9, -8, 6, -5); cx.lineTo(1, 10); cx.lineTo(-4, 6); cx.lineTo(-8, 12);
      cx.closePath(); cx.fill(); cx.stroke();
    }
    cx.restore();
  }

  /* P468: pasangan berdiri berpelukan di tempat (ukuran sama dgn karakter rumah). leher=false → ciuman bibir; leher=true → cowok mencium leher, kepala cewek mendongak */
  function gambarMesraBerdiri(xm, yKaki, t, cwo, cwk, leher, skala) {
    var sc = skala || 0.62 * 1.4; /* setara karakter berdiri di rumah */
    var gerak = Math.sin(t / (leher ? 380 : 460)), tekan = (gerak + 1) * 0.5;
    var tpM = tampilanPakai(cwo.tp, '', 'cowok', false), tpF = tampilanPakai(cwk.tp, '', 'cewek', false);
    var skinM = tpM.kulitHex || '#fff3ea', skinF = tpF.kulitHex || '#fff5ee';
    var colM = tpM.atasan === 'none' ? skinM : tpM.atasan === 'driver' ? '#0f766e' : tpM.atasan === 'kemeja' ? '#f8fafc' : tpM.atasan === 'formal' ? '#1e293b' : '#3b82f6';
    var colF = tpF.atasan === 'none' ? '#334155' : tpF.atasan === 'driver' ? '#0f766e' : tpF.atasan === 'kemeja' ? '#f8fafc' : tpF.atasan === 'formal' ? '#334155' : '#ec4899';
    var botM = tpM.bawahan === 'jeans' ? '#315b8e' : '#2d3748', botF = tpF.bawahan === 'jeans' ? '#315b8e' : '#334155';
    var garis = '#3b2826';
    cx.save();
    cx.translate(xm, yKaki); cx.scale(sc, sc);
    /* bayangan */
    cx.fillStyle = 'rgba(0,0,0,0.16)'; cx.beginPath(); cx.ellipse(0, 0, 46, 7, 0, 0, Math.PI * 2); cx.fill();
    /* kaki */
    _rrAnime(cx, 6, -72, 11, 72, 5, botF, garis); _rrAnime(cx, 18, -72, 11, 72, 5, botF, garis);
    _rrAnime(cx, -30, -74, 12, 74, 5, botM, garis); _rrAnime(cx, -17, -74, 12, 74, 5, botM, garis);
    bulat(12, -2, 6, '#f8fafc'); bulat(24, -2, 6, '#f8fafc'); bulat(-24, -2, 6.5, '#1f2937'); bulat(-11, -2, 6.5, '#1f2937');
    /* tubuh cewek (kanan), condong ke belakang saat dicium leher */
    var rotF = leher ? -0.16 - tekan * 0.05 : -0.06 - tekan * 0.02;
    cx.save(); cx.translate(16, -72); cx.rotate(rotF);
    _rrAnime(cx, -14, -62, 28, 64, 11, colF, garis);
    if (tpF.atasan === 'none') _rrAnime(cx, -13, -50, 26, 30, 8, skinF, garis);
    cx.restore();
    /* tubuh cowok (kiri), condong maju */
    var rotM = leher ? 0.14 + tekan * 0.04 : 0.08 + tekan * 0.02;
    cx.save(); cx.translate(-22, -74); cx.rotate(rotM);
    _rrAnime(cx, -15, -66, 30, 68, 12, colM, garis);
    cx.restore();
    /* kepala profil karakter asli saling berhadapan */
    if (leher) {
      /* cewek mendongak, cowok menunduk mencium sisi leher */
      gambarKepalaProfilAnime(20 + tekan * 0.6, -168 - tekan * 0.8, 1.05, false, -1, -0.42 - tekan * 0.06, tpF, cwk.usia);
      gambarKepalaProfilAnime(-2 + tekan * 1.4, -150 + tekan * 1.2, 1.08, true, 1, 0.42 + tekan * 0.05, tpM, cwo.usia);
    } else {
      gambarKepalaProfilAnime(14 - tekan * 0.4, -160, 1.05, false, -1, -0.12 - tekan * 0.03, tpF, cwk.usia);
      gambarKepalaProfilAnime(-6 + tekan * 0.8, -164, 1.08, true, 1, 0.14 + tekan * 0.03, tpM, cwo.usia);
    }
    /* lengan cewek mengalung ke leher cowok */
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.strokeStyle = garis; cx.lineWidth = 9.5;
    cx.beginPath(); cx.moveTo(12, -128); cx.quadraticCurveTo(-4, -136, -22, -138); cx.stroke();
    cx.strokeStyle = tpF.atasan === 'none' ? skinF : colF; cx.lineWidth = 7.4;
    cx.beginPath(); cx.moveTo(12, -128); cx.quadraticCurveTo(-4, -136, -22, -138); cx.stroke();
    bulat(-23, -138, 4, skinF);
    /* lengan cowok memeluk pinggang cewek */
    cx.strokeStyle = garis; cx.lineWidth = 10.5;
    cx.beginPath(); cx.moveTo(-18, -112); cx.quadraticCurveTo(6, -96 + tekan, 30, -100 + tekan); cx.stroke();
    cx.strokeStyle = (tpM.atasan === 'none' || tpM.atasan === 'kaos') ? skinM : colM; cx.lineWidth = 8.2;
    cx.beginPath(); cx.moveTo(-18, -112); cx.quadraticCurveTo(6, -96 + tekan, 30, -100 + tekan); cx.stroke();
    bulat(31, -100 + tekan, 4.4, skinM);
    /* hati kecil melayang */
    for (var hm = 0; hm < 3; hm++) {
      var ph = ((t / 1400) + hm / 3) % 1;
      cx.globalAlpha = 1 - ph; cx.font = '12px system-ui'; cx.textAlign = 'center';
      cx.fillText(leher ? '💋' : '❤️', 4 + Math.sin(hm * 2 + t / 500) * 10, -186 - ph * 40);
    }
    cx.globalAlpha = 1;
    cx.restore();
  }
  function gambarCiumanBibir(cy, t, cwo, cwk) {
    /* P76 (Poin 6): Ciuman mulut ketemu mulut 100%, sambil pelukan erat, posisi cewek miring & sedikit ditekan! */
    var gerak = Math.sin(t / 460);
    var tekan = (gerak + 1) * 0.5; /* 0..1 irama menekan lembut */
    var glow = cx.createRadialGradient(180, cy + 4, 8, 180, cy + 4, 125);
    glow.addColorStop(0, 'rgba(255,182,210,' + (0.38 + tekan * 0.16).toFixed(2) + ')');
    glow.addColorStop(1, 'rgba(255,110,155,0)');
    cx.fillStyle = glow; cx.fillRect(55, cy - 115, 250, 240);

    var tpM = cwo.tp || {}, tpF = cwk.tp || {};
    var skinM = tpM.kulitHex || '#fff3ea', skinF = tpF.kulitHex || '#fff5ee';
    var colM = tpM.atasan === 'none' ? skinM : tpM.atasan === 'driver' ? '#0f766e' : tpM.atasan === 'kemeja' ? '#f8fafc' : tpM.atasan === 'formal' ? '#1e293b' : '#3b82f6';
    var colF = tpF.atasan === 'none' ? '#334155' : tpF.atasan === 'driver' ? '#0f766e' : tpF.atasan === 'kemeja' ? '#f8fafc' : tpF.atasan === 'formal' ? '#334155' : '#ec4899';
    var botM = tpM.bawahan === 'jeans' ? '#315b8e' : '#2d3748';
    var botF = tpF.bawahan === 'jeans' ? '#315b8e' : '#334155';

    /* 1. Tubuh Cewek (kanan): miring ke belakang (-0.23 rad) & sedikit ditekan turun oleh dekapan cowok */
    cx.save();
    cx.translate(194 + tekan * 1.6, cy + 54 + tekan * 2.2);
    cx.rotate(0.24 + tekan * 0.035); /* miring ke kanan-belakang karena ditekan lembut */
    /* Paha & pinggul cewek */
    _rrAnime(cx, -13, 24, 24, 56, 10, botF, '#3b2826');
    /* Torso cewek melengkung dalam pelukan */
    _rrAnime(cx, -14, -30, 26, 58, 11, colF, '#3b2826');
    if (tpF.atasan === 'none') { _rrAnime(cx, -13, -12, 24, 28, 8, skinF, '#3b2826'); }
    cx.restore();

    /* 2. Tubuh Cowok (kiri): condong maju (+0.20 rad) menekan lembut tubuh cewek */
    cx.save();
    cx.translate(162 + tekan * 1.8, cy + 50 + tekan * 1.4);
    cx.rotate(0.20 + tekan * 0.03);
    _rrAnime(cx, -14, 26, 26, 58, 10, botM, '#3b2826');
    _rrAnime(cx, -15, -34, 29, 64, 12, colM, '#3b2826');
    cx.restore();

    /* 3. P277: Wajah karakter asli menempel rapat berhadapan (berciuman!) & tubuh saling menimpa erat */
    var kxM = 169 + tekan * 1.6, kyM = cy - 4 + tekan * 1.4;
    var kxF = 188 - tekan * 0.5, kyF = cy + 2 + tekan * 2.0;
    gambarKepalaProfilAnime(kxF, kyF, 1.44, false, -1, -0.24 - tekan * 0.04, tpF, cwk.usia);
    gambarKepalaProfilAnime(kxM, kyM, 1.48, true, 1, 0.22 + tekan * 0.035, tpM, cwo.usia);

    /* 4. Lengan Pelukan Erat (sambil pelukan: lengan cowok mendekap pinggang & punggung cewek, tangan cewek mengalung di leher/bahu cowok) */
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    /* Lengan cewek mengalung erat ke bahu & tengkuk cowok */
    cx.strokeStyle = '#3b2826'; cx.lineWidth = 11.5;
    cx.beginPath(); cx.moveTo(196 + tekan * 1.4, cy + 30 + tekan * 2); cx.quadraticCurveTo(176, cy + 24, 156 + tekan, cy + 8 + tekan); cx.stroke();
    cx.strokeStyle = skinF; cx.lineWidth = 9.2;
    cx.beginPath(); cx.moveTo(196 + tekan * 1.4, cy + 30 + tekan * 2); cx.quadraticCurveTo(176, cy + 24, 156 + tekan, cy + 8 + tekan); cx.stroke();
    bulat(154 + tekan, cy + 7 + tekan, 4.8, skinF);

    /* Lengan cowok memeluk & menekan pinggang serta punggung cewek */
    cx.strokeStyle = '#3b2826'; cx.lineWidth = 13;
    cx.beginPath(); cx.moveTo(160 + tekan * 1.5, cy + 24 + tekan); cx.quadraticCurveTo(182, cy + 38 + tekan * 2, 206 + tekan * 1.5, cy + 34 + tekan * 2.2); cx.stroke();
    cx.strokeStyle = tpM.atasan === 'none' || tpM.atasan === 'kaos' ? skinM : colM; cx.lineWidth = 10.6;
    cx.beginPath(); cx.moveTo(160 + tekan * 1.5, cy + 24 + tekan); cx.quadraticCurveTo(182, cy + 38 + tekan * 2, 206 + tekan * 1.5, cy + 34 + tekan * 2.2); cx.stroke();
    bulat(208 + tekan * 1.5, cy + 34 + tekan * 2.2, 5.4, skinM);
  }

  /* P76 (Poin 4): Adegan Foreplay lebih intim — kedua tubuh berbaring di dalam selimut di atas kasur & tangan saling meraba lembut */
  function gambarAdeganForeplay(yRanjang, t, cwo, cwk, wrnSel, wrnSelTua) {
    var ayun = Math.sin(t / 320);
    var raba1 = Math.sin(t / 240) * 14;
    var raba2 = Math.cos(t / 270) * 12;
    var dekap = Math.sin(t / 420) * 1.6;
    var yD = yRanjang + 14;
    var cg = cx.createRadialGradient(180, yD - 24, 10, 180, yD - 24, 145);
    cg.addColorStop(0, 'rgba(255,190,145,.32)'); cg.addColorStop(1, 'rgba(255,120,100,0)');
    cx.fillStyle = cg; cx.fillRect(35, yD - 160, 290, 230);

    var klCwo = (cwo.tp && cwo.tp.kulitHex) || '#fff3ea';
    var klCwk = (cwk.tp && cwk.tp.kulitHex) || '#fff5ee';

    /* 1. Bahu & tubuh atas keduanya berbaring mesra berhadapan di atas kasur (masuk di dalam selimut!) */
    cx.fillStyle = klCwo; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
    cx.beginPath();
    cx.moveTo(98, yRanjang + 18);
    cx.quadraticCurveTo(118, yRanjang - 8 + ayun * 1.2, 146, yRanjang + 8);
    cx.lineTo(146, yRanjang + 26); cx.lineTo(96, yRanjang + 26); cx.closePath(); cx.fill(); cx.stroke();

    cx.fillStyle = klCwk; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
    cx.beginPath();
    cx.moveTo(136, yRanjang + 10);
    cx.quadraticCurveTo(160, yRanjang - 6 - ayun * 1.2, 186, yRanjang + 14);
    cx.lineTo(186, yRanjang + 28); cx.lineTo(134, yRanjang + 28); cx.closePath(); cx.fill(); cx.stroke();

    /* 2. Wajah kita (kiri, menghadap kanan) & wajah pasangan (sebelah kanan, menghadap kiri) saling menempel & berciuman lembut */
    /* P277: Foreplay — kedua karakter saling menimpa & wajah menempel rapat berciuman */
    gambarKepalaProfilAnime(138 - dekap * 0.5, yRanjang - 8 - ayun * 0.5, 1.24, cwk.g === 'cowok', -1, -0.22 - ayun * 0.03, cwk.tp, cwk.usia);
    gambarKepalaProfilAnime(122 + dekap * 0.6, yRanjang - 16 + ayun * 0.7, 1.26, cwo.g === 'cowok', 1, 0.24 + ayun * 0.03, cwo.tp, cwo.usia);

    /* 3. Lengan atas saling membelai leher/bahu di atas tepi selimut (saling raba intim) */
    cx.lineCap = 'round';
    cx.strokeStyle = '#3b2826'; cx.lineWidth = 9.2;
    cx.beginPath(); cx.moveTo(118, yRanjang + 8); cx.quadraticCurveTo(144, yRanjang + 2 + ayun * 2, 166 + raba2 * 0.4, yRanjang + 8 + ayun * 1.5); cx.stroke();
    cx.strokeStyle = klCwo; cx.lineWidth = 7.4;
    cx.beginPath(); cx.moveTo(118, yRanjang + 8); cx.quadraticCurveTo(144, yRanjang + 2 + ayun * 2, 166 + raba2 * 0.4, yRanjang + 8 + ayun * 1.5); cx.stroke();
    bulat(168 + raba2 * 0.4, yRanjang + 8 + ayun * 1.5, 4.2, klCwo);

    /* 4. Selimut tebal membungkus kedua tubuh di atas kasur dengan siluet lekuk tubuh & gerakan tangan saling meraba di dalam selimut! */
    var tonjolRabaX = 186 + raba1;
    var tonjolRabaY = yRanjang - 24 + Math.abs(ayun) * 6;
    cx.fillStyle = wrnSel;
    cx.beginPath();
    cx.moveTo(92, yRanjang + 16);
    cx.bezierCurveTo(126, yRanjang - 16 + ayun * 3, tonjolRabaX - 24, tonjolRabaY, tonjolRabaX + 18, yRanjang - 14 - ayun * 2.5);
    cx.quadraticCurveTo(262, yRanjang - 2 + ayun * 1.5, 312, yRanjang + 18);
    cx.lineTo(312, yRanjang + 68);
    cx.lineTo(66, yRanjang + 68);
    cx.lineTo(66, yRanjang + 22);
    cx.closePath();
    cx.fill();

    /* Lipatan kerah selimut putih lembut */
    cx.strokeStyle = 'rgba(255,255,255,0.34)'; cx.lineWidth = 4.8; cx.lineCap = 'round';
    cx.beginPath();
    cx.moveTo(96, yRanjang + 14);
    cx.quadraticCurveTo(146, yRanjang - 10 + ayun * 2.5, 204, yRanjang - 8 - ayun * 2);
    cx.stroke();

    /* Siluet gerakan tangan meraba di bawah kain selimut (lipatan dinamis bergerak mengikuti raba1 & raba2) */
    cx.strokeStyle = wrnSelTua; cx.lineWidth = 2.8;
    cx.beginPath();
    cx.moveTo(124 + raba2 * 0.5, yRanjang + 20 + ayun * 2);
    cx.quadraticCurveTo(tonjolRabaX, yRanjang + 2 - ayun * 3.5, 264, yRanjang + 26);
    cx.stroke();
    cx.beginPath();
    cx.moveTo(142, yRanjang + 36 - ayun * 1.8);
    cx.quadraticCurveTo(196 + raba1 * 0.8, yRanjang + 18 + ayun * 3, 288, yRanjang + 42);
    cx.stroke();

    /* Tangan pasangan meraba lembut punggung/dada di tepi selimut */
    cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.4;
    cx.beginPath(); cx.moveTo(164, yRanjang + 16); cx.quadraticCurveTo(146, yRanjang + 14 - ayun * 2, 128 - raba2 * 0.35, yRanjang + 6 - ayun * 1.5); cx.stroke();
    cx.strokeStyle = klCwk; cx.lineWidth = 6.6;
    cx.beginPath(); cx.moveTo(164, yRanjang + 16); cx.quadraticCurveTo(146, yRanjang + 14 - ayun * 2, 128 - raba2 * 0.35, yRanjang + 6 - ayun * 1.5); cx.stroke();
    bulat(126 - raba2 * 0.35, yRanjang + 6 - ayun * 1.5, 3.8, klCwk);
  }
  /* kepala vektor romantis (mata terpejam, pipi merona) tetapi tetap mengikuti kulit & gaya rambut karakter */
  function kepalaV(x, y, r, jenis, rot, tpCustom) {
    gambarKepalaPotret(x, y, r, jenis, tpCustom, { rot: rot || 0, merem: true, tanpaLeher: false });
  }
  var HB_JUDUL = { metime: 'Me time', ciuman: 'Ciuman hangat', foreplay: 'Foreplay romantis', kamar: 'Malam hangat berdua', sofa: 'Berdua di depan TV', tv: 'Berdua di depan TV', hotel: 'Kamar hotel', mandi: 'Berdua di balik uap', pelukan: 'Pelukan hangat', balkon: 'Angin malam di balkon', pantai: 'Romantis di tepi pantai malam', mobil: 'Berdua di dalam mobil', villa: 'Villa Puncak & jacuzzi hangat', rooftop: 'Rooftop penthouse malam', bioskop: 'Kursi VIP bioskop berdua' };
  /* adegan HB sinematik: latar berbeda tiap varian, kedua karakter hanya terlihat dari bahu ke atas, bagian bawah tertutup selimut atau kaca buram */
  /* P84 (Fase C): Sensor mosaic blur kotak ala The Sims untuk adegan kamar mandi / WC */
  function gambarSensorSims(x, y, w, h, t) {
    var cols = 6, rows = 5;
    var cw = w / cols, ch = h / rows;
    cx.save();
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var ph = Math.sin(t / 260 + r * 1.7 + c * 2.3);
        var lum = Math.round(212 + ph * 24);
        var rC = Math.min(255, lum + 18), gC = Math.min(255, lum + 4), bC = Math.min(255, lum - 4);
        cx.fillStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.86 + ph * 0.08).toFixed(2) + ')';
        cx.fillRect(x + c * cw, y + r * ch, cw + 0.6, ch + 0.6);
      }
    }
    cx.strokeStyle = 'rgba(255,255,255,.35)';
    cx.lineWidth = 1;
    cx.strokeRect(x, y, w, h);
    cx.restore();
  }
  /* P84 (Fase C): Me Time di ranjang berselimut — avatar asli pegang HP bersinar, selimut bergerak halus di pinggang (non-eksplisit) */
  function gambarMeTime(s, t, u, g) {
    var m = (s && s.menit != null) ? (s.menit % 1440) : 1320;
    var tpP = s.tampilan || tampilanDariNama(s.namaPemain || 'Kamu', g || 'cewek', false);
    var kulit = tpP.kulitHex || '#fdeee4';
    var yLantai = Math.round(H * 0.64);

    /* Latar kamar tidur nyaman dgn pencahayaan hangat setara interior rumah HD */
    var gr = cx.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#1e1b2e'); gr.addColorStop(0.55, '#2d2642'); gr.addColorStop(1, '#1a1528');
    cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    /* Dinding & headboard kayu hangat */
    kotak(0, yLantai, W, H - yLantai, '#251e34');
    kotakBulat(36, yLantai - 134, 288, 92, 12, '#4e342e');
    kotakBulat(44, yLantai - 126, 272, 78, 8, '#6d4c41');
    /* Lampu tidur di nakas kiri */
    kotakBulat(16, yLantai - 32, 42, 62, 6, '#3e2723');
    kotak(34, yLantai - 60, 6, 28, '#cbd5e1');
    poli([22, yLantai - 58, 30, yLantai - 80, 44, yLantai - 80, 52, yLantai - 58], '#fef08a');
    var lg = cx.createRadialGradient(37, yLantai - 64, 4, 37, yLantai - 64, 96);
    lg.addColorStop(0, 'rgba(254,240,138,.36)'); lg.addColorStop(1, 'rgba(254,240,138,0)');
    cx.fillStyle = lg; cx.fillRect(0, yLantai - 160, 140, 180);

    /* Kasur & bantal empuk */
    kotakBulat(48, yLantai - 54, 264, 108, 14, '#e2e8f0');
    kotakBulat(54, yLantai - 48, 252, 92, 10, '#f8fafc');
    kotakBulat(70, yLantai - 92, 100, 44, 16, '#ffffff');
    kotakBulat(186, yLantai - 92, 100, 44, 16, '#f1f5f9');

    /* Karakter berbaring di bantal kiri-tengah sesuai avatar asli pemain */
    var napas = Math.sin(t / 700) * 1.4;
    var gerPinggang = Math.sin(t / 240) * 5.2;
    /* Kepala avatar asli */
    gambarKepalaPotret(128, yLantai - 72 + napas * 0.5, 21, g || 'cewek', tpP, { rot: 0.14, tanpaLeher: true, baju: '#334155' });
    /* Bahu & lengan atas */
    kotakBulat(112, yLantai - 48 + napas, 46, 28, 12, kulit);

    /* Selimut lembut menutup tubuh dgn gelombang bergerak halus di bagian pinggang */
    var grSel = cx.createLinearGradient(80, yLantai - 40, 300, yLantai + 50);
    grSel.addColorStop(0, '#6366f1'); grSel.addColorStop(0.5, '#4f46e5'); grSel.addColorStop(1, '#312e81');
    cx.fillStyle = grSel;
    cx.beginPath();
    cx.moveTo(78, yLantai - 30);
    cx.quadraticCurveTo(138, yLantai - 40 + napas, 182, yLantai - 36 + gerPinggang);
    cx.quadraticCurveTo(222, yLantai - 48 - gerPinggang * 0.85, 256, yLantai - 30 + gerPinggang * 0.45);
    cx.quadraticCurveTo(286, yLantai - 22, 304, yLantai - 12);
    cx.lineTo(304, yLantai + 48);
    cx.quadraticCurveTo(190, yLantai + 56, 78, yLantai + 48);
    cx.closePath(); cx.fill();
    /* Lipatan kain selimut yang ikut bergerak di pinggang */
    cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 2;
    cx.beginPath();
    cx.moveTo(154, yLantai - 18 + gerPinggang * 0.5);
    cx.quadraticCurveTo(198, yLantai - 28 - gerPinggang * 0.6, 240, yLantai - 10 + gerPinggang * 0.35);
    cx.stroke();
    cx.beginPath();
    cx.moveTo(164, yLantai + 8 + gerPinggang * 0.35);
    cx.quadraticCurveTo(208, yLantai - 2 - gerPinggang * 0.45, 250, yLantai + 12);
    cx.stroke();

    /* Satu tangan terangkat memegang HP menyala menatap layar */
    var hpX = 166 + Math.sin(t / 900) * 2, hpY = yLantai - 74 + Math.cos(t / 850) * 1.6;
    cx.strokeStyle = kulit; cx.lineWidth = 7; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(134, yLantai - 40); cx.quadraticCurveTo(156, yLantai - 46, hpX + 6, hpY + 14); cx.stroke();
    /* Smartphone & cahaya layar biru-hangat ke wajah */
    cx.save(); cx.translate(hpX + 8, hpY + 8); cx.rotate(-0.28);
    kotakBulat(-8, -14, 16, 26, 3, '#0f172a');
    kotakBulat(-6.2, -11.5, 12.4, 21, 2, '#38bdf8');
    /* Pantulan film di layar HP */
    kotak(-4.5, -8, 9, 6, '#f472b6');
    kotak(-4.5, 0, 7, 3, '#fef08a');
    cx.restore();
    var glowHp = cx.createRadialGradient(hpX + 4, hpY + 4, 2, 134, yLantai - 70, 62);
    glowHp.addColorStop(0, 'rgba(125,211,252,' + (0.28 + Math.abs(Math.sin(t / 340)) * 0.10).toFixed(2) + ')');
    glowHp.addColorStop(1, 'rgba(125,211,252,0)');
    cx.fillStyle = glowHp; cx.fillRect(88, yLantai - 124, 120, 108);

    /* Overlay waktu & progres 3x */
    var jj = ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + Math.floor(m % 60)).slice(-2);
    teksTengah('💆 Me Time Santai', 176, 17);
    teksTengah('Di ranjang berselimut · Pukul ' + jj, 200, 12.5);
    kotakBulat(66, 218, 228, 8, 4, 'rgba(255,255,255,.22)');
    kotakBulat(66, 218, Math.max(8, 228 * u), 8, 4, '#a78bfa');
  }
  function gambarAdeganHb(s, t) {
    var A = s.hbAnim || {}, u = Math.min(1, A.u || 0), v = A.varian || 'kamar';
    var gA = A.castAGender || s.gender || 'cewek', gB = A.gB || (gA === 'cowok' ? 'cewek' : 'cowok');
    var isOfCam = !!(A.onlyfansCam || (A.rekamMode && A.rekamMode !== 'off'));
    var studioSaksi = !!A.studioSaksi;
    var studioFase = A.studioFase || 'syuting';
    var studioAktifSyuting = !studioSaksi || studioFase === 'syuting';
    var tMotion = studioAktifSyuting ? t : 0;
    var irama = Math.sin(tMotion / 240), cy = Math.round(H * 0.52);
    if (v === 'metime') { gambarMeTime(s, t, u, gA); return; }

    /* P73.2 + P261 (Poin 2): Animasi HB asli diperkaya Set Studio Kamera 4K & Ring Light saat syuting OnlyFans / PH Singapore! */
    var ayun = irama * 2.2, goyang = irama * 9;
    /* latar */
    var gr = cx.createLinearGradient(0, 0, 0, H);
    if (isOfCam) { gr.addColorStop(0, '#0f0722'); gr.addColorStop(0.55, '#2b0d3e'); gr.addColorStop(1, '#451238'); }
    else if (v === 'ciuman') { gr.addColorStop(0, '#5a1a38'); gr.addColorStop(1, '#a83b62'); }
    else if (v === 'foreplay') { gr.addColorStop(0, '#361024'); gr.addColorStop(1, '#752242'); }
    else if (v === 'hotel') { gr.addColorStop(0, '#2a1240'); gr.addColorStop(1, '#4a1e50'); }
    else if (v === 'sofa') { gr.addColorStop(0, '#18363c'); gr.addColorStop(1, '#26545a'); }
    else if (v === 'tv') { gr.addColorStop(0, '#0f1c2e'); gr.addColorStop(1, '#1d3354'); }
    else if (v === 'mandi') { gr.addColorStop(0, '#6b8fa0'); gr.addColorStop(1, '#a9c4cf'); }
    else if (v === 'pelukan') { gr.addColorStop(0, '#ff9a6a'); gr.addColorStop(1, '#6a3a6e'); }
    else if (v === 'balkon') { gr.addColorStop(0, '#0b1230'); gr.addColorStop(1, '#2a2f5a'); }
    else if (v === 'pantai') { gr.addColorStop(0, '#091a33'); gr.addColorStop(0.58, '#17375e'); gr.addColorStop(1, '#c2a472'); }
    else if (v === 'mobil') { gr.addColorStop(0, '#0f172a'); gr.addColorStop(0.55, '#1e293b'); gr.addColorStop(1, '#090d16'); }
    else if (v === 'villa') { gr.addColorStop(0, '#122620'); gr.addColorStop(0.58, '#1f4238'); gr.addColorStop(1, '#2d5a4c'); }
    else if (v === 'rooftop') { gr.addColorStop(0, '#090d24'); gr.addColorStop(0.55, '#1e1b4b'); gr.addColorStop(1, '#312e81'); }
    else if (v === 'bioskop') { gr.addColorStop(0, '#14080e'); gr.addColorStop(0.55, '#2b0d1a'); gr.addColorStop(1, '#12060b'); }
    else { gr.addColorStop(0, '#2b1a2a'); gr.addColorStop(1, '#4a2a38'); }
    cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    if (isOfCam) {
      /* Panel akustik studio + sorot lampu neon magenta & cyan + Ring Light berdiri + Boom Mic atas */
      for (var pn = 0; pn < 7; pn++) kotak(18 + pn * 48, 255, 38, 92, 'rgba(255,255,255,0.035)');
      var pulseNeon = 0.22 + Math.abs(Math.sin(t / 320)) * 0.10;
      var gRimL = cx.createRadialGradient(54, cy - 20, 6, 54, cy - 20, 155);
      gRimL.addColorStop(0, 'rgba(236,72,153,' + pulseNeon.toFixed(2) + ')');
      gRimL.addColorStop(1, 'rgba(236,72,153,0)');
      cx.fillStyle = gRimL; cx.fillRect(0, cy - 175, 220, 330);
      var gRimR = cx.createRadialGradient(W - 46, cy - 10, 6, W - 46, cy - 10, 150);
      gRimR.addColorStop(0, 'rgba(6,182,212,' + pulseNeon.toFixed(2) + ')');
      gRimR.addColorStop(1, 'rgba(6,182,212,0)');
      cx.fillStyle = gRimR; cx.fillRect(W - 200, cy - 165, 200, 320);
      /* Neon Sign Studio */
      kotakBulat(86, 272, 188, 24, 7, 'rgba(15,23,42,0.82)');
      cx.strokeStyle = A.isPornhubCam ? '#f97316' : (A.sgPh ? '#f59e0b' : '#00aff0'); cx.lineWidth = 1.6;
      cx.strokeRect(88, 274, 184, 20);
      cx.fillStyle = A.isPornhubCam ? '#fdba74' : (A.sgPh ? '#fde68a' : '#7dd3fc'); cx.font = '800 11px system-ui, sans-serif';
      cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(studioSaksi ? ('🎬 ' + String(A.studioPhNama || 'STUDIO PH').slice(0, 26).toUpperCase()) : (A.isPornhubCam ? '🟠 PORNHUB CREATOR · REC 4K' : (A.sgPh ? '🇸🇬 SINGAPORE PH STUDIO 4K' : '💙 ONLYFANS CREATOR STUDIO')), 180, 284);
      /* Stand Ring Light Kiri */
      kotak(25, cy - 26, 4, 128, '#334155');
      cx.beginPath(); cx.moveTo(27, cy + 98); cx.lineTo(12, cy + 116); cx.moveTo(27, cy + 98); cx.lineTo(42, cy + 116);
      cx.strokeStyle = '#475569'; cx.lineWidth = 3; cx.stroke();
      cx.beginPath(); cx.arc(27, cy - 42, 19, 0, Math.PI * 2);
      cx.strokeStyle = 'rgba(255,255,255,0.95)'; cx.lineWidth = 5; cx.stroke();
      cx.beginPath(); cx.arc(27, cy - 42, 23, 0, Math.PI * 2);
      cx.strokeStyle = 'rgba(244,114,182,0.45)'; cx.lineWidth = 3; cx.stroke();
      /* Boom Mic Profesional dari Atas */
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 3.2;
      cx.beginPath(); cx.moveTo(W - 10, cy - 115); cx.lineTo(188, cy - 72); cx.stroke();
      kotakBulat(166, cy - 77, 26, 10, 5, '#475569');
    }
    if (v === 'ciuman') {
      for (var bk = 0; bk < 12; bk++) {
        cx.globalAlpha = 0.14 + 0.14 * Math.abs(Math.sin(t / 700 + bk));
        bulat(30 + (bk * 67) % (W - 60), 70 + (bk * 53) % 240, 10 + (bk % 3) * 8, '#ffd1e3');
      }
      cx.globalAlpha = 1;
    }
    if (v === 'foreplay') {
      var lln = 0.24 + Math.sin(t / 180) * 0.05;
      [55, W - 55].forEach(function (lx) {
        var cg = cx.createRadialGradient(lx, 360, 4, lx, 360, 95);
        cg.addColorStop(0, 'rgba(255,195,120,' + lln.toFixed(2) + ')');
        cg.addColorStop(1, 'rgba(255,120,80,0)');
        cx.fillStyle = cg; cx.fillRect(lx - 95, 265, 190, 190);
      });
    }
    if (v === 'hotel') {
      /* tirai hotel & lampu neon hangat */
      kotak(0, 0, 32, H, 'rgba(90,26,70,.55)'); kotak(W - 32, 0, 32, H, 'rgba(90,26,70,.55)');
      cx.fillStyle = '#ff5c8a'; kotakBulat(120, 276, 120, 26, 8, '#ff5c8a'); cx.fillStyle = '#fff'; cx.font = '800 18px system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.globalAlpha = 0.75 + Math.sin(t / 260) * 0.25; cx.fillText('HOTEL', 180, 290); cx.globalAlpha = 1;
    }
    if (v === 'sofa') {
      /* ruang tamu: bingkai lukisan, tanaman hias & lampu meja */
      kotak(42, 266, 56, 42, '#4a3525'); kotak(46, 270, 48, 34, '#d9e8e4'); bulat(64, 286, 8, '#e07a5f');
      kotakBulat(286, 304, 28, 22, 4, '#8d5b3e'); bulat(300, 294, 15, '#3a8c5c'); bulat(292, 284, 11, '#4ca36d');
    }
    if (v === 'tv') {
      /* depan TV: layar TV lebar menyala dengan cahaya layar lembut & rak konsol */
      var flTv = 0.45 + Math.abs(Math.sin(t / 290)) * 0.35;
      kotakBulat(94, 262, 172, 82, 8, '#111827');
      kotak(100, 268, 160, 70, 'rgba(96,175,255,' + flTv.toFixed(2) + ')');
      kotak(166, 344, 28, 8, '#334155'); kotakBulat(82, 352, 196, 16, 4, '#5c4033');
    }
    if (v === 'balkon') { for (var st = 0; st < 26; st++) { cx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t / 700 + st)); bulat((st * 53) % W, 40 + (st * 29) % 200, 1.4, '#fff'); } cx.globalAlpha = 1; bulat(290, 90, 22, '#fff3c4'); }
    if (v === 'pantai') {
      /* Bulan purnama, pantulan ombak laut malam & api unggun hangat */
      bulat(292, 130, 24, '#fef3c7');
      kotak(0, cy - 30, W, 56, '#0c4a6e');
      for (var om = 0; om < 6; om++) {
        var ox = 30 + om * 56 + Math.sin(t / 480 + om) * 10;
        kotak(ox, cy - 16 + (om % 3) * 14, 34, 2.5, 'rgba(224,242,254,0.45)');
      }
      /* Api unggun kecil hangat di sisi kanan */
      bulat(308, cy + 88, 12 + Math.sin(t / 120) * 2, '#f97316');
      bulat(308, cy + 84, 7 + Math.cos(t / 110) * 1.5, '#fde047');
    }
    if (v === 'mobil') {
      /* Kabin belakang mobil privat + jendela kaca berembun dgn bokeh lampu kota malam */
      kotakBulat(24, cy - 118, W - 48, 136, 18, '#1e293b');
      kotakBulat(36, cy - 108, W - 72, 92, 12, '#0f172a');
      for (var bkM = 0; bkM < 10; bkM++) {
        cx.globalAlpha = 0.35 + 0.25 * Math.sin(t / 500 + bkM);
        bulat(54 + bkM * 28, cy - 84 + (bkM % 3) * 22, 6 + (bkM % 2) * 3, bkM % 2 ? '#fde047' : '#38bdf8');
      }
      cx.globalAlpha = 1;
      kotak(36, cy - 108, W - 72, 92, 'rgba(203,213,225,0.14)'); /* embun tipis kaca */
    }
    if (v === 'villa') {
      /* Pegunungan Puncak berkabut + lampu taman hangat + kolam jacuzzi berbusa */
      bukitLatar(cy + 10, 88, '#16332b', 0, 95, 2);
      for (var lv = 0; lv < 5; lv++) {
        bulat(48 + lv * 66, cy - 76, 4.5, '#fef08a');
      }
      kotakBulat(38, cy + 48, W - 76, 68, 16, '#0ea5e9');
      for (var bv = 0; bv < 12; bv++) bulat(58 + bv * 22, cy + 54 + Math.sin(t / 350 + bv) * 2.5, 9, 'rgba(255,255,255,0.72)');
    }
    if (v === 'rooftop') {
      /* Skyline gedung pencakar langit malam berkilau + lilin romantis */
      for (var rt = 0; rt < 9; rt++) {
        var rth = 64 + ((rt * 43) % 92);
        kotak(12 + rt * 38, cy + 32 - rth, 30, rth, '#0f172a');
        cx.fillStyle = 'rgba(253,224,71,0.55)';
        for (var rwy = cy + 20 - rth; rwy < cy + 20; rwy += 10) kotak(17 + rt * 38, rwy, 4, 4, 'rgba(253,224,71,0.55)');
      }
      bulat(52, cy + 88, 6, '#fde047'); bulat(308, cy + 88, 6, '#fde047');
    }
    if (v === 'bioskop') {
      /* Layar lebar bioskop menyala + cahaya proyektor */
      var flBio = 0.52 + Math.abs(Math.sin(t / 310)) * 0.28;
      kotakBulat(36, cy - 118, W - 72, 86, 6, 'rgba(147,197,253,' + flBio.toFixed(2) + ')');
      kotak(42, cy - 112, W - 84, 74, 'rgba(244,114,182,0.18)');
      kotakBulat(28, cy + 28, W - 56, 86, 14, '#7f1d1d');
    }
    if (v === 'pelukan') { cx.fillStyle = 'rgba(40,20,50,.85)'; for (var gd = 0; gd < 9; gd++) cx.fillRect(gd * 42 - 10, 300 - ((gd * 37) % 90), 30, 200); }
    /* karakter & selimut: tiap lokasi punya properti & suasana berbeda */
    var isRanjang = v === 'kamar' || v === 'hotel' || v === 'sofa' || v === 'tv' || v === 'foreplay' || v === 'pantai' || v === 'mobil' || v === 'villa' || v === 'rooftop' || v === 'bioskop';
    var isForeplayIntro = v === 'foreplay' || !!(A.isLong && u < 0.30);
    var g2 = Math.sin(t / 210 + 1.1) * 6;
    var rr = (v === 'pelukan' || v === 'ciuman') ? 30 : 27;
    var tpA = A.castATp || s.tampilan || tampilanDariNama(A.castANama || s.namaPemain || '', gA, false);
    var tpB = A.tpB || tampilanDariNama(A.nama || '', gB, false);
    var tpC = A.tpC || (A.nama2 ? tampilanDariNama(A.nama2, A.gC || gB, false) : null);
    var tpD = A.tpD || (A.nama3 ? tampilanDariNama(A.nama3, A.gD || gB, false) : null);
    var uA = A.castAUsia || s.usiaPemain || 24, uB = A.usiaB || 24;
    var cowokDiAtas = gA === 'cowok' ? { tp: tpA, g: 'cowok', usia: uA } : { tp: tpB, g: 'cowok', usia: uB };
    var cewekDiBawah = gA === 'cewek' ? { tp: tpA, g: 'cewek', usia: uA } : { tp: tpB, g: 'cewek', usia: uB };
    if (v === 'ciuman') {
      gambarCiumanBibir(cy, tMotion, cowokDiAtas, cewekDiBawah);
    } else if (isRanjang) {
      var ritme = Math.sin(tMotion / 195);
      var naikTurun = ritme * 7.5;
      var pantulKasur = Math.max(0, -ritme) * 2.0;
      var yRanjang = (v === 'tv' ? cy + 88 : cy + 62) + (isForeplayIntro ? 0 : pantulKasur);
      /* properti alas berbeda sesuai lokasi */
      if (v === 'sofa') {
        kotakBulat(36, yRanjang - 42, 288, 66, 14, '#325a66');
        kotakBulat(28, yRanjang - 6, 26, 78, 10, '#274852');
        kotakBulat(306, yRanjang - 6, 26, 78, 10, '#274852');
        kotakBulat(54, yRanjang + 18, 252, 46, 10, '#3e6e7c');
        kotakBulat(58, yRanjang - 8 + pantulKasur * 0.4, 54, 24, 10, '#f2c14e');
      } else if (v === 'tv') {
        kotakBulat(26, yRanjang + 22, 308, 46, 16, '#3b2e4a');
        kotakBulat(54, yRanjang + 14, 252, 26, 10, '#54416b');
        kotakBulat(58, yRanjang - 6 + pantulKasur * 0.4, 56, 24, 10, '#cbd5e1');
      } else {
        kotakBulat(38, cy - 10, 22, 135, 8, v === 'hotel' ? '#4f224d' : '#5b3b2c');
        kotakBulat(46, yRanjang + 36, 276, 36, 10, v === 'hotel' ? '#3d1c3d' : '#4a3125');
        kotakBulat(54, yRanjang + 18, 262, 26, 8, '#f6f2eb');
        kotakBulat(56, yRanjang - 10 + (isForeplayIntro ? 0 : pantulKasur * 0.4), 62, 26, 11, '#ffffff');
      }
      var wrnSel = v === 'hotel' ? '#7a2a5e' : v === 'sofa' ? '#2c6a6a' : v === 'tv' ? '#3b4e8c' : v === 'foreplay' ? '#9e2a54' : '#b04a68';
      var wrnSelTua = v === 'hotel' ? '#5c1d46' : v === 'sofa' ? '#1f4f4f' : v === 'tv' ? '#29386b' : v === 'foreplay' ? '#751c3c' : '#8c3550';
      if (isForeplayIntro) {
        gambarAdeganForeplay(yRanjang, t, cowokDiAtas, cewekDiBawah, wrnSel, wrnSelTua);
      } else {
        /* P76 (Poin 5): Posisi HB di Ranjang — Wajah kita di kiri menghadap kanan (tampak jelas dari samping!) & wajah pasangan di sebelah kanan menghadap kiri, bibir/pipi saling menempel mesra! */
        var isPlayerBoy = gA === 'cowok';
        var isPartnerBoy = gB === 'cowok';
        var klKita = (tpA && tpA.kulitHex) || (isPlayerBoy ? '#fff3ea' : '#fff5ee');
        var klPas = (tpB && tpB.kulitHex) || (isPartnerBoy ? '#fff3ea' : '#fff5ee');
        var rapat = Math.sin(t / 360) * 1.4;

        var isSoloOf = !!(isOfCam && A.soloOf);
        var gayaHb = A.gaya || 'romantis';
        var napasS = Math.sin(t / 420) * 1.8;
        /* P280: Selalu tentukan siapa COWOK dan siapa CEWEK secara objektif (tidak tertukar antara pemain vs NPC!) */
        var charCwo = (gA === 'cowok')
          ? { tp: tpA, usia: uA, kulit: klKita, isPlayer: true }
          : { tp: tpB, usia: uB, kulit: klPas, isPlayer: false };
        var charCwk = (gA === 'cewek')
          ? { tp: tpA, usia: uA, kulit: klKita, isPlayer: true }
          : { tp: tpB, usia: uB, kulit: klPas, isPlayer: false };
        var pxKita = 132, pyKita = yRanjang - 26;
        var selimutKustom = false;

        if (!isSoloOf && gayaHb === 'cewek_atas') {
          /* P280 Poin 2: CEWEK DI ATAS — cowok berbaring di bantal kiri, cewek duduk di atas pinggang cowok (naik-turun) ditutupi selimut sepunggung; kedua wajah 100% jelas! */
          selimutKustom = true;
          var gyAtas = Math.sin(tMotion / 220) * 5.2;
          /* Tubuh cowok berbaring datar di bawah */
          cx.fillStyle = charCwo.kulit; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
          cx.beginPath(); cx.moveTo(92, yRanjang + 10); cx.quadraticCurveTo(160, yRanjang + 4, 246, yRanjang + 12); cx.lineTo(246, yRanjang + 26); cx.lineTo(92, yRanjang + 26); cx.closePath(); cx.fill(); cx.stroke();
          /* Kepala cowok nyaman di bantal kiri (100% tidak tertutup selimut) */
          gambarKepalaProfilAnime(106, yRanjang - 14 + napasS * 0.25, 1.24, true, 1, -0.20, charCwo.tp, charCwo.usia);
          /* Selimut bagian bawah menutupi kaki cowok */
          cx.fillStyle = wrnSel;
          cx.beginPath(); cx.moveTo(118, yRanjang + 16); cx.quadraticCurveTo(210, yRanjang + 10, 312, yRanjang + 18); cx.lineTo(312, yRanjang + 68); cx.lineTo(66, yRanjang + 68); cx.lineTo(66, yRanjang + 22); cx.closePath(); cx.fill();
          /* Cewek duduk di atas pinggang cowok (naik-turun halus), ditutupi selimut sepunggung */
          var cxCwk = 186, cyCwk = yRanjang - 10 + gyAtas;
          _rrAnime(cx, cxCwk - 15, cyCwk - 34, 30, 44, 11, charCwk.kulit, '#3b2826');
          /* Selimut menyelubungi punggung hingga pinggang cewek */
          cx.fillStyle = wrnSel;
          cx.beginPath();
          cx.moveTo(cxCwk - 18, cyCwk - 14);
          cx.quadraticCurveTo(cxCwk + 12, cyCwk - 22, cxCwk + 24, cyCwk + 6);
          cx.lineTo(cxCwk + 30, yRanjang + 36);
          cx.lineTo(cxCwk - 26, yRanjang + 36);
          cx.closePath(); cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,.32)'; cx.lineWidth = 3.5; cx.beginPath(); cx.moveTo(cxCwk - 18, cyCwk - 14); cx.quadraticCurveTo(cxCwk + 10, cyCwk - 20, cxCwk + 22, cyCwk + 4); cx.stroke();
          /* Kepala cewek di atas bahu (100% bebas dari selimut) */
          gambarKepalaProfilAnime(cxCwk - 4, cyCwk - 48, 1.28, false, -1, 0.14 + gyAtas * 0.015, charCwk.tp, charCwk.usia);
          /* Lengan cowok memegang pinggang cewek */
          cx.lineCap = 'round';
          cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.4;
          cx.beginPath(); cx.moveTo(126, yRanjang + 8); cx.quadraticCurveTo(154, yRanjang + 2, cxCwk - 12, cyCwk + 6); cx.stroke();
          cx.strokeStyle = charCwo.kulit; cx.lineWidth = 6.6;
          cx.beginPath(); cx.moveTo(126, yRanjang + 8); cx.quadraticCurveTo(154, yRanjang + 2, cxCwk - 12, cyCwk + 6); cx.stroke();
          pxKita = charCwk.isPlayer ? (cxCwk - 4) : 106;
          pyKita = charCwk.isPlayer ? (cyCwk - 48) : (yRanjang - 14);
        } else if (!isSoloOf && gayaHb === 'duduk_peluk') {
          /* P280 Poin 3: DUDUK BERPELUKAN — selimut DIAM rapi di pinggang, KARAKTER CEWEK yang naik-turun (baik cewek = pemain maupun cewek = NPC!) */
          selimutKustom = true;
          var gyDuduk = Math.sin(tMotion / 230) * 5.2;
          /* Cowok duduk tegak stabil di kiri */
          _rrAnime(cx, 146, yRanjang - 42, 32, 56, 11, charCwo.kulit, '#3b2826');
          gambarKepalaProfilAnime(166, yRanjang - 58 + napasS * 0.2, 1.28, true, 1, 0.18, charCwo.tp, charCwo.usia);
          /* Cewek duduk berhadapan di pangkuan/sisi kanan & NAIK-TURUN! */
          var yCwkD = yRanjang - 40 + gyDuduk;
          _rrAnime(cx, 180, yCwkD, 30, 54, 11, charCwk.kulit, '#3b2826');
          gambarKepalaProfilAnime(188, yCwkD - 16, 1.26, false, -1, -0.20, charCwk.tp, charCwk.usia);
          /* Lengan saling memeluk */
          cx.lineCap = 'round';
          cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.8;
          cx.beginPath(); cx.moveTo(156, yRanjang - 24); cx.quadraticCurveTo(178, yRanjang - 14 + gyDuduk * 0.4, 202, yCwkD + 20); cx.stroke();
          cx.strokeStyle = charCwo.kulit; cx.lineWidth = 7.0;
          cx.beginPath(); cx.moveTo(156, yRanjang - 24); cx.quadraticCurveTo(178, yRanjang - 14 + gyDuduk * 0.4, 202, yCwkD + 20); cx.stroke();
          /* Selimut DIAM rapi melilit pinggang/bawah (tidak bergoyang & tidak menutupi wajah!) */
          cx.fillStyle = wrnSel;
          cx.beginPath(); cx.moveTo(122, yRanjang + 8); cx.quadraticCurveTo(180, yRanjang + 2, 238, yRanjang + 8); cx.lineTo(256, yRanjang + 68); cx.lineTo(104, yRanjang + 68); cx.closePath(); cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,.32)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(124, yRanjang + 8); cx.quadraticCurveTo(180, yRanjang + 3, 236, yRanjang + 8); cx.stroke();
          pxKita = charCwk.isPlayer ? 188 : 166;
          pyKita = charCwk.isPlayer ? (yCwkD - 16) : (yRanjang - 58);
        } else if (!isSoloOf && gayaHb === 'tatap_mesra') {
          /* P280: Saling Menatap & Membelai Pipi — wajah 100% di atas selimut */
          selimutKustom = true;
          var belai = Math.sin(tMotion / 350) * 2.4;
          cx.fillStyle = charCwo.kulit; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
          cx.beginPath(); cx.moveTo(86, yRanjang + 12); cx.quadraticCurveTo(118, yRanjang - 2, 152, yRanjang + 14); cx.lineTo(152, yRanjang + 26); cx.lineTo(86, yRanjang + 26); cx.closePath(); cx.fill(); cx.stroke();
          cx.fillStyle = charCwk.kulit;
          cx.beginPath(); cx.moveTo(164, yRanjang + 14); cx.quadraticCurveTo(196, yRanjang - 2, 230, yRanjang + 12); cx.lineTo(230, yRanjang + 26); cx.lineTo(164, yRanjang + 26); cx.closePath(); cx.fill(); cx.stroke();
          gambarKepalaProfilAnime(134 + belai * 0.4, yRanjang - 18 + napasS * 0.2, 1.28, true, 1, 0.12, charCwo.tp, charCwo.usia);
          gambarKepalaProfilAnime(182 - belai * 0.4, yRanjang - 18 + napasS * 0.2, 1.28, false, -1, -0.12, charCwk.tp, charCwk.usia);
          cx.lineCap = 'round';
          cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.2;
          cx.beginPath(); cx.moveTo(132, yRanjang + 8); cx.quadraticCurveTo(152, yRanjang - 4, 168, yRanjang - 12 + belai); cx.stroke();
          cx.strokeStyle = charCwo.kulit; cx.lineWidth = 6.4;
          cx.beginPath(); cx.moveTo(132, yRanjang + 8); cx.quadraticCurveTo(152, yRanjang - 4, 168, yRanjang - 12 + belai); cx.stroke();
          /* Selimut tenang di bawah dada, tidak pernah menyentuh wajah */
          cx.fillStyle = wrnSel;
          cx.beginPath(); cx.moveTo(72, yRanjang + 16); cx.quadraticCurveTo(188, yRanjang + 10 + napasS * 0.3, 312, yRanjang + 18); cx.lineTo(312, yRanjang + 68); cx.lineTo(72, yRanjang + 68); cx.closePath(); cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,.32)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(74, yRanjang + 16); cx.quadraticCurveTo(188, yRanjang + 11 + napasS * 0.3, 310, yRanjang + 18); cx.stroke();
          pxKita = charCwo.isPlayer ? 134 : 182;
          pyKita = yRanjang - 18;
        } else {
          /* P280 Poin 1 & 4: GAYA NORMAL — CEWEK SELALU DI BAWAH (bantal), COWOK DI ATAS menimpa & berciuman; selimut menutupi tubuh bagian bawah/punggung, TIDAK PERNAH menutupi wajah! */
          selimutKustom = true;
          if (!isSoloOf) {
            /* Tubuh Cewek berbaring di bawah */
            cx.fillStyle = charCwk.kulit; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
            cx.beginPath();
            cx.moveTo(96, yRanjang + 12 + pantulKasur * 0.35);
            cx.quadraticCurveTo(152, yRanjang + 4 + pantulKasur * 0.4, 218, yRanjang + 12 + pantulKasur * 0.35);
            cx.lineTo(218, yRanjang + 26); cx.lineTo(96, yRanjang + 26); cx.closePath(); cx.fill(); cx.stroke();
          }
          /* Tubuh Cowok di atas menimpa Cewek */
          var klAtas = isSoloOf ? klKita : charCwo.kulit;
          cx.fillStyle = klAtas; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1.15;
          cx.beginPath();
          cx.moveTo(isSoloOf ? 124 : 114, yRanjang - 4 + naikTurun * 0.45);
          cx.quadraticCurveTo(isSoloOf ? 156 : 162, yRanjang - 18 + naikTurun * 0.55, isSoloOf ? 192 : 216, yRanjang + 8 + naikTurun * 0.35);
          cx.lineTo(isSoloOf ? 192 : 216, yRanjang + 22); cx.lineTo(isSoloOf ? 124 : 114, yRanjang + 16); cx.closePath(); cx.fill(); cx.stroke();
          /* Wajah Cewek di bawah (menengadah di bantal) & Wajah Cowok di atas (menunduk berciuman) — 100% di atas selimut! */
          if (!isSoloOf) {
            gambarKepalaProfilAnime(112 + rapat * 0.3, yRanjang - 13 + pantulKasur * 0.35, 1.24, false, 1, -0.26 - ritme * 0.03, charCwk.tp, charCwk.usia);
          }
          var pxAtas = (isSoloOf ? 152 : 131) - rapat * 0.55, pyAtas = yRanjang - 26 + naikTurun * 0.45;
          gambarKepalaProfilAnime(pxAtas, pyAtas, 1.28, isSoloOf ? isPlayerBoy : true, -1, 0.30 + ritme * 0.035, isSoloOf ? tpA : charCwo.tp, isSoloOf ? uA : charCwo.usia);
          /* Lengan merangkul bahu */
          cx.lineCap = 'round';
          cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.6;
          cx.beginPath(); cx.moveTo(136, yRanjang - 2 + naikTurun * 0.4); cx.quadraticCurveTo(154, yRanjang + 8 + naikTurun * 0.3, 174, yRanjang + 6 + pantulKasur * 0.3); cx.stroke();
          cx.strokeStyle = klAtas; cx.lineWidth = 6.8;
          cx.beginPath(); cx.moveTo(136, yRanjang - 2 + naikTurun * 0.4); cx.quadraticCurveTo(154, yRanjang + 8 + naikTurun * 0.3, 174, yRanjang + 6 + pantulKasur * 0.3); cx.stroke();
          /* Selimut mulai di x=156 (dada/punggung ke kaki), HANYA bagian tengah-bawah (x=185..285) yang naik-turun, wajah 100% bebas! */
          cx.fillStyle = wrnSel;
          cx.beginPath();
          cx.moveTo(154, yRanjang + 10);
          cx.bezierCurveTo(188, yRanjang - 4 + naikTurun * 0.72, 236, yRanjang - 8 + naikTurun * 0.85, 282, yRanjang + 8 + naikTurun * 0.4);
          cx.lineTo(314, yRanjang + 18); cx.lineTo(314, yRanjang + 68); cx.lineTo(66, yRanjang + 68); cx.lineTo(66, yRanjang + 22);
          cx.closePath(); cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,.34)'; cx.lineWidth = 4.5; cx.beginPath();
          cx.moveTo(154, yRanjang + 10); cx.quadraticCurveTo(214, yRanjang - 2 + naikTurun * 0.7, 280, yRanjang + 9 + naikTurun * 0.4); cx.stroke();
          cx.strokeStyle = wrnSelTua; cx.lineWidth = 2.4; cx.beginPath();
          cx.moveTo(164, yRanjang + 26 + naikTurun * 0.25); cx.quadraticCurveTo(228, yRanjang + 12 + naikTurun * 0.45, 296, yRanjang + 30); cx.stroke();
          pxKita = (isSoloOf || charCwo.isPlayer) ? pxAtas : 112;
          pyKita = (isSoloOf || charCwo.isPlayer) ? pyAtas : (yRanjang - 13);
        }
        if (isOfCam && A.privasiOf && A.privasiOf !== 'full_face') {
          cx.save();
          if (A.privasiOf === 'topeng') {
            kotakBulat(pxKita - 5, pyKita - 6, 18, 9, 4, '#111827');
            cx.strokeStyle = '#facc15'; cx.lineWidth = 1.1; cx.strokeRect(pxKita - 4, pyKita - 5, 16, 7);
          } else if (A.privasiOf === 'tutup_wajah') {
            for (var mx = 0; mx < 4; mx++) for (var my = 0; my < 4; my++) {
              kotak(pxKita - 6 + mx * 4.5, pyKita - 8 + my * 4.5, 4.2, 4.2, (mx + my) % 2 ? 'rgba(253,228,210,0.92)' : 'rgba(214,175,148,0.92)');
            }
          } else if (A.privasiOf === 'tanpa_wajah') {
            kotakBulat(pxKita - 11, pyKita - 14, 25, 22, 5, 'rgba(15,23,42,0.88)');
            cx.fillStyle = '#38bdf8'; cx.font = '800 6.5px system-ui, sans-serif'; cx.textAlign = 'center'; cx.fillText('CROP', pxKita + 2, pyKita - 2);
          }
          cx.restore();
        }
        var exList = Array.isArray(A.extraPartners) && A.extraPartners.length
          ? A.extraPartners
          : (A.nama2 ? [{ nama: A.nama2, g: A.gC || gB, tp: tpC, usia: A.usiaC || 24 }].concat(A.nama3 ? [{ nama: A.nama3, g: A.gD || gB, tp: tpD, usia: A.usiaD || 24 }] : []) : []);
        var exSlot = [
          { x: 172, y: -10, s: 1.16, r: -0.22 },
          { x: 196, y: -7, s: 1.08, r: -0.26 },
          { x: 86, y: -12, s: 1.12, r: 0.22 },
          { x: 222, y: -4, s: 1.02, r: -0.24 },
          { x: 64, y: -7, s: 1.02, r: 0.24 },
          { x: 248, y: -2, s: 0.96, r: -0.22 }
        ];
        exList.slice(0, 6).forEach(function (ep, ei) {
          var sl = exSlot[ei];
          var tpEp = ep.tp || tampilanDariNama(ep.nama || ('P' + (ei + 2)), ep.g || gB, false);
          gambarKepalaProfilAnime(sl.x - rapat * 0.25, yRanjang + sl.y + pantulKasur * 0.35, sl.s, ep.g === 'cowok', sl.x < 116 ? 1 : -1, sl.r, tpEp, ep.usia || 24);
        });

        /* 4 & 5: Semua 6 gaya P280 sudah menggambar lengan & selimut presisi yang TIDAK menutupi wajah (skip selimut lama jika selimutKustom aktif!) */
        if (!selimutKustom) {
          cx.fillStyle = wrnSel;
          cx.beginPath();
          cx.moveTo(154, yRanjang + 14);
          cx.quadraticCurveTo(226, yRanjang + 6 + naikTurun * 0.5, 314, yRanjang + 18);
          cx.lineTo(314, yRanjang + 68);
          cx.lineTo(66, yRanjang + 68);
          cx.lineTo(66, yRanjang + 22);
          cx.closePath();
          cx.fill();
        }
      }
    } else if (v === 'mandi') {
      /* Kamar mandi modern + shower + tubuh penuh berpelukan di bawah pancuran air hangat */
      var gDekM = Math.sin(t / 280) * 2.2;
      kotak(24, 240, W - 48, 220, 'rgba(224,242,254,0.18)');
      kotak(W - 76, 240, 6, 95, '#94a3b8'); kotakBulat(W - 96, 240, 26, 8, 4, '#cbd5e1');
      var klAm = (tpA && tpA.kulitHex) || '#f6d5c3', klBm = (tpB && tpB.kulitHex) || '#f1c7b2';
      if (!(isOfCam && A.soloOf)) {
        _rrAnime(cx, 186 - gDekM, cy + 16, 30, 86, 11, klBm, '#3b2826');
        gambarKepalaProfilAnime(194 - gDekM, cy - 3 - Math.abs(g2) * 0.25, 1.32, gB === 'cowok', -1, -0.22, tpB, uB);
      }
      _rrAnime(cx, (isOfCam && A.soloOf ? 165 : 154) + gDekM, cy + 12, 30, 90, 11, klAm, '#3b2826');
      gambarKepalaProfilAnime((isOfCam && A.soloOf ? 180 : 168) + gDekM, cy - 8 - Math.abs(goyang) * 0.25, 1.36, gA === 'cowok', 1, 0.20, tpA, uA);
      cx.lineCap = 'round'; cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.4;
      cx.beginPath(); cx.moveTo(164 + gDekM, cy + 28); cx.quadraticCurveTo(182, cy + 36, 202 - gDekM, cy + 28); cx.stroke();
      cx.strokeStyle = klAm; cx.lineWidth = 6.6;
      cx.beginPath(); cx.moveTo(164 + gDekM, cy + 28); cx.quadraticCurveTo(182, cy + 36, 202 - gDekM, cy + 28); cx.stroke();
      for (var dr = 0; dr < 18; dr++) { cx.fillStyle = 'rgba(224,242,254,.68)'; cx.fillRect(68 + dr * 13, (t / 7 + dr * 47) % 240 + 235, 2, 13); }
      cx.fillStyle = 'rgba(235,245,250,.55)'; cx.fillRect(40, cy + 88, W - 80, 140);
    } else {
      /* Pelukan / Balkon / Ciuman: tubuh penuh berdiri berhadapan + lengan saling merangkul */
      var gDekat = Math.sin(t / 480) * 1.5;
      var klAp = (tpA && tpA.kulitHex) || '#f6d5c3', klBp = (tpB && tpB.kulitHex) || '#f1c7b2';
      if (!(isOfCam && A.soloOf)) {
        _rrAnime(cx, 184 - gDekat, cy + 16, 30, 94, 11, klBp, '#3b2826');
        gambarKepalaProfilAnime(189 - gDekat, cy - 3 - Math.abs(g2) * 0.25, 1.38, gB === 'cowok', -1, -0.22, tpB, uB);
      }
      _rrAnime(cx, (isOfCam && A.soloOf ? 165 : 154) + gDekat, cy + 12, 30, 96, 11, klAp, '#3b2826');
      gambarKepalaProfilAnime((isOfCam && A.soloOf ? 180 : 171) + gDekat, cy - 8 - Math.abs(goyang) * 0.25, 1.42, gA === 'cowok', 1, 0.20, tpA, uA);
      cx.lineCap = 'round'; cx.strokeStyle = '#3b2826'; cx.lineWidth = 8.4;
      cx.beginPath(); cx.moveTo(164 + gDekat, cy + 30); cx.quadraticCurveTo(182, cy + 38, 202 - gDekat, cy + 30); cx.stroke();
      cx.strokeStyle = klAp; cx.lineWidth = 6.6;
      cx.beginPath(); cx.moveTo(164 + gDekat, cy + 30); cx.quadraticCurveTo(182, cy + 38, 202 - gDekat, cy + 30); cx.stroke();
    }
    /* uap / hati / ciuman / api hangat */
    cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
    for (var hg = 0; hg < 8; hg++) {
      var fg = (t / 24 + hg * 22) % 100; cx.globalAlpha = Math.max(0, 1 - fg / 100) * 0.9;
      cx.fillStyle = isOfCam ? (hg % 3 === 0 ? '#34d399' : hg % 2 ? '#38bdf8' : '#ff5c8a') : v === 'mandi' ? '#ffffff' : v === 'foreplay' ? (hg % 2 ? '#ff8a5c' : '#ff5c8a') : '#ff5c8a';
      cx.font = '800 ' + (v === 'mandi' ? 22 : 22) + 'px system-ui, sans-serif';
      var sym = isOfCam ? (hg % 3 === 0 ? '💵' : hg % 2 ? '🔥' : '♥') : v === 'mandi' ? '○' : v === 'ciuman' ? (hg % 2 ? '💋' : '♥') : v === 'foreplay' ? (hg % 2 ? '🔥' : '♥') : '♥';
      cx.fillText(sym, 70 + hg * 31 + Math.sin(t / 500 + hg) * 12, cy - 40 - fg * 1.5);
    }
    cx.globalAlpha = 1;
    if (isOfCam) {
      /* P261 + P291: Kamera Sinema 4K di Atas Tripod + Perekam Nyata (Suami / Istri / Kru / Tripod) + Viewfinder REC 4K */
      var adaSosokKam = !!(A.kameramenPeran && A.kameramenPeran !== 'stand');
      var camX = adaSosokKam ? (W - 76) : (W - 54), camY = cy + 28;
      var gerakKam = Math.sin(t / 300) * 1.6;
      cx.save();
      /* Kaki Tripod */
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 4;
      cx.beginPath();
      cx.moveTo(camX, camY + 14); cx.lineTo(camX - 24, camY + 95);
      cx.moveTo(camX, camY + 14); cx.lineTo(camX + 2, camY + 98);
      cx.moveTo(camX, camY + 14); cx.lineTo(camX + 24, camY + 95);
      cx.stroke();
      /* Sosok Perekam (Suami / Istri / Kru Kameramen) berdiri mengoperasikan kamera! */
      if (adaSosokKam) {
        var opX = camX + 34, opY = camY - 12 + Math.sin(t / 380) * 1.1;
        var kamIsBoy = A.kameramenGender === 'cowok';
        var tpKam = A.kameramenTp || tampilanDariNama(A.kameramenNama || 'Kameramen', kamIsBoy ? 'cowok' : 'cewek', false);
        var uKam = A.kameramenUsia || 25;
        var kulitKam = (tpKam && tpKam.kulitHex) || '#f6d8c3';
        /* Badan / Kaos operator kamera */
        _rrAnime(cx, opX - 15, opY + 12, 32, 54, 10, A.kameramenPeran === 'suami' ? '#0f766e' : A.kameramenPeran === 'istri' ? '#be185d' : '#1e293b', '#0f172a');
        /* Celana operator */
        _rrAnime(cx, opX - 13, opY + 60, 28, 42, 6, '#1e293b', '#0f172a');
        /* Kepala asli perekam menatap layar kamera menghadap ranjang */
        gambarKepalaProfilAnime(opX - 2, opY - 6, 1.02, kamIsBoy, -1, -0.08 + gerakKam * 0.02, tpKam, uKam);
        /* Lengan kiri & kanan memegang bodi kamera + memutar fokus lensa */
        cx.lineCap = 'round';
        cx.strokeStyle = '#0f172a'; cx.lineWidth = 7.4;
        cx.beginPath(); cx.moveTo(opX - 6, opY + 24); cx.quadraticCurveTo(camX + 18, camY + 2 + gerakKam, camX - 4, camY + 2); cx.stroke();
        cx.strokeStyle = kulitKam; cx.lineWidth = 5.6;
        cx.beginPath(); cx.moveTo(opX - 6, opY + 24); cx.quadraticCurveTo(camX + 18, camY + 2 + gerakKam, camX - 4, camY + 2); cx.stroke();
      }
      /* Bodi Kamera 4K menghadap ranjang kiri */
      kotakBulat(camX - 22, camY - 14 + gerakKam * 0.25, 38, 26, 5, '#0f172a');
      kotakBulat(camX - 38, camY - 9 + gerakKam * 0.25, 18, 16, 3, '#334155'); /* Lensa Tele/Prime */
      bulat(camX - 38, camY - 1 + gerakKam * 0.25, 6.5, '#0ea5e9');
      bulat(camX - 40, camY - 3 + gerakKam * 0.25, 2.2, '#e0f2fe');
      /* Garis sorot sudut bidik kamera ke arah ranjang */
      var yBedAim = yRanjang || (cy + 62);
      cx.strokeStyle = 'rgba(56,189,248,0.16)'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.moveTo(camX - 42, camY - 3); cx.lineTo(75, yBedAim - 44); cx.lineTo(75, yBedAim + 52); cx.closePath(); cx.stroke();
      /* Layar Flip-out Monitor Kamera menyala */
      kotakBulat(camX + 16, camY - 11 + gerakKam * 0.25, 24, 17, 3, '#1e293b');
      kotak(camX + 18, camY - 9 + gerakKam * 0.25, 20, 13, '#db2777');
      bulat(camX + 26, camY - 2 + gerakKam * 0.25, 3.5, '#fde4d2');
      bulat(camX + 32, camY - 2 + gerakKam * 0.25, 3.5, '#f7d3ba');
      /* Lampu Tally Merah Kedip di Kamera (or kuning saat CUT/PREP/BREAK/WRAP) */
      var recBlink = studioAktifSyuting ? (Math.floor(t / 420) % 2 === 0) : true;
      if (recBlink) bulat(camX - 16, camY - 9 + gerakKam * 0.25, 3.2, studioAktifSyuting ? '#ef4444' : '#facc15');
      /* Produser / Sutradara, Clapperboard & Suami Penonton saat Saksi Syuting Studio (visual bersih tanpa teks menutupi karakter) */
      if (studioSaksi) {
        var prodX = 36, prodY = cy + 36 + Math.sin(t / 440) * 1.1;
        var tpProd = A.studioProduserTp || tampilanDariNama(A.studioProduser || 'Sutradara', 'cowok', false);
        _rrAnime(cx, prodX - 14, prodY + 12, 30, 50, 9, '#0f172a', '#020617');
        _rrAnime(cx, prodX - 11, prodY + 56, 24, 38, 6, '#334155', '#0f172a');
        gambarKepalaProfilAnime(prodX + 2, prodY - 6, 0.98, true, 1, -0.05, tpProd, 38);
        /* Megafon / script di tangan Produser */
        cx.fillStyle = '#f97316';
        cx.beginPath(); cx.moveTo(prodX + 14, prodY + 16); cx.lineTo(prodX + 34, prodY + 8); cx.lineTo(prodX + 34, prodY + 26); cx.closePath(); cx.fill();

        /* Clapperboard / Slate visual bersih tanpa label menutupi karakter */
        var slX = 24, slY = 204;
        kotakBulat(slX, slY + 8, 42, 26, 4, '#111827');
        var angSlate = studioFase === 'cut' || studioFase === 'prep' ? -0.28 : 0.02;
        cx.save(); cx.translate(slX, slY + 8); cx.rotate(angSlate);
        kotak(0, -6, 42, 6, '#f8fafc');
        for (var st = 0; st < 3; st++) kotak(st * 14, -6, 7, 6, '#0f172a');
        cx.restore();

        /* Suami (Pemain) Menonton Proses Syuting di Sudut Monitor VIP */
        var swX = 96, swY = cy + 68 + Math.sin(t / 520) * 0.9;
        var tpSw = A.studioSuamiTp || s.tampilan || tampilanDariNama(s.namaPemain || 'Suami', 'cowok', false);
        _rrAnime(cx, swX - 12, swY + 10, 26, 44, 8, '#0f766e', '#042f2e');
        _rrAnime(cx, swX - 10, swY + 48, 22, 34, 5, '#1e293b', '#0f172a');
        gambarKepalaProfilAnime(swX + 2, swY - 5, 0.92, (s.gender || 'cowok') === 'cowok', 1, 0.04, tpSw, s.usiaPemain || 25);
      }
      /* Bingkai Viewfinder Kamera Studio di Layar + Reticle Fokus Tengah */
      cx.strokeStyle = 'rgba(255,255,255,0.45)'; cx.lineWidth = 1.8;
      var vx0 = 18, vy0 = 166, vx1 = W - 18, vy1 = cy + 124, cl = 16;
      cx.beginPath();
      cx.moveTo(vx0, vy0 + cl); cx.lineTo(vx0, vy0); cx.lineTo(vx0 + cl, vy0);
      cx.moveTo(vx1 - cl, vy0); cx.lineTo(vx1, vy0); cx.lineTo(vx1, vy0 + cl);
      cx.moveTo(vx0, vy1 - cl); cx.lineTo(vx0, vy1); cx.lineTo(vx0 + cl, vy1);
      cx.moveTo(vx1 - cl, vy1); cx.lineTo(vx1, vy1); cx.lineTo(vx1, vy1 - cl);
      cx.stroke();
      cx.strokeStyle = 'rgba(250,204,21,0.45)'; cx.lineWidth = 1.2;
      cx.strokeRect(138 + Math.sin(t / 500) * 2, cy - 28, 36, 26);
      /* Badge REC ringkas di sudut atas saja agar wajah & tubuh karakter bersih */
      kotakBulat(20, 170, 56, 17, 6, 'rgba(15,23,42,0.72)');
      if (recBlink) bulat(29, 178.5, 3.8, studioAktifSyuting ? '#ef4444' : '#facc15');
      cx.fillStyle = '#fff'; cx.font = '800 9px system-ui, sans-serif'; cx.textAlign = 'left'; cx.textBaseline = 'middle';
      cx.fillText(studioAktifSyuting ? 'REC' : (studioFase === 'cut' ? 'CUT' : studioFase === 'prep' ? 'PREP' : studioFase === 'break' ? 'BRK' : 'WRAP'), 36, 178.5);
      var secRec = Math.floor((u * 1240) % 60), minRec = Math.floor((u * 1240) / 60);
      kotakBulat(W - 88, 170, 68, 17, 6, 'rgba(15,23,42,0.72)');
      cx.fillStyle = '#fff'; cx.textAlign = 'center';
      cx.fillText('00:' + ('0' + minRec).slice(-2) + ':' + ('0' + secRec).slice(-2), W - 54, 178.5);
      cx.restore();
    }
    var dim = Math.min(isOfCam ? 0.22 : 0.45, u * (isOfCam ? 0.3 : 0.7)); cx.fillStyle = 'rgba(20,6,20,' + dim.toFixed(2) + ')'; cx.fillRect(0, 0, W, H);
    /* judul, jam, progres (naik ke atas frame saat syuting/cam agar tidak menumpuk di karakter) */
    var jm = s.menit % 1440, jj = ('0' + Math.floor(jm / 60)).slice(-2) + '.' + ('0' + Math.floor(jm % 60)).slice(-2);
    if (!isOfCam && !studioSaksi) {
      cx.textBaseline = 'middle'; cx.lineWidth = 5; cx.strokeStyle = 'rgba(30,12,28,.75)'; cx.fillStyle = '#fff';
      cx.font = '800 20px "Baloo 2", "Nunito", system-ui, sans-serif';
      var namaRanjang = A.istriDanPriaSaja
        ? ((A.castANama || 'Istri') + ' & ' + (A.nama || 'Pria'))
        : (A.nama ? (A.nama + (A.nama2 ? ' & ' + A.nama2 : '') + (A.nama3 ? ' & ' + A.nama3 : '')) : '');
      var jd = A.istriDanPriaSaja
        ? ('🔥 ' + namaRanjang + ' Berdua')
        : ((v === 'ciuman' ? 'Ciuman hangat' : isForeplayIntro ? 'Foreplay romantis' : A.nama3 ? 'Waktu hangat ber-4' : A.nama2 ? 'Waktu hangat bertiga' : (HB_JUDUL[v] || 'Waktu berdua')) + (namaRanjang ? ' · ' + namaRanjang : ''));
      cx.textAlign = 'center';
      cx.strokeText(jd, W / 2, 212); cx.fillText(jd, W / 2, 212);
      cx.font = '800 13.5px "Nunito", system-ui, sans-serif'; cx.strokeText('Pukul ' + jj, W / 2, 238); cx.fillText('Pukul ' + jj, W / 2, 238);
      kotakBulat(70, 256, 220, 8, 4, 'rgba(255,255,255,.3)'); kotakBulat(70, 256, Math.max(8, 220 * u), 8, 4, '#ff5c8a');
    } else {
      kotakBulat(70, 148, 220, 6, 3, 'rgba(255,255,255,.28)'); kotakBulat(70, 148, Math.max(8, 220 * u), 6, 3, A.isPornhubCam ? '#f97316' : '#ec4899');
    }
  }
  function isHbDiRanjangRumah(s) {
    var A = s && s.hbAnim;
    if (!A) return false;
    var v = A.varian || 'kamar';
    if (v === 'hotel' || A.hotelId) return true;
    if (s.posisi !== 'kos') return false;
    if (A.studioSaksi) return true;
    if (A.onlyfansCam || A.isPornhubCam || A.sgPh) return false;
    if (A.mesra && (v === 'ciuman' || v === 'foreplay')) return true; /* P468: ciuman & cium leher langsung di tempat (karakter asli), tanpa pindah tayangan */
    return v === 'kamar' || v === 'foreplay' || v === 'sofa' || v === 'tv';
  }
  var HB_GARIS = 'rgba(120,72,62,0.28)';
  function _hbBulatPath(x, y, w, h, r) {
    var rr = Math.min(r || 0, w / 2, h / 2);
    cx.beginPath();
    cx.moveTo(x + rr, y);
    cx.lineTo(x + w - rr, y); cx.quadraticCurveTo(x + w, y, x + w, y + rr);
    cx.lineTo(x + w, y + h - rr); cx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    cx.lineTo(x + rr, y + h); cx.quadraticCurveTo(x, y + h, x, y + h - rr);
    cx.lineTo(x, y + rr); cx.quadraticCurveTo(x, y, x + rr, y);
    cx.closePath();
  }
  /* anggota badan manusia: dicap lingkaran berukuran mengecil (paha besar -> lutut -> betis -> pergelangan), tanpa garis pembatas di dalam */
  function _hbCap(pts, wf, kl, tepiW, tanpaPangkalTepi) {
    /* pts = titik jalur [[x,y],...]; wf(t)=lebar pada t 0..1 */
    var tot = 0, seg = [], k;
    for (k = 1; k < pts.length; k++) { var l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(l); tot += l; }
    var step = 0.7, n = Math.max(2, Math.ceil(tot / step)), q, run, si, f, x, y, t, tw;
    cx.fillStyle = (kl === HB_GARIS || (typeof kl === 'string' && kl.indexOf('rgba(120,72,62') === 0)) ? '#b58878' : kl;
    for (q = 0; q <= n; q++) {
      t = q / n; run = t * tot; si = 0;
      while (si < seg.length - 1 && run > seg[si]) { run -= seg[si]; si++; }
      f = seg[si] ? Math.min(1, run / seg[si]) : 0;
      x = pts[si][0] + (pts[si + 1][0] - pts[si][0]) * f; y = pts[si][1] + (pts[si + 1][1] - pts[si][1]) * f;
      tw = (tanpaPangkalTepi && tepiW) ? (t < 0.14 ? 0 : t < 0.30 ? tepiW * ((t - 0.14) / 0.16) : tepiW) : (tepiW || 0);
      cx.beginPath(); cx.arc(x, y, Math.max(0.6, wf(t) / 2 + tw), 0, Math.PI * 2); cx.fill();
    }
  }
  function _hbSampelKurva(x0, y0, xm, ym, x1, y1) {
    var a = [], q; for (q = 0; q <= 16; q++) { var t = q / 16, u = 1 - t; a.push([u * u * x0 + 2 * u * t * xm + t * t * x1, u * u * y0 + 2 * u * t * ym + t * t * y1]); }
    return a;
  }
  function _hbLebarKaki(tb) {
    return function (t) {
      return tb * (1.36 - 0.50 * t + 0.14 * Math.exp(-Math.pow((t - 0.16) / 0.15, 2)) - 0.08 * Math.exp(-Math.pow((t - 0.48) / 0.07, 2)) + 0.18 * Math.exp(-Math.pow((t - 0.66) / 0.11, 2)) - 0.12 * Math.exp(-Math.pow((t - 0.91) / 0.06, 2)));
    };
  }
  function _hbLebarLengan(tb) {
    return function (t) {
      return tb * (1.16 - 0.34 * t + 0.10 * Math.exp(-Math.pow((t - 0.56) / 0.14, 2)) - 0.10 * Math.exp(-Math.pow((t - 0.92) / 0.07, 2)));
    };
  }
  function _hbKapsul(x0, y0, x1, y1, kl, tebal, tepi) {
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (tepi) {
      cx.strokeStyle = HB_GARIS; cx.lineWidth = tebal + 0.9;
      cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
    }
    cx.strokeStyle = kl; cx.lineWidth = tebal;
    cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
  }
  function _hbKurva(x0, y0, xm, ym, x1, y1, kl, tebal, tepi) {
    var pts = _hbSampelKurva(x0, y0, xm, ym, x1, y1), kaki = tebal >= 5.5, wf = kaki ? _hbLebarKaki(tebal) : _hbLebarLengan(tebal);
    if (kl === HB_GARIS) { _hbCap(pts, wf, HB_GARIS, 0.8); return; }
    if (tepi) _hbCap(pts, wf, HB_GARIS, 0.8);
    _hbCap(pts, wf, kl, 0);
    if (!kaki) { cx.fillStyle = kl; if (tepi) { cx.beginPath(); cx.arc(x1, y1, tebal * 0.50 + 0.4, 0, Math.PI * 2); cx.fillStyle = '#b58878'; cx.fill(); } cx.beginPath(); cx.arc(x1, y1, tebal * 0.50, 0, Math.PI * 2); cx.fillStyle = kl; cx.fill(); }
  }
  function _hbTulangKaki(pts, kl, tebal, tepiColor, tanpaPangkalTepi) {
    var wf = tebal >= 5.5 ? _hbLebarKaki(tebal) : _hbLebarLengan(tebal);
    if (tepiColor) { _hbCap(pts, wf, tepiColor, 0.8, tanpaPangkalTepi); }
    if (kl !== HB_GARIS) _hbCap(pts, wf, kl, 0, tanpaPangkalTepi);
  }
  /* Gambar siluet tubuh + kaki dengan garis tepi lembut tanpa garis hitam tebal */
  var _hbLintasan = 0;
  function _hbTubuhDanKaki(kl, gambarTepianFn, gambarIsiFn) {
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.strokeStyle = HB_GARIS; cx.lineWidth = 0.9;
    gambarTepianFn();
    /* lintasan 1: hanya garis tepi (anggota & badan) -> lintasan 2: isi semua dengan satu warna kulit = tanpa garis pembatas di dalam */
    _hbLintasan = 1; cx.save(); gambarIsiFn(); cx.restore();
    _hbLintasan = 2; cx.fillStyle = kl; gambarIsiFn(); _hbLintasan = 0;
  }
  /* badan samping bersama (sama dengan bentuk pengendara di pangkalan): dada di depan, pinggang ramping, bokong di belakang; cowok tegap datar. fs = sisi depan (+1/-1 terhadap normal kiri sumbu pinggul->bahu) */
  function _hbBadanSamping(hx, hy, sx, sy, kl, cewek, fs, skala, lengkung) {
    var dx = sx - hx, dy = sy - hy, L = Math.sqrt(dx * dx + dy * dy) || 1, tx = dx / L, ty = dy / L, nx = -ty * fs, ny = tx * fs, K = skala || 1;
    function gs(t, c, w) { var d = (t - c) / w; return Math.exp(-d * d); }
    function ec(t) { return t < 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(t / 0.18, 2))) : t > 1 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 1) / 0.08, 2))) : 1; }
    /* Proporsi anatomi manusia: cewek pinggang ramping + dada & bokong membulat mulus; cowok bahu bidang meruncing ke pinggul */
    function dpn(t) { return K * ec(t) * (cewek ? 2.1 + 4.1 * gs(t, 0.70, 0.16) + 1.1 * gs(t, 0.06, 0.20) + 0.3 * t : 3.8 + 1.4 * gs(t, 0.74, 0.20)); }
    function blk(t) { return K * ec(t) * (cewek ? 2.2 + 3.4 * gs(t, 0.04, 0.24) + 0.9 * gs(t, 0.84, 0.16) : 4.0 + 0.9 * gs(t, 0.78, 0.22)); }
    var n = 30, k, t, bend, px, py, a = [], b = [];
    for (k = 0; k <= n; k++) {
      t = -0.18 + 1.26 * k / n;
      bend = (lengkung && t > 0 && t < 1) ? Math.sin(Math.PI * t) * lengkung : 0;
      px = hx + tx * t * L + nx * bend;
      py = hy + ty * t * L + ny * bend;
      a.push([px - nx * blk(t), py - ny * blk(t)]);
      b.push([px + nx * dpn(t), py + ny * dpn(t)]);
    }
    cx.beginPath(); cx.moveTo(a[0][0], a[0][1]);
    for (k = 1; k <= n; k++) cx.lineTo(a[k][0], a[k][1]);
    for (k = n; k >= 0; k--) cx.lineTo(b[k][0], b[k][1]);
    cx.closePath();
    if (_hbLintasan === 1) { cx.strokeStyle = '#b58878'; cx.lineWidth = 2.0; cx.lineJoin = 'round'; cx.stroke(); return; }
    cx.fillStyle = kl; cx.fill();
    /* Bayangan & highlight anatomis 3D agar tubuh tampak nyata & berdimensi */
    cx.save();
    cx.clip();
    var mxB = (hx + sx) * 0.5, myB = (hy + sy) * 0.5;
    var grSh = cx.createLinearGradient(mxB - nx * 6.5 * K, myB - ny * 6.5 * K, mxB + nx * 6.5 * K, myB + ny * 6.5 * K);
    grSh.addColorStop(0, 'rgba(110,55,40,0.16)');
    grSh.addColorStop(0.55, 'rgba(255,245,238,0)');
    grSh.addColorStop(0.92, 'rgba(255,248,242,0.15)');
    cx.fillStyle = grSh;
    cx.fillRect(Math.min(hx, sx) - 24, Math.min(hy, sy) - 24, Math.abs(sx - hx) + 48, Math.abs(sy - hy) + 48);
    if (cewek) {
      var bxD = hx + tx * 0.61 * L + nx * ((lengkung ? Math.sin(Math.PI * 0.61) * lengkung : 0) + 1.8 * K);
      var byD = hy + ty * 0.61 * L + ny * ((lengkung ? Math.sin(Math.PI * 0.61) * lengkung : 0) + 1.8 * K);
      cx.strokeStyle = 'rgba(128,66,52,0.22)'; cx.lineWidth = Math.max(0.8, 1.05 * K); cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(bxD - tx * 1.4 * K, byD - ty * 1.4 * K);
      cx.quadraticCurveTo(bxD + nx * 2.8 * K, byD + ny * 2.8 * K, bxD + tx * 1.6 * K + nx * 4.4 * K, byD + ty * 1.6 * K + ny * 4.4 * K);
      cx.stroke();
    } else {
      var pxM = hx + tx * 0.63 * L + nx * ((lengkung ? Math.sin(Math.PI * 0.63) * lengkung : 0) + 1.2 * K);
      var pyM = hy + ty * 0.63 * L + ny * ((lengkung ? Math.sin(Math.PI * 0.63) * lengkung : 0) + 1.2 * K);
      cx.strokeStyle = 'rgba(120,66,52,0.18)'; cx.lineWidth = Math.max(0.8, 1.0 * K); cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(pxM - tx * 0.8 * K, pyM - ty * 0.8 * K);
      cx.lineTo(pxM + nx * 3.8 * K, pyM + ny * 3.8 * K);
      cx.stroke();
    }
    cx.restore();
  }
  function _hbEks(t, fase) {
    var f = fase || 0;
    var s1 = Math.sin(t / 640 + f);
    var s2 = Math.sin(t / 460 + f * 1.3);
    return {
      merem: s1 > 0.12,
      ekspresi: s2 > 0.28 ? 'mesra' : (s2 > -0.35 ? 'senyum' : 'netral'),
      ronaHb: 0.42 + 0.18 * Math.sin(t / 520 + f),
      tanpaLeher: true,
      t: t
    };
  }
  function _hbLendir(x, yKasur, t, faseOff) {
    var f = 0.86 + 0.14 * Math.sin((t / 520) + (faseOff || 0));
    cx.save();
    cx.fillStyle = 'rgba(240,248,255,0.52)';
    cx.beginPath(); cx.ellipse(x, yKasur, 7.6 * f, 2.2 * f, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.72)';
    cx.beginPath(); cx.ellipse(x - 1.4, yKasur - 0.3, 3.8 * f, 1.0 * f, -0.05, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(x + 5.8, yKasur + 0.7, 1.6, 0.65, 0.1, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function gambarHbTubuhDiRanjang(xKasur, yBantal, t, pBawah, pAtas, gaya, opsi) {
    if (g.KK_ADEGAN_HB && g.KK_ADEGAN_HB.gambarHbTubuhDiRanjang) return g.KK_ADEGAN_HB.gambarHbTubuhDiRanjang(cx, xKasur, yBantal, t, pBawah, pAtas, gaya, opsi);
    opsi = opsi || {};
    /* Kecepatan & kedalaman ayunan pinggul dinamis variatif (pelan lembut -> jeda -> cepat intens) */
    var faseDinamis = (t / 210) + 4.4 * Math.sin(t / 1380) + 1.8 * Math.sin(t / 620);
    var ritme = Math.sin(faseDinamis);
    var ritmeAmp = 0.72 + 0.38 * Math.sin(t / 1050);
    var napas = Math.sin(t / 440) * 1.0;
    var klBawah = (pBawah.tp && pBawah.tp.kulitHex) || '#f6d5c3';
    var klAtas = (pAtas.tp && pAtas.tp.kulitHex) || '#f1c7b2';
    var klBawahJauh = geserHex(klBawah, -14);
    var klAtasJauh = geserHex(klAtas, -14);
    var yKas = yBantal + 12;
    var cwkBawah = pBawah.gender === 'cewek';
    var eB = _hbEks(t, 0.2), eA = _hbEks(t, 1.4);
    cx.save();

    if (gaya === 'duduk_peluk') {
      /* DUDUK BERPELUKAN: pantat cewek tertahan rapi di atas paha cowok (tidak keluar jalur), tubuh menempel rapat */
      var gerakP = ritme * 2.4;
      var xD = xKasur + 45, yD = yKas + 6;
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xD + 1, yD - 2], [xD + 22, yD - 5], [xD + 42, yD + 4]], HB_GARIS, 8.2, HB_GARIS);
      }, function () {
        _hbTulangKaki([[xD + 1, yD - 2], [xD + 22, yD - 5], [xD + 42, yD + 4]], klBawah, 8.0);
        _hbBadanSamping(xD, yD - 2, xD, yD - 34, klBawah, pBawah.gender !== 'cowok', 1, 1.46);
        _hbKapsul(xD, yD - 33, xD, yD - 41, klBawah, 3.8);
      });
      gambarKepalaPotret(xD - 1, yD - 46, 10.6, pBawah.gender, pBawah.tp, Object.assign({ rot: 0.16, usia: pBawah.usia }, eB));

      var xAD = xD + 12.5, yBahuD = yD - 34 + gerakP * 0.2, yPingD = yD - 12 + gerakP;
      _hbTubuhDanKaki(klAtas, function () {
        _hbTulangKaki([[xAD - 1, yPingD + 1], [xAD - 11, yD - 2], [xAD - 2, yD + 4]], HB_GARIS, 7.2, HB_GARIS);
        _hbTulangKaki([[xAD + 2, yPingD + 2], [xAD + 10, yD - 1], [xAD + 22, yD + 4]], HB_GARIS, 7.8, HB_GARIS);
      }, function () {
        /* Kaki jauh ke depan, kaki dekat membuka ke kanan agar pertemuan panggul terlihat */
        _hbTulangKaki([[xAD - 1, yPingD + 1], [xAD - 11, yD - 2], [xAD - 2, yD + 4]], klAtasJauh, 7.0);
        _hbBadanSamping(xAD, yPingD, xAD - 1, yBahuD, klAtas, pAtas.gender !== 'cowok', -1, 1.50);
        _hbKapsul(xAD - 1, yBahuD + 1, xAD, yBahuD - 7, klAtas, 3.6);
        _hbTulangKaki([[xAD + 2, yPingD + 2], [xAD + 10, yD - 1], [xAD + 22, yD + 4]], klAtas, 7.6);
      });
      /* Kapsul tampak jelas masuk dari pangkuan cowok ke panggul cewek */
      _hbKapsul(xD + 5, yD - 4.5, xAD - 2, yPingD + 1.5, klBawah, 3.5, true);
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.58)'; cx.lineWidth = 1.3; cx.lineCap = 'round';
      cx.beginPath(); cx.arc(xAD - 2, yPingD + 0.8, 2.4, Math.PI * 0.12, Math.PI * 0.88); cx.stroke();
      cx.restore();
      gambarKepalaPotret(xAD + 1, yBahuD - 12, 10.4, pAtas.gender, pAtas.tp, Object.assign({ rot: -0.20, usia: pAtas.usia }, eA));
      _hbLendir(xD + 10, yKas + 6, t, 0.15);
      _hbKurva(xD + 3, yD - 24, xD + 10, yD - 18, xAD + 4, yPingD - 3, klBawah, 4.0, true);
      _hbKurva(xAD - 3, yBahuD + 3, xD + 6, yD - 28, xD - 5, yD - 24, klAtas, 3.8, true);
    } else if (gaya === 'doggy') {
      /* DOGGY STYLE 3/4 BELAKANG-SAMPING: kedua belahan bokong cewek terlihat jelas, kapsul masuk tepat di belahan tengah */
      var dorongD = ritme * 4.0 * ritmeAmp;
      var xCwk = xKasur + 57, yPingCwk = yKas - 20, yBahuCwkD = yKas - 10;
      _hbTulangKaki([[xCwk + 40, yBahuCwkD], [xCwk + 35, yKas + 2], [xCwk + 49, yKas + 3]], klBawahJauh, 3.5, HB_GARIS, true);
      /* Sisi jauh: kaki jauh & belahan bokong atas/kiri sedikit menghadap kamera */
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xCwk - 2, yPingCwk - 2], [xCwk + 2, yKas + 1], [xCwk - 13, yKas + 3]], HB_GARIS, 7.0, HB_GARIS);
      }, function () {
        _hbTulangKaki([[xCwk - 2, yPingCwk - 2], [xCwk + 2, yKas + 1], [xCwk - 13, yKas + 3]], klBawahJauh, 7.0);
        cx.fillStyle = klBawahJauh; cx.strokeStyle = '#b58878'; cx.lineWidth = 1.0;
        cx.beginPath(); cx.ellipse(xCwk - 2.5, yPingCwk - 4.2, 6.0, 4.8, -0.18, 0, Math.PI * 2); cx.fill(); cx.stroke();
        _hbBadanSamping(xCwk + 1, yPingCwk + 1, xCwk + 39, yBahuCwkD, klBawah, pBawah.gender !== 'cowok', 1, 1.30, 1.8);
        _hbKapsul(xCwk + 38, yBahuCwkD - 1, xCwk + 44, yBahuCwkD - 6, klBawah, 3.4);
      });
      _hbTulangKaki([[xCwk + 36, yBahuCwkD + 1], [xCwk + 30, yKas + 3], [xCwk + 45, yKas + 4]], klBawah, 3.9, HB_GARIS, true);
      gambarKepalaPotret(xCwk + 46, yBahuCwkD - 9, 10.4, pBawah.gender, pBawah.tp, Object.assign({ rot: 0.20, usia: pBawah.usia }, eB));

      var xHipCwo = xCwk - 11 + dorongD * 0.65, yHipCwo = yPingCwk - 1.5;
      var xBahuCwo = xCwk - 2 + dorongD * 0.20, yBahuCwo = yPingCwk - 28;
      var xMasukD = xCwk - 0.5, yMasukD = yPingCwk - 1.5;
      _hbTubuhDanKaki(klAtas, function () {
        _hbTulangKaki([[xHipCwo, yHipCwo + 3], [xCwk - 14, yKas + 3], [xCwk - 34, yKas + 5]], HB_GARIS, 7.4, HB_GARIS);
        _hbKapsul(xHipCwo + 2, yHipCwo, xMasukD, yMasukD, HB_GARIS, 4.2);
      }, function () {
        _hbTulangKaki([[xHipCwo, yHipCwo + 3], [xCwk - 14, yKas + 3], [xCwk - 34, yKas + 5]], klAtas, 7.4);
        _hbKapsul(xHipCwo + 2, yHipCwo, xMasukD, yMasukD, klAtas, 3.6);
        _hbBadanSamping(xHipCwo, yHipCwo + 1, xBahuCwo, yBahuCwo, klAtas, pAtas.gender !== 'cowok', 1, 1.32);
        _hbKapsul(xBahuCwo, yBahuCwo + 1, xBahuCwo + 2, yBahuCwo - 7, klAtas, 3.6);
      });
      /* Sisi dekat: belahan bokong bawah/kanan & paha dekat di depan celah masuk (celah & kapsul tetap terbuka jelas) */
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xCwk + 3.5, yPingCwk + 2], [xCwk + 4, yKas + 3], [xCwk - 16, yKas + 5]], HB_GARIS, 7.8, HB_GARIS, true);
      }, function () {
        _hbTulangKaki([[xCwk + 3.5, yPingCwk + 2], [xCwk + 4, yKas + 3], [xCwk - 16, yKas + 5]], klBawah, 7.8, false, true);
        cx.fillStyle = klBawah;
        cx.beginPath(); cx.ellipse(xCwk + 3.2, yPingCwk + 1.8, 6.2, 4.6, 0.14, 0, Math.PI * 2); cx.fill();
      });
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.58)'; cx.lineWidth = 1.4; cx.lineCap = 'round';
      cx.beginPath(); cx.arc(xMasukD + 0.6, yMasukD, 2.6, Math.PI * 0.62, Math.PI * 1.38); cx.stroke();
      cx.restore();
      _hbLendir(xCwk - 3, yKas + 5, t, 0);
      gambarKepalaPotret(xBahuCwo + 3, yBahuCwo - 11, 10.6, pAtas.gender, pAtas.tp, Object.assign({ rot: 0.22, usia: pAtas.usia }, eA));
      _hbKurva(xBahuCwo + 1, yBahuCwo + 6, xCwk - 3, yPingCwk - 8, xCwk + 5, yPingCwk, klAtas, 3.9, true);
    } else if (gaya === 'berdiri_angkat') {
      /* BERDIRI / ANGKAT MESRA */
      var gyAng = ritme * 3.4 * ritmeAmp;
      var xB = xKasur + 56, yB = yKas + 6;
      _hbTubuhDanKaki(klBawah, function () {
        _hbKapsul(xB - 4, yB - 7, xB - 5, yB + 6, HB_GARIS, 7.8);
        _hbKapsul(xB + 5, yB - 7, xB + 6, yB + 6, HB_GARIS, 7.8);
      }, function () {
        _hbKapsul(xB - 4, yB - 7, xB - 5, yB + 6, klBawah, 7.0);
        _hbKapsul(xB + 5, yB - 7, xB + 6, yB + 6, klBawah, 7.0);
        _hbBadanSamping(xB, yB - 6, xB, yB - 39, klBawah, pBawah.gender !== 'cowok', 1, 1.34);
        _hbKapsul(xB, yB - 38, xB, yB - 46, klBawah, 3.7);
      });
      gambarKepalaPotret(xB, yB - 50, 10.6, pBawah.gender, pBawah.tp, Object.assign({ rot: 0.14, usia: pBawah.usia }, eB));

      var xC = xB + 18, yPingC = yB - 17 + gyAng, yBahuC = yB - 40 + gyAng * 0.2;
      _hbTubuhDanKaki(klAtas, function () {
        _hbKurva(xC - 1, yPingC, xB - 1, yB - 14, xB - 9, yB - 9, HB_GARIS, 6.4);
        _hbKurva(xC + 2, yPingC + 2, xB + 5, yB - 5, xB - 4, yB - 3, HB_GARIS, 6.8);
      }, function () {
        _hbKurva(xC - 1, yPingC, xB - 1, yB - 14, xB - 9, yB - 9, klAtasJauh, 5.8);
        _hbBadanSamping(xC + 1, yPingC + 2, xC, yBahuC, klAtas, pAtas.gender !== 'cowok', -1, 1.24);
        _hbKapsul(xC, yBahuC + 1, xC, yBahuC - 7, klAtas, 3.3);
        _hbKurva(xC + 2, yPingC + 2, xB + 5, yB - 5, xB - 4, yB - 3, klAtas, 6.2);
      });
      _hbKapsul(xB + 5, yB - 13, xC - 1.5, yPingC + 1.5, klBawah, 3.5, true);
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.58)'; cx.lineWidth = 1.3; cx.lineCap = 'round';
      cx.beginPath(); cx.arc(xC - 1.5, yPingC + 1.5, 2.4, Math.PI * 1.15, Math.PI * 1.85); cx.stroke();
      cx.restore();
      gambarKepalaPotret(xC, yBahuC - 11, 10.3, pAtas.gender, pAtas.tp, Object.assign({ rot: -0.18, usia: pAtas.usia }, eA));
      _hbLendir(xB + 6, yKas + 6, t, 0.35);
      _hbKurva(xB + 4, yB - 28, xC + 2, yPingC - 2, xC + 6, yPingC + 1, klBawah, 4.0, true);
      _hbKurva(xC - 2, yBahuC + 3, xB + 6, yB - 39, xB - 2, yB - 37, klAtas, 3.8, true);
    } else if (gaya === 'cewek_atas') {
      /* CEWEK DI ATAS: sudut 3/4 paha terbuka sehingga kapsul dari selangkangan cowok tampak jelas masuk ke panggul cewek */
      var gerakPinggul = ritme * 4.2 * ritmeAmp;
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xKasur + 82, yKas + 1], [xKasur + 98, yKas + 1], [xKasur + 118, yKas + 5]], HB_GARIS, 7.6, HB_GARIS);
      }, function () {
        _hbTulangKaki([[xKasur + 82, yKas + 1], [xKasur + 98, yKas + 1], [xKasur + 118, yKas + 5]], klBawah, 7.4);
        _hbBadanSamping(xKasur + 83, yKas + 2, xKasur + 28, yKas + 1, klBawah, pBawah.gender !== 'cowok', 1, 1.24);
        _hbKapsul(xKasur + 27, yKas + 1, xKasur + 24, yBantal - 3, klBawah, 3.6);
      });
      gambarKepalaPotret(xKasur + 23, yBantal - 6, 10.6, pBawah.gender, pBawah.tp, Object.assign({ rot: -0.18, usia: pBawah.usia }, eB));

      var cxA = xKasur + 66;
      var yPinggulCwk = yKas - 11 + gerakPinggul * 0.85;
      var xBahuCwk = cxA - 12;
      var yBahuCwk = yKas - 36 + gerakPinggul * 0.20;
      _hbTubuhDanKaki(klAtas, function () {
        _hbTulangKaki([[cxA - 2, yPinggulCwk + 1], [cxA - 14, yKas + 1], [cxA + 4, yKas + 3]], HB_GARIS, 7.8, HB_GARIS);
        _hbTulangKaki([[cxA + 4, yPinggulCwk + 2], [cxA + 1, yKas + 3], [cxA + 18, yKas + 5]], HB_GARIS, 8.4, HB_GARIS);
      }, function () {
        /* Paha jauh ke depan-kiri, paha dekat ke belakang-kanan agar celah pertemuan terbuka ke kamera */
        _hbTulangKaki([[cxA - 2, yPinggulCwk + 1], [cxA - 14, yKas + 1], [cxA + 4, yKas + 3]], klAtasJauh, 7.8);
        _hbBadanSamping(cxA + 1, yPinggulCwk, xBahuCwk, yBahuCwk, klAtas, pAtas.gender !== 'cowok', -1, 1.52, -1.0);
        _hbKapsul(xBahuCwk, yBahuCwk + 1, xBahuCwk - 3, yBahuCwk - 6, klAtas, 3.6);
        _hbTulangKaki([[cxA + 4, yPinggulCwk + 2], [cxA + 1, yKas + 3], [cxA + 18, yKas + 5]], klAtas, 8.4);
      });
      _hbKapsul(cxA - 1, yKas - 1, cxA, yPinggulCwk + 2, klBawah, 3.6, true);
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.58)'; cx.lineWidth = 1.3; cx.lineCap = 'round';
      cx.beginPath(); cx.arc(cxA, yPinggulCwk + 1.4, 2.5, Math.PI * 0.12, Math.PI * 0.88); cx.stroke();
      cx.restore();
      gambarKepalaPotret(xBahuCwk - 4, yBahuCwk - 10, 10.4, pAtas.gender, pAtas.tp, Object.assign({ rot: -0.22, usia: pAtas.usia }, eA));
      _hbLendir(cxA - 2, yKas + 5, t, 0.55);
      _hbTulangKaki([[xBahuCwk - 2, yBahuCwk + 3], [xBahuCwk - 9, yKas - 11], [xKasur + 42, yKas - 2]], klAtas, 3.6, HB_GARIS, true);
      _hbKurva(xKasur + 32, yKas - 2, xKasur + 48, yKas + 2, cxA + 2, yPinggulCwk - 1, klBawah, 4.0, true);
    } else {
      /* ROMANTIS (Normal): paha & kaki cewek berisi membentuk kurva, siku cowok di kasur */
      var ayunP = ritme * 3.8 * ritmeAmp;
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xKasur + 65, yKas], [xKasur + 81, yKas - 24], [xKasur + 99, yKas + 3]], HB_GARIS, 8.4, HB_GARIS);
      }, function () {
        _hbTulangKaki([[xKasur + 65, yKas], [xKasur + 81, yKas - 24], [xKasur + 99, yKas + 3]], klBawahJauh, 8.4);
        _hbBadanSamping(xKasur + 67, yKas + 1, xKasur + 29, yKas + 1, klBawah, cwkBawah, 1, 1.30);
        _hbKapsul(xKasur + 28, yKas + 1, xKasur + 24, yBantal - 3, klBawah, 3.4);
      });
      gambarKepalaPotret(xKasur + 23, yBantal - 6, 10.6, pBawah.gender, pBawah.tp, Object.assign({ rot: -0.22, usia: pBawah.usia }, eB));

      var yBahuAtas = yKas - 10 + ayunP * 0.12;
      var xPingAtas = xKasur + 68 + ayunP * 0.6;
      var yPingAtas = yKas - 9 + ayunP * 0.7;
      _hbTubuhDanKaki(klAtas, function () {
        _hbTulangKaki([[xPingAtas + 1, yPingAtas + 1], [xKasur + 92, yKas + 2], [xKasur + 114, yKas + 6]], HB_GARIS, 8.2, HB_GARIS);
      }, function () {
        _hbTulangKaki([[xPingAtas + 1, yPingAtas + 1], [xKasur + 92, yKas + 2], [xKasur + 114, yKas + 6]], klAtas, 8.0);
        _hbBadanSamping(xPingAtas + 2, yPingAtas, xKasur + 32, yBahuAtas + 2, klAtas, pAtas.gender !== 'cowok', -1, 1.24, 1.0);
        _hbKapsul(xKasur + 32, yBahuAtas + 1, xKasur + 29, yBahuAtas - 4, klAtas, 3.6);
      });
      gambarKepalaPotret(xKasur + 29, yBahuAtas - 7, 10.6, pAtas.gender, pAtas.tp, Object.assign({ rot: -0.24, usia: pAtas.usia }, eA));
      _hbTulangKaki([[xKasur + 34, yBahuAtas + 2], [xKasur + 39, yKas + 3], [xKasur + 27, yKas + 4]], klAtas, 3.8, HB_GARIS, true);
      _hbKurva(xKasur + 33, yKas - 1, xKasur + 46, yKas + 2, xPingAtas - 4, yPingAtas + 1, klBawah, 3.8, true);
      /* Kaki dekat cewek berisi & melingkari pinggul cowok tanpa garis pembatas di pangkal paha */
      _hbTubuhDanKaki(klBawah, function () {
        _hbTulangKaki([[xKasur + 65, yKas + 1], [xKasur + 76 + ayunP * 0.2, yKas - 19], [xKasur + 96, yKas + 4]], HB_GARIS, 9.0, HB_GARIS, true);
      }, function () {
        _hbTulangKaki([[xKasur + 65, yKas + 1], [xKasur + 76 + ayunP * 0.2, yKas - 19], [xKasur + 96, yKas + 4]], klBawah, 9.0, false, true);
      });
      _hbLendir(xKasur + 72, yKas + 5, t, 0.72);
    }

    /* P378: Peserta tambahan (threesome / foursome / grup) diposisikan menempel di bagian vital (mulut/wajah, pinggul/belakang, dada, & panggul bawah) */
    var exListR = Array.isArray(opsi.extraPartners) ? opsi.extraPartners : [];
    var exPos = [
      { x: xKasur + 24, y: yKas - 4, dir: 1, rotK: 0.42, badanDx: -10, badanDy: -16, vitalX: xKasur + 36, vitalY: yKas - 10 },
      { x: xKasur + 84, y: yKas + 1, dir: -1, rotK: -0.36, badanDx: 10, badanDy: -18, vitalX: xKasur + 70, vitalY: yKas - 4 },
      { x: xKasur + 38, y: yKas - 11, dir: 1, rotK: 0.28, badanDx: -8, badanDy: -20, vitalX: xKasur + 50, vitalY: yKas - 12 },
      { x: xKasur + 96, y: yKas + 4, dir: -1, rotK: -0.30, badanDx: 10, badanDy: -16, vitalX: xKasur + 80, vitalY: yKas + 1 }
    ];
    exListR.slice(0, 4).forEach(function (ep, ei) {
      var psE = exPos[ei], klE = (ep.tp && ep.tp.kulitHex) || '#f4cbb8';
      var ayE = Math.sin(t / 155 + ei * 1.4) * 2.6;
      var eEx = _hbEks(t, 2.1 + ei);
      var bxE = psE.x + psE.badanDx + ayE * psE.dir * 0.6;
      var byE = psE.y + psE.badanDy + Math.abs(ayE) * 0.3;
      _hbTubuhDanKaki(klE, function () {
        _hbKapsul(bxE, byE + 18, psE.x + psE.dir * 10, psE.y + 5, HB_GARIS, 6.2);
        _hbKapsul(bxE + psE.dir * 3, byE + 2, psE.vitalX, psE.vitalY, HB_GARIS, 9.2);
      }, function () {
        _hbKapsul(bxE, byE + 18, psE.x + psE.dir * 10, psE.y + 5, klE, 5.4);
        _hbKapsul(bxE + psE.dir * 3, byE + 2, psE.vitalX, psE.vitalY, klE, 8.2);
        _hbKapsul(bxE, byE - 2, bxE + psE.dir * 3, byE - 8, klE, 5.2);
      });
      gambarKepalaPotret(bxE + psE.dir * 4 + ayE * psE.dir * 0.4, byE - 12, 9.6, ep.g || 'cewek', ep.tp, Object.assign({ rot: psE.rotK, usia: ep.usia || 23 }, eEx));
      _hbKurva(bxE + psE.dir * 2, byE + 1, (bxE + psE.vitalX) * 0.5, byE + 4, psE.vitalX, psE.vitalY - 3, klE, 3.8, true);
    });

    if (!opsi.tanpaSelimut && gaya !== 'duduk_peluk' && gaya !== 'berdiri_angkat' && gaya !== 'doggy') {
      cx.fillStyle = 'rgba(226,232,240,0.95)';
      cx.beginPath();
      cx.moveTo(xKasur + 98, yKas - 1);
      cx.quadraticCurveTo(xKasur + 110, yKas - 3, xKasur + 120, yKas + 1);
      cx.lineTo(xKasur + 120, yKas + 12);
      cx.lineTo(xKasur + 96, yKas + 12);
      cx.closePath(); cx.fill();
    }

    /* Hati melayang di atas alas */
    cx.fillStyle = '#fb7185'; cx.font = '800 13px "Baloo 2", system-ui, sans-serif'; cx.textAlign = 'center';
    cx.fillText('♥', xKasur + 42, yBantal - 28 - ((t / 60) % 12));
    cx.fillText('♥', xKasur + 68, yBantal - 34 - (((t + 300) / 70) % 12));
    cx.restore();
  }
  /* P473 + P679: bayi (<12 bulan) berbaring di boks bayi menggunakan wajah & warna rambut warisan asli orang tua */
  function gambarBayiBoks(x, y, t, an, tidur) {
    var g = an.gender === 'cewek', K = 1.45;
    var tp0 = an.tampilan || tampilanDariNama(an.nama, an.gender, true);
    var tp = Object.assign({}, tp0, { hijab: null, detailWajah: 'polos' });
    if (tp.rambut == null) tp.rambut = g ? 65 : 60;
    cx.save(); cx.translate(x, y); cx.scale(K, K);
    cx.fillStyle = 'rgba(0,0,0,0.18)'; cx.beginPath(); cx.ellipse(0, 2, 32, 5, 0, 0, Math.PI * 2); cx.fill();
    /* kaki & rangka belakang boks */
    cx.fillStyle = '#8a5a35'; cx.fillRect(-28, -6, 4, 8); cx.fillRect(24, -6, 4, 8);
    cx.fillStyle = '#b07a4a'; cx.fillRect(-28, -34, 56, 3);
    cx.fillStyle = g ? '#fde7f1' : '#e3efff'; cx.fillRect(-26, -31, 52, 24);
    /* bayi: kepala bayi asli (usia 0) + selimut menutup badan */
    var kedip = !tidur && (Math.floor(t / 900) % 5 === 0);
    gambarKepalaPotret(-6, -22, 10.5, an.gender, tp, { merem: !!(tidur || kedip), tanpaLeher: true, baju: g ? '#f9a8d4' : '#93c5fd', usia: 0, rot: -0.08 });
    cx.fillStyle = g ? '#fbcfe8' : '#bfdbfe';
    cx.beginPath(); cx.moveTo(-20, -17); cx.quadraticCurveTo(2, -25, 24, -16); cx.lineTo(24, -7); cx.lineTo(-20, -7); cx.closePath(); cx.fill();
    cx.strokeStyle = 'rgba(15,23,42,0.22)'; cx.lineWidth = 0.9; cx.stroke();
    cx.strokeStyle = g ? '#f472b6' : '#60a5fa'; cx.lineWidth = 1.4;
    for (var ib = 0; ib < 3; ib++) { cx.beginPath(); cx.moveTo(-10 + ib * 10, -19); cx.lineTo(-10 + ib * 10, -8); cx.stroke(); }
    /* tangan kecil melambai saat bangun */
    if (!tidur) { var ang = Math.sin(t / 380) * 0.5; cx.fillStyle = '#f2c9a0'; cx.beginPath(); cx.arc(9 + Math.sin(ang) * 3, -21 - Math.abs(Math.cos(ang)) * 3, 2.6, 0, Math.PI * 2); cx.fill(); }
    /* jeruji depan boks */
    cx.strokeStyle = '#a06a3c'; cx.lineWidth = 2;
    for (var ij = 0; ij < 8; ij++) { cx.beginPath(); cx.moveTo(-25 + ij * 7.2, -14); cx.lineTo(-25 + ij * 7.2, -2); cx.stroke(); }
    cx.fillStyle = '#b07a4a'; cx.fillRect(-28, -15, 56, 2.5); cx.fillRect(-28, -4, 56, 3);
    if (tidur) { cx.fillStyle = '#fef3c7'; cx.font = '800 10px "Baloo 2", system-ui, sans-serif'; cx.fillText('z', 10, -36 - (t / 60) % 8); }
    cx.restore();
    var lbl = '👶 ' + String(an.nama || '').split(' ')[0] + ' · ' + (an.usiaBln || 0) + ' bln';
    cx.font = '700 12px "Baloo 2", system-ui, sans-serif'; var lw = cx.measureText(lbl).width + 14;
    cx.fillStyle = 'rgba(15,23,42,0.62)'; cx.beginPath(); cx.roundRect ? cx.roundRect(x - lw / 2, y - 76, lw, 18, 9) : cx.rect(x - lw / 2, y - 76, lw, 18); cx.fill();
    cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.fillText(lbl, x, y - 63); cx.textAlign = 'start';
  }
  function gambarPasanganHbDiRuangan(khb, t, xKasur, yBantal, lantai, b) {
    var sh = khb.sedangHb;
    if (!sh) return;
    var tpA = khb.tampilan || tampilanDariNama(khb.nama, khb.gender || 'cewek', false);
    var tpB = sh.partnerTp || tampilanDariNama(sh.partnerNama || 'Pacar', sh.partnerGender || 'cowok', false);
    var gA = khb.gender || 'cewek', gB = sh.partnerGender || 'cowok';
    var pBawah = gA === 'cewek' ? { gender: gA, tp: tpA, usia: khb.usia || 20 } : { gender: gB, tp: tpB, usia: 23 };
    var pAtas = gA === 'cewek' ? { gender: gB, tp: tpB, usia: 23 } : { gender: gA, tp: tpA, usia: khb.usia || 20 };
    gambarHbTubuhDiRanjang(xKasur, yBantal, t, pBawah, pAtas, 'romantis');
    var gx = xKasur + 58, gy = yBantal + 14;
    cx.save();
    cx.font = '700 9.5px "Nunito", system-ui, sans-serif';
    kotakBulat(gx - 42, gy + 12, 84, 15, 6, 'rgba(15,23,42,0.72)');
    cx.fillStyle = '#fbcfe8'; cx.textAlign = 'center';
    cx.fillText((khb.nama || '').split(' ')[0] + ' ❤️ ' + (sh.partnerNama || 'Pacar').split(' ')[0], gx, gy + 22.5);
    cx.restore();
    if (khb.id) kotakPenghuniRumah.push({ id: khb.id, x: xKasur + 12, y: yBantal - 32, w: 108, h: 64 });
  }

  var SK_TIDUR = 1.4; /* P452: kepala orang tidur seukuran saat berdiri di rumah (karakter rumah diperbesar 1,4×) */
  function gambarPenghuniRumah(s, t, xKasur, yBantal, yBerdiri, lantai, b, kamarTidurSlots) {
    var kel = s.keluargaRumah || [];
    /* P256 (Poin 3): Deduplikasi penghuni + tamu agar karakter Living Together tidak pernah muncul 2 kali, dan SEMUA penghuni bisa di-tap! */
    var seenNamaR = {};
    var kelBersih = [];
    kel.forEach(function (k) {
      if (!k) return;
      var kn = String(k.nama || '').toLowerCase() + '|' + (k.gender || '');
      if (k.adalahTamu && seenNamaR[kn]) return;
      if (!k.adalahTamu) seenNamaR[kn] = 1;
      kelBersih.push(k);
    });
    var hbList = kelBersih.filter(function (k) { return !!k.sedangHb && !k.adalahTamu; });
    var nonHb = kelBersih.filter(function (k) { return !k.sedangHb; });
    if (s.hbAnim) {
      var Ahb = s.hbAnim, gayaR = Ahb.gaya || 'romantis', varR = Ahb.varian || 'kamar';
      if (gayaR === 'gaya_69' || gayaR === 'peluk_belakang' || gayaR === 'cuddling_tidur') gayaR = 'romantis';
      var studioOn = !!Ahb.studioSaksi;
      var studioFaseR = Ahb.studioFase || 'syuting';
      var tHbRum = (studioOn && studioFaseR !== 'syuting') ? 0 : t;
      var gAhb = Ahb.castAGender || s.gender || 'cewek';
      var gBhb = Ahb.gB || (gAhb === 'cowok' ? 'cewek' : 'cowok');
      var tpAhb = Ahb.castATp || s.tampilan || tampilanDariNama(Ahb.castANama || s.namaPemain || '', gAhb, false);
      var tpBhb = Ahb.tpB || tampilanDariNama(Ahb.nama || 'Pasangan', gBhb, false);
      var uAhb = Ahb.castAUsia || s.usiaPemain || 24, uBhb = Ahb.usiaB || 24;
      var objCwo = gAhb === 'cowok' ? { gender: 'cowok', tp: tpAhb, usia: uAhb } : { gender: 'cowok', tp: tpBhb, usia: uBhb };
      var objCwk = gAhb === 'cewek' ? { gender: 'cewek', tp: tpAhb, usia: uAhb } : { gender: 'cewek', tp: tpBhb, usia: uBhb };
      var cewekDiAtasR = (gayaR === 'cewek_atas' || gayaR === 'duduk_peluk' || gayaR === 'berdiri_angkat');
      var pBawahHb = (gAhb === gBhb) ? { gender: gAhb, tp: tpAhb, usia: uAhb } : (cewekDiAtasR ? objCwo : objCwk);
      var pAtasHb = (gAhb === gBhb) ? { gender: gBhb, tp: tpBhb, usia: uBhb } : (cewekDiAtasR ? objCwk : objCwo);
      var exListHb = Array.isArray(Ahb.extraPartners) && Ahb.extraPartners.length
        ? Ahb.extraPartners
        : (Ahb.nama2 ? [{ nama: Ahb.nama2, g: Ahb.gC || gBhb, tp: Ahb.tpC, usia: Ahb.usiaC || 24 }].concat(Ahb.nama3 ? [{ nama: Ahb.nama3, g: Ahb.gD || gBhb, tp: Ahb.tpD, usia: Ahb.usiaD || 24 }] : []) : []);
      if (Ahb.mesra && (varR === 'ciuman' || varR === 'foreplay')) {
        gambarMesraBerdiri(186 + _geserPrb * 0.3, yBerdiri, tHbRum, objCwo, objCwk, varR === 'foreplay');
      } else if (varR === 'sofa') {
        gambarHbTubuhDiRanjang(230, lantai + 14, tHbRum, pBawahHb, pAtasHb, gayaR, { tanpaSelimut: true, extraPartners: exListHb });
      } else if (varR === 'tv') {
        gambarHbTubuhDiRanjang(126, lantai + 34, tHbRum, pBawahHb, pAtasHb, gayaR, { tanpaSelimut: true, extraPartners: exListHb });
      } else {
        gambarHbTubuhDiRanjang(xKasur, yBantal, tHbRum, pBawahHb, pAtasHb, gayaR, { extraPartners: exListHb });
      }
      /* Kru studio (Produser, Kameramen + Tripod Kamera, Suami Menonton) tepat di kamar yg sama! */
      if (studioOn) {
        var syutAkt = studioFaseR === 'syuting';
        /* Tripod & Kamera 4K mengarah ke ranjang */
        var camRx = 224, camRy = yBerdiri - 38;
        cx.save();
        cx.strokeStyle = '#1e293b'; cx.lineWidth = 2.6;
        cx.beginPath();
        cx.moveTo(camRx, camRy + 6); cx.lineTo(camRx - 11, yBerdiri + 4);
        cx.moveTo(camRx, camRy + 6); cx.lineTo(camRx + 1, yBerdiri + 6);
        cx.moveTo(camRx, camRy + 6); cx.lineTo(camRx + 11, yBerdiri + 4);
        cx.stroke();
        kotakBulat(camRx - 11, camRy - 7, 19, 13, 3, '#0f172a');
        kotakBulat(camRx - 19, camRy - 4, 9, 8, 2, '#334155');
        bulat(camRx - 19, camRy, 3.2, '#0ea5e9');
        if (!syutAkt || Math.floor(t / 400) % 2 === 0) bulat(camRx - 8, camRy - 4, 2.1, syutAkt ? '#ef4444' : '#facc15');
        cx.strokeStyle = syutAkt ? 'rgba(56,189,248,0.18)' : 'rgba(250,204,21,0.12)'; cx.lineWidth = 1.1;
        cx.beginPath(); cx.moveTo(camRx - 20, camRy); cx.lineTo(xKasur + 24, yBantal - 24); cx.lineTo(xKasur + 24, yBantal + 34); cx.closePath(); cx.stroke();
        cx.restore();

        /* Produser / Sutradara di sisi ranjang (bersih tanpa badge teks menutupi karakter; info fase tampil di dock pojok) */
        var tpPrR = Ahb.studioProduserTp || tampilanDariNama(Ahb.studioProduser || 'Produser', 'cowok', false);
        gambarKarakterRumah(196, yBerdiri + 4, 'cowok', t * 0.6, {
          diRumah: true, skala: 0.92, namaAsli: Ahb.studioProduser || 'Produser', tampilan: tpPrR, usia: 38, baju: '#1e293b', label: ''
        });
        /* Clapperboard visual kecil di dekat Produser tanpa tulisan menutupi */
        kotakBulat(174, yBerdiri - 74, 22, 13, 2.5, '#0f172a');
        kotak(174, yBerdiri - 77, 22, 3.5, syutAkt ? '#4ade80' : '#facc15');

        /* Kameramen mengoperasikan kamera */
        var tpKmR = Ahb.kameramenTp || tampilanDariNama(Ahb.kameramenNama || 'Kameramen', 'cowok', false);
        gambarKarakterRumah(248, yBerdiri + 8, 'cowok', t * 0.7, {
          diRumah: true, skala: 0.92, namaAsli: Ahb.kameramenNama || 'Kameramen', tampilan: tpKmR, usia: Ahb.kameramenUsia || 27, baju: '#334155', label: ''
        });

        /* Suami (Pemain) menonton di area monitor kamar */
        var tpSwR = Ahb.studioSuamiTp || s.tampilan || tampilanDariNama(s.namaPemain || 'Suami', s.gender || 'cowok', false);
        gambarKarakterRumah(296, yBerdiri + 10, s.gender || 'cowok', t * 0.5, {
          diRumah: true, skala: 0.94, namaAsli: Ahb.studioSuamiNama || s.namaPemain || 'Suami', tampilan: tpSwR, usia: s.usiaPemain || 25, baju: s.warnaBaju || '#0f766e', label: ''
        });
      }
      /* Jangan hilangkan penghuni lain di sekitar (keluarga/adik yg berdiri atau adik yg sedang HB)! */
      var namaIkutHb = {};
      if (Ahb.nama) namaIkutHb[String(Ahb.nama).toLowerCase()] = 1;
      if (Ahb.castANama) namaIkutHb[String(Ahb.castANama).toLowerCase()] = 1;
      exListHb.forEach(function (ep) { if (ep && ep.nama) namaIkutHb[String(ep.nama).toLowerCase()] = 1; });
      hbList.forEach(function (khb) { gambarPasanganHbDiRuangan(khb, t, xKasur, yBantal, lantai, b); });
      var posLainHb = [[284, 8], [82, 8], [312, 14], [54, 14]];
      nonHb.filter(function (k) { return k && k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12 && !k.adalahTamu; }).slice(0, 1).forEach(function (by) { gambarBayiBoks(78, yBerdiri + 6, t, by, true); });
      nonHb.filter(function (k) { return k && !k.adalahTamu && !(k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12) && !namaIkutHb[String(k.nama || '').toLowerCase()]; }).slice(0, 4).forEach(function (kl, idxL) {
        var uKlL = _parseUsiaAman(kl.usia, 10);
        var skL = uKlL < 15 ? 0.92 : 0.96;
        var tpKlL = kl.tampilan || tampilanDariNama(kl.nama, kl.gender, uKlL < 12);
        var axL = posLainHb[idxL][0], ayL = yBerdiri + posLainHb[idxL][1];
        gambarKarakterRumah(axL, ayL, kl.gender, t + 500 * (idxL + 1), {
          diRumah: true, skala: skL, namaAsli: kl.nama, tampilan: tpKlL, usia: uKlL, baju: (tpKlL && tpKlL.baju) || (kl.gender === 'cewek' ? '#f9a8d4' : '#60a5fa'), label: (studioOn || Ahb.onlyfansCam || (Ahb.rekamMode && Ahb.rekamMode !== 'off')) ? '' : kl.nama
        });
      });
      return;
    }
    var bukanKeluargaLain = function (k) { return !/ipar|saudara|adik|kakak|mertua|anak|orangtua/i.test(String(k.peran || '') + ' ' + String(k.sebutan || '')); };
    var pas = nonHb.filter(function (k) { return k.pasangan && bukanKeluargaLain(k); })[0] || nonHb.filter(function (k) { return k.livingTogether && !k.adalahTamu && bukanKeluargaLain(k); })[0] || null;
    var tamu = nonHb.filter(function (k) { return k.adalahTamu; })[0] || null;
    var anakSemua = nonHb.filter(function (k) { return k !== pas && !k.adalahTamu; });
    var bayiList = anakSemua.filter(function (k) { return k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12; });
    var anakList = anakSemua.filter(function (k) { return bayiList.indexOf(k) < 0; });
    var tpP = s.tampilan || tampilanDariNama(s.namaPemain, s.gender || 'cewek', false);
    var bajuPemain = s.warnaBaju || (s.gender === 'cewek' ? '#b84b6e' : '#1b6b63');
    if (s.tidur) {
      /* P254: Tidur pakai wajah avatar asli pemain & pasangan di Kamar Utama */
      gambarKepalaPotret(xKasur + 24, yBantal - 6, 11.5 * SK_TIDUR, s.gender || 'cewek', tpP, { merem: true, rot: -0.18, tanpaLeher: true, baju: bajuPemain, usia: s.usiaPemain });
      if (pas) {
        var tpPasT = pas.tampilan || tampilanDariNama(pas.nama, pas.gender, false);
        gambarKepalaPotret(xKasur + 52, yBantal + 10, 11 * SK_TIDUR, pas.gender, tpPasT, { merem: true, rot: -0.12, tanpaLeher: true, baju: pas.gender === 'cewek' ? '#d46a7e' : '#35608a', usia: pas.usia });
      }
      cx.fillStyle = '#fef3c7'; cx.font = '800 16px "Baloo 2", system-ui, sans-serif';
      cx.fillText('z', xKasur + 56, yBantal - 26 - (t / 40) % 14);
      cx.fillText('Z', xKasur + 72, yBantal - 42 - (t / 50) % 16);
      /* Adik/ipar & anggota keluarga lain tidur di kamar masing-masing (tidak boleh di kasur utama) */
      var lainTidur = nonHb.filter(function (k) { return !k.adalahTamu && k !== pas && !(k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12); });
      /* P473: bayi tidur di boks bayi di samping ranjang */
      nonHb.filter(function (k) { return !k.adalahTamu && k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12; }).slice(0, 1).forEach(function (by) { gambarBayiBoks(xKasur + 118, yBantal + 38, t, by, true); });
      if (lainTidur.length && kamarTidurSlots && kamarTidurSlots.length) {
        lainTidur.forEach(function (klS, idxS) {
          var sl = kamarTidurSlots[idxS % kamarTidurSlots.length];
          var isIparS = /ipar|saudara|adik|kakak|mertua/i.test(String(klS.peran || '') + ' ' + String(klS.sebutan || ''));
          if (isIparS) {
            var slIparS = kamarTidurSlots.filter(function (sK) { return /ipar/i.test(sK.nama || ''); })[0];
            if (slIparS) sl = slIparS;
          }
          var tpKlS = klS.tampilan || tampilanDariNama(klS.nama, klS.gender, klS.usia < 12);
          var offS = Math.floor(idxS / kamarTidurSlots.length) * 14;
          gambarKepalaPotret(sl.xKasur + 20 + offS, sl.yBantal, 9.5 * SK_TIDUR, klS.gender || 'cewek', tpKlS, { merem: true, rot: -0.14, tanpaLeher: true, baju: klS.gender === 'cewek' ? '#d46a7e' : '#35608a', usia: klS.usia });
          cx.fillStyle = '#fef3c7'; cx.font = '800 11px "Baloo 2", system-ui, sans-serif';
          cx.fillText('z', sl.xKasur + 42 + offS, sl.yBantal - 12 - ((t + idxS * 180) / 45) % 10);
        });
      }
      return;
    }
    var jamM = (s.menit || 0) % 1440;
    var lewatJam22 = jamM >= 1320 || jamM < 300;
    /* Berdiri tenang & natural di lantai kamar + simpan hitbox untuk SETIAP penghuni */
    var xPemain = ((!lewatJam22 && pas) || tamu) ? 222 : 186;
    kotakPemainRumah = { x: xPemain - 34, y: yBerdiri - 152, w: 68, h: 160 };
    kotakPasanganRumah = null;
    kotakTamuRumah = null;
    kotakPenghuniRumah = [];
    gambarKarakterRumah(xPemain, yBerdiri, s.gender || 'cewek', t, {
      diRumah: true, namaAsli: s.namaPemain || 'Kamu', baju: bajuPemain, tampilan: tpP, usia: s.usiaPemain, hamil: !!s.hamilPemain, hamilBln: s.hamilPemain ? (s.hamilBlnPemain || 6) : 0, label: s.namaPemain || 'Kamu'
    });
    if (tamu) {
      var xTamu = pas ? 292 : 132;
      var tpTamu = tamu.tampilan || tampilanDariNama(tamu.nama, tamu.gender, false);
      kotakTamuRumah = { x: xTamu - 34, y: yBerdiri + 4 - 152, w: 68, h: 160 };
      gambarKarakterRumah(xTamu, yBerdiri + 4, tamu.gender || 'cewek', t + 650, {
        diRumah: true, namaAsli: tamu.nama, baju: (tpTamu && tpTamu.baju) || (tamu.gender === 'cowok' ? '#235789' : '#ec4899'), tampilan: tpTamu, usia: tamu.usia, label: tamu.nama + ' (Tamu)'
      });
    }
    hbList.forEach(function (khb) { gambarPasanganHbDiRuangan(khb, t, xKasur, yBantal, lantai, b); });
    if (lewatJam22) {
      /* P340: Lewat jam 22.00 — Istri/pasangan tidur di Kamar Utama; Adik & penghuni lain tidur di kamar masing-masing jika rumah punya kamar tambahan */
      if (pas) {
        var tpPas22 = pas.tampilan || tampilanDariNama(pas.nama, pas.gender, false);
        gambarKepalaPotret(xKasur + 28, yBantal + 10, 10.5 * SK_TIDUR, pas.gender || 'cewek', tpPas22, { merem: true, rot: -0.14, tanpaLeher: true, baju: pas.gender === 'cewek' ? '#d46a7e' : '#35608a', usia: pas.usia });
        if (pas.id) kotakPenghuniRumah.push({ id: pas.id, x: xKasur, y: yBantal - 18, w: 128, h: 58 });
        cx.fillStyle = '#fef3c7'; cx.font = '800 14px "Baloo 2", system-ui, sans-serif';
        cx.fillText('z', xKasur + 56, yBantal - 20 - (t / 40) % 12);
      }
      var tidurList = nonHb.filter(function (k) { return !k.adalahTamu && k !== pas && !(k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12); });
      nonHb.filter(function (k) { return !k.adalahTamu && k.peran === 'anak' && k.usiaBln != null && k.usiaBln < 12; }).slice(0, 2).forEach(function (by, ib) {
        var bx2 = [78, 330][ib], by2 = yBerdiri + [6, 10][ib];
        if (by.id) kotakPenghuniRumah.push({ id: by.id, x: bx2 - 30, y: by2 - 40, w: 60, h: 46 });
        gambarBayiBoks(bx2, by2, t + 900 * ib, by, true);
      });
      if (kamarTidurSlots && kamarTidurSlots.length) {
        tidurList.forEach(function (klT, idxT) {
          var slT = kamarTidurSlots[idxT % kamarTidurSlots.length];
          var isIpar = /ipar|saudara|adik|kakak|mertua/i.test(String(klT.peran || '') + ' ' + String(klT.sebutan || ''));
          if (isIpar) {
            var slIpar = kamarTidurSlots.filter(function (sK) { return /ipar/i.test(sK.nama || ''); })[0];
            if (slIpar) slT = slIpar;
          }
          var tpKlT = klT.tampilan || tampilanDariNama(klT.nama, klT.gender, klT.usia < 12);
          var offT = Math.floor(idxT / kamarTidurSlots.length) * 14;
          var kxT = slT.xKasur + 20 + offT, kyT = slT.yBantal;
          gambarKepalaPotret(kxT, kyT, 9.5 * SK_TIDUR, klT.gender || 'cewek', tpKlT, { merem: true, rot: -0.14, tanpaLeher: true, baju: klT.gender === 'cewek' ? '#d46a7e' : '#35608a', usia: klT.usia });
          if (klT.id) kotakPenghuniRumah.push({ id: klT.id, x: slT.xKasur - 4, y: slT.yBantal - 22, w: (slT.wKasur || 96) + 8, h: 44 });
          cx.fillStyle = '#fef3c7'; cx.font = '800 11px "Baloo 2", system-ui, sans-serif';
          cx.fillText('z', kxT + 22, kyT - 12 - ((t + idxT * 180) / 45) % 10);
        });
      } else {
        /* Di kasur utama hanya boleh pemain & istri/pasangan; ipar/saudara tidur di kamar/kasur lain (tidak naik ke kasur utama) */
        var anakKecilTidur = tidurList.filter(function (klT) { return klT.peran === 'anak' && (klT.usia || 0) < 8; });
        anakKecilTidur.slice(0, 2).forEach(function (klT, idxT) {
          var tpKlT = klT.tampilan || tampilanDariNama(klT.nama, klT.gender, true);
          var kyT = yBantal + 16 + idxT * 10;
          var kxT = xKasur + 72 + idxT * 16;
          gambarKepalaPotret(kxT, kyT, 8.5 * SK_TIDUR, klT.gender || 'cewek', tpKlT, { merem: true, rot: -0.14, tanpaLeher: true, baju: klT.gender === 'cewek' ? '#d46a7e' : '#35608a', usia: klT.usia });
          if (klT.id) kotakPenghuniRumah.push({ id: klT.id, x: kxT - 18, y: kyT - 18, w: 36, h: 36 });
        });
      }
      return;
    }
    if (pas) {
      var tpPas = pas.tampilan || tampilanDariNama(pas.nama, pas.gender, false);
      if (pas.id) kotakPenghuniRumah.push({ id: pas.id, x: 136 - 34, y: yBerdiri + 4 - 152, w: 68, h: 160 });
      else kotakPasanganRumah = { x: 136 - 34, y: yBerdiri + 4 - 152, w: 68, h: 160 };
      gambarKarakterRumah(136, yBerdiri + 4, pas.gender, t + 400, {
        diRumah: true, namaAsli: pas.nama, baju: (tpPas && tpPas.baju) || (pas.gender === 'cewek' ? '#d46a7e' : '#2d5a88'), tampilan: tpPas, usia: pas.usia, hamil: !!pas.hamil, hamilBln: pas.hamil ? (pas.hamilBln || 6) : 0, label: pas.nama + (pas.livingTogether ? ' (Serumah)' : '')
      });
    }
    var posAn = bayiList.length ? [[284, 8], [312, 14], [252, 14], [158, 12]] : [[284, 8], [82, 8], [312, 14], [54, 14]];
    anakList.slice(0, 4).forEach(function (an, i) {
      /* P679: gambarKarakterAnime sudah punya proporsi badan asli per tahap usia (bayi/balita/anak/remaja/dewasa), jadi skala cukup halus! */
      var uAn = _parseUsiaAman(an.usia, 5);
      var sk = uAn < 2 ? 0.90 : uAn < 6 ? 0.92 : uAn < 13 ? 0.94 : uAn < 18 ? 0.96 : 0.98;
      var tpAn = an.tampilan || tampilanDariNama(an.nama, an.gender, uAn < 12);
      var ax = posAn[i][0], ay = yBerdiri + posAn[i][1];
      var hHit = Math.round((Math.abs(_headYUntukUsia(uAn)) + 34) * sk);
      if (an.id) kotakPenghuniRumah.push({ id: an.id, x: ax - 26 * sk, y: ay - hHit, w: 52 * sk, h: hHit + 8 });
      gambarKarakterRumah(ax, ay, an.gender, t + 700 * (i + 1), {
        diRumah: true, skala: sk, namaAsli: an.nama, tampilan: tpAn, usia: uAn, hamil: !!an.hamil, hamilBln: an.hamil ? (an.hamilBln || 6) : 0, baju: (tpAn && tpAn.baju) || (an.gender === 'cewek' ? '#f9a8d4' : '#60a5fa'), label: an.nama + (an.livingTogether ? ' (Serumah)' : an.pasangan ? '' : ' (' + uAn + 't)')
      });
    });
    /* P473 + P679 FIX: Bayi di boks bayi dirender di luar loop anakList agar tetap muncul walau hanya punya 1 bayi! */
    var posBayi = [[78, 6], [330, 10]];
    bayiList.slice(0, 2).forEach(function (by, ib) {
      var bx = posBayi[ib][0], byy = yBerdiri + posBayi[ib][1];
      if (by.id) kotakPenghuniRumah.push({ id: by.id, x: bx - 30, y: byy - 40, w: 60, h: 46 });
      gambarBayiBoks(bx, byy, t + 900 * ib, by, lewatJam22);
    });
  }

  /* ---------- pencahayaan realistis & hujan sungguhan ---------- */
  function pencahayaanRuangan(m, tidur, t) {
    var jam = (mSolar(m % 1440) % 1440) / 60, gp = gelap(m);
    if (tidur) {
      cx.fillStyle = 'rgba(8,14,38,.58)'; cx.fillRect(0, 0, W, H);
      var ml = cx.createRadialGradient(W * 0.25, H * 0.2, 10, W * 0.25, H * 0.2, 220);
      ml.addColorStop(0, 'rgba(130,170,255,.12)'); ml.addColorStop(1, 'rgba(0,0,0,0)');
      cx.fillStyle = ml; cx.fillRect(0, 0, W, H);
      return;
    }
    if (jam >= 5.5 && jam < 9) {
      var kP = 1 - Math.abs(jam - 7.2) / 1.8;
      var sg = cx.createLinearGradient(0, 0, W, H * 0.7);
      sg.addColorStop(0, 'rgba(255,220,150,' + (0.16 * Math.max(0, kP)).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,220,150,0)');
      cx.fillStyle = sg; cx.fillRect(0, 0, W, H);
    } else if (jam >= 16 && jam < 18.8) {
      var kS = 1 - Math.abs(jam - 17.4) / 1.5;
      cx.fillStyle = 'rgba(255,135,55,' + (0.14 * Math.max(0, kS)).toFixed(3) + ')';
      cx.fillRect(0, 0, W, H);
    } else if (gp > 0.25) {
      cx.fillStyle = 'rgba(10,16,38,' + (gp * 0.36).toFixed(3) + ')'; cx.fillRect(0, 0, W, H);
      var flk = 0.22 + Math.sin(t / 1200) * 0.015;
      var lg = cx.createRadialGradient(W * 0.5, 52, 8, W * 0.5, 190, 320);
      lg.addColorStop(0, 'rgba(255,232,175,' + (flk * gp).toFixed(3) + ')');
      lg.addColorStop(0.55, 'rgba(255,205,130,' + (flk * 0.45 * gp).toFixed(3) + ')');
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      cx.fillStyle = lg; cx.fillRect(0, 0, W, H);
    }
  }
  /* P493: titik lampu depan mobil di layar. cx0/cy0 = titik translate gambarMobil, sk = skala, hadapKiri = mobil menghadap kiri */
  function lampuMobilLayar(mob, cx0, cy0, sk, hadapKiri) {
    var tl = (g.KK_MOBIL_DESAIN && g.KK_MOBIL_DESAIN.titikLampu) ? g.KK_MOBIL_DESAIN.titikLampu(mob && mob.id, mob && mob.bentuk) : { x: 58, y: -23 };
    return { x: cx0 + (hadapKiri ? -1 : 1) * tl.x * sk, y: cy0 + tl.y * sk };
  }
  function pencahayaanLuar(m, t, yJalan, hx, hy, biled, ar) {
    ar = ar || 1;
    var jam = (mSolar(m % 1440) % 1440) / 60, gp = gelap(m);
    if (jam >= 4.5 && jam < 6.2) {
      var kD = 1 - Math.abs(jam - 5.3) / 1.0;
      cx.fillStyle = 'rgba(70,95,165,' + (0.18 * Math.max(0, kD)).toFixed(3) + ')'; cx.fillRect(0, 0, W, H);
    } else if (jam >= 6.2 && jam < 9) {
      var kP = 1 - Math.abs(jam - 7.5) / 1.5;
      var sg = cx.createRadialGradient(W * 0.85, 60, 10, W * 0.85, 60, 320);
      sg.addColorStop(0, 'rgba(255,220,145,' + (0.22 * Math.max(0, kP)).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,220,145,0)');
      cx.fillStyle = sg; cx.fillRect(0, 0, W, H);
    } else if (jam >= 16 && jam < 18.8) {
      var kS = 1 - Math.abs(jam - 17.5) / 1.5;
      var sn = cx.createLinearGradient(0, 0, 0, H);
      sn.addColorStop(0, 'rgba(255,115,40,' + (0.20 * Math.max(0, kS)).toFixed(3) + ')');
      sn.addColorStop(0.6, 'rgba(255,165,85,' + (0.10 * Math.max(0, kS)).toFixed(3) + ')');
      sn.addColorStop(1, 'rgba(40,25,60,' + (0.14 * Math.max(0, kS)).toFixed(3) + ')');
      cx.fillStyle = sn; cx.fillRect(0, 0, W, H);
    }
    if (gp > 0.35 && hx != null && hy != null) {
      cx.save();
      var jangkau = biled ? 235 : 190;
      var bm = cx.createLinearGradient(hx, hy, hx + jangkau * ar, hy + 28);
      if (biled) {
        bm.addColorStop(0, 'rgba(225,245,255,' + (0.72 * gp).toFixed(3) + ')');
        bm.addColorStop(0.5, 'rgba(185,228,255,' + (0.34 * gp).toFixed(3) + ')');
        bm.addColorStop(1, 'rgba(165,215,255,0)');
      } else {
        bm.addColorStop(0, 'rgba(255,248,205,' + (0.58 * gp).toFixed(3) + ')');
        bm.addColorStop(0.45, 'rgba(255,236,168,' + (0.26 * gp).toFixed(3) + ')');
        bm.addColorStop(1, 'rgba(255,230,150,0)');
      }
      cx.fillStyle = bm;
      cx.beginPath();
      cx.moveTo(hx, hy - 5);
      cx.lineTo(hx + jangkau * ar, hy - 38);
      cx.lineTo(hx + jangkau * ar, hy + 52);
      cx.lineTo(hx, hy + 8);
      cx.closePath();
      cx.fill();
      var gl = cx.createRadialGradient(hx, hy, 1, hx, hy, biled ? 26 : 22);
      gl.addColorStop(0, biled ? ('rgba(235,250,255,' + (0.92 * gp).toFixed(3) + ')') : ('rgba(255,255,235,' + (0.85 * gp).toFixed(3) + ')'));
      gl.addColorStop(1, 'rgba(255,240,180,0)');
      cx.fillStyle = gl; cx.beginPath(); cx.arc(hx, hy, biled ? 26 : 22, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }
    if (gp > 0.4 && yJalan != null) {
      for (var lp = 0; lp < 2; lp++) {
        var lx = lp === 0 ? W * 0.22 : W * 0.78, ly = yJalan - 110;
        var sl = cx.createRadialGradient(lx, ly, 2, lx, ly, 85);
        sl.addColorStop(0, 'rgba(255,215,135,' + (0.22 * gp).toFixed(3) + ')');
        sl.addColorStop(1, 'rgba(255,215,135,0)');
        cx.fillStyle = sl; cx.beginPath(); cx.arc(lx, ly, 85, 0, Math.PI * 2); cx.fill();
      }
    }
  }
  function gambarEfekMusimRealistis(s, t, yJalan, offY) {
    var su = infoSuasanaDunia(s);
    var oy = offY || 0, yJ = yJalan != null ? yJalan : H * 0.62;
    var cw = s && s.cuacaInfo, lvlHujan = cw ? (cw.hujan || 0) : (s && s.hujan || 0);
    if (su.salju) {
      /* Salju turun / badai salju */
      cx.save();
      cx.fillStyle = su.badaiSalju ? 'rgba(218,232,248,0.28)' : 'rgba(226,238,252,0.12)';
      cx.fillRect(0, oy - 20, W, H + 40);
      var jmlS = su.badaiSalju ? 82 : 44;
      var spdS = su.badaiSalju ? 0.14 : 0.055;
      var driftS = su.badaiSalju ? -0.11 : -0.025;
      for (var si = 0; si < jmlS; si++) {
        var rS = 1.2 + (si % 4) * 0.65;
        var sx = ((acak(si * 19 + 3) * (W + 80) + t * driftS * (0.7 + (si % 3) * 0.3) + Math.sin(t * 0.0018 + si) * 14) % (W + 80) + (W + 80)) % (W + 80) - 40;
        var sy = oy + ((acak(si * 37 + 7) * (H + 40) + t * spdS * (0.7 + (si % 4) * 0.22)) % (H + 40));
        cx.fillStyle = si % 3 === 0 ? 'rgba(255,255,255,0.92)' : 'rgba(226,242,255,0.72)';
        cx.beginPath(); cx.arc(sx, sy, rS, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    } else if (!lvlHujan && su.musimKode === 'gugur' && su.iklim !== 'asean' && su.iklim !== 'gurun') {
      /* Daun gugur melayang pelan di musim gugur */
      cx.save();
      var wrDaun = ['#d97706', '#b45309', '#dc2626', '#ea580c', '#eab308'];
      for (var di = 0; di < 18; di++) {
        var dx = ((acak(di * 29 + 5) * (W + 60) - t * 0.032 * (0.8 + (di % 3) * 0.25) + Math.sin(t * 0.002 + di) * 18) % (W + 60) + (W + 60)) % (W + 60) - 30;
        var dy = oy + ((acak(di * 43 + 11) * (yJ + 60) + t * 0.026 * (0.75 + (di % 3) * 0.2)) % (yJ + 60));
        cx.save(); cx.translate(dx, dy); cx.rotate(Math.sin(t * 0.003 + di) * 1.1);
        cx.fillStyle = wrDaun[di % wrDaun.length];
        cx.beginPath(); cx.ellipse(0, 0, 3.6, 1.8, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
      cx.restore();
    } else if (!lvlHujan && su.musimKode === 'semi' && su.iklim === 'asia_timur') {
      /* Kelopak Sakura beterbangan di musim semi Jepang/Korea/Asia Timur */
      cx.save();
      for (var ki = 0; ki < 22; ki++) {
        var kx = ((acak(ki * 31 + 2) * (W + 60) - t * 0.028 * (0.75 + (ki % 3) * 0.25) + Math.sin(t * 0.0022 + ki) * 16) % (W + 60) + (W + 60)) % (W + 60) - 30;
        var ky = oy + ((acak(ki * 53 + 9) * (yJ + 60) + t * 0.022 * (0.7 + (ki % 3) * 0.2)) % (yJ + 60));
        cx.save(); cx.translate(kx, ky); cx.rotate(Math.sin(t * 0.0025 + ki) * 1.4);
        cx.fillStyle = ki % 2 ? 'rgba(251,207,232,0.88)' : 'rgba(249,168,212,0.78)';
        cx.beginPath(); cx.ellipse(0, 0, 2.8, 1.5, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
      cx.restore();
    } else if (!lvlHujan && su.iklim === 'gurun' && gelap((s && s.menit || 600) % 1440) < 0.55) {
      /* Kabut pasir halus gurun Timur Tengah di siang hari */
      cx.save();
      var gGur = cx.createLinearGradient(0, yJ - 70, 0, yJ + 24);
      gGur.addColorStop(0, 'rgba(245,204,132,0)');
      gGur.addColorStop(0.55, 'rgba(245,204,132,0.16)');
      gGur.addColorStop(1, 'rgba(245,204,132,0)');
      cx.fillStyle = gGur; cx.fillRect(0, yJ - 70, W, 94);
      cx.restore();
    }
  }
  var _avgDtFps = 16.6, _perfSkala = 1;
  function pantauPerforma60Fps(dt) {
    var d = Math.max(4, Math.min(80, dt || 16.6));
    _avgDtFps = _avgDtFps * 0.92 + d * 0.08;
    if (_avgDtFps > 28) _perfSkala = Math.max(0.60, _perfSkala - 0.02);
    else if (_avgDtFps < 20) _perfSkala = Math.min(1, _perfSkala + 0.015);
    return _perfSkala;
  }
  function gambarHujanRealistis(s, t, yJalan, offY) {
    gambarEfekMusimRealistis(s, t, yJalan, offY);
    var cw = s && s.cuacaInfo;
    var lvlHujan = cw ? (cw.hujan || 0) : (s.hujan || 0);
    var petirOn = cw ? !!cw.petir : (lvlHujan > 1);
    var angin = cw ? (cw.angin || 0.25) : 0.25;
    var banjirCm = cw ? (cw.banjirCm || 0) : (lvlHujan > 1 ? 40 : 0);
    if (!lvlHujan && !petirOn && banjirCm <= 0) return;
    var deras = lvlHujan >= 2, ribut = lvlHujan >= 3, oy = offY || 0, yJ = yJalan != null ? yJalan : H * 0.62;
    var pf = _perfSkala || 1;
    /* mendung & kabut hujan */
    if (lvlHujan > 0 || petirOn) {
      cx.fillStyle = 'rgba(16,26,42,' + (ribut ? 0.36 : deras ? 0.28 : 0.16) + ')';
      cx.fillRect(0, oy - 20, W, H + 40);
      var kabut = cx.createLinearGradient(0, yJ - 60, 0, yJ + 50);
      kabut.addColorStop(0, 'rgba(195,215,235,0)');
      kabut.addColorStop(0.5, 'rgba(195,215,235,' + (deras ? 0.16 : 0.08) + ')');
      kabut.addColorStop(1, 'rgba(195,215,235,0)');
      cx.fillStyle = kabut; cx.fillRect(0, yJ - 60, W, 110);
    }
    /* kilau aspal basah */
    if (lvlHujan > 0) {
      var basah = cx.createLinearGradient(0, yJ, 0, H);
      basah.addColorStop(0, 'rgba(140,185,230,' + (deras ? 0.20 : 0.11) + ')');
      basah.addColorStop(0.5, 'rgba(30,45,70,' + (deras ? 0.20 : 0.08) + ')');
      basah.addColorStop(1, 'rgba(160,200,240,' + (deras ? 0.14 : 0.06) + ')');
      cx.fillStyle = basah; cx.fillRect(0, yJ, W, H - yJ + 40);
    }
    /* Genangan banjir realistis HANYA menggenangi badan jalan (tinggi max 42px di area ban, tidak pernah naik menutup wajah/kepala!) */
    if (banjirCm >= 20) {
      var tinggiAir = Math.min(44, Math.max(18, Math.round(banjirCm * 0.68)));
      var yAir = yJ + 56;
      var grBnj = cx.createLinearGradient(0, yAir, 0, yAir + tinggiAir);
      grBnj.addColorStop(0, 'rgba(116,92,62,0.16)');
      grBnj.addColorStop(0.35, 'rgba(92,70,46,' + (banjirCm >= 50 ? 0.56 : 0.38) + ')');
      grBnj.addColorStop(1, 'rgba(62,48,32,' + (banjirCm >= 50 ? 0.68 : 0.48) + ')');
      cx.fillStyle = grBnj; cx.fillRect(0, yAir, W, tinggiAir);
      /* garis gelombang & riak air banjir (batched 1 path) */
      cx.strokeStyle = 'rgba(225,212,185,.38)'; cx.lineWidth = 1.4; cx.beginPath();
      for (var bi = 0; bi < 8; bi++) {
        var bx = ((t * 0.045 + bi * 58) % (W + 60)) - 30;
        var by = yAir + 6 + (bi % 3) * (tinggiAir * 0.28);
        cx.moveTo(bx, by); cx.quadraticCurveTo(bx + 14, by - 3, bx + 28, by);
      }
      cx.stroke();
    }
    /* riak & cipratan air di jalan basah + 3 lapis hujan teroptimasi 60 FPS (zero-alloc) */
    if (lvlHujan > 0) {
      cx.strokeStyle = 'rgba(215,235,255,' + (deras ? 0.44 : 0.28) + ')'; cx.lineWidth = 1;
      var nRiak = Math.max(6, Math.round((ribut ? 16 : deras ? 12 : 7) * pf));
      cx.beginPath();
      for (var ri = 0; ri < nRiak; ri++) {
        var rx = acak(ri + 710) * W, ry = yJ + 8 + acak(ri + 810) * Math.max(30, H - yJ - 20);
        var fase = ((t / 40 + ri * 7.3) % 12) / 12, rr = 2 + fase * 10;
        cx.moveTo(rx + rr, ry); cx.ellipse(rx, ry, rr, rr * 0.32, 0, 0, Math.PI * 2);
      }
      cx.stroke();
      /* P671: Hujan 3 lapis zero-allocation & 60 FPS stabil pada HP landscape */
      var slK = 1 + angin * 2.2;
      var lapis = [
        { n: Math.round((ribut ? 110 : deras ? 78 : 42) * pf), r: 0.65, len: 8, spd: 0.64, sl: 0.18 * slK, aE: 0.16, aK: 0.36 },
        { n: Math.round((ribut ? 62 : deras ? 44 : 24) * pf), r: 0.95, len: 12, spd: 0.88, sl: 0.22 * slK, aE: 0.22, aK: 0.46 },
        { n: Math.round((ribut ? 24 : deras ? 18 : 10) * pf), r: 1.4, len: 17, spd: 1.14, sl: 0.26 * slK, aE: 0.28, aK: 0.56 }
      ];
      var pjX = W + 100, pjY = H + 90;
      cx.lineCap = 'round';
      for (var li = 0; li < lapis.length; li++) {
        var L = lapis[li];
        cx.lineWidth = L.r; cx.strokeStyle = 'rgba(225,240,255,' + L.aE + ')';
        cx.beginPath();
        for (var hi = 0; hi < L.n; hi++) {
          var sd = hi + li * 400, vr = 0.8 + acak(sd + 700) * 0.45, sp = L.spd * vr;
          var hy = (acak(sd + 600) * pjY + t * sp) % pjY - 40 + oy;
          var hx = ((acak(sd + 500) * pjX - hy * L.sl) % pjX + pjX) % pjX - 20;
          var ln = L.len * (0.6 + acak(sd + 800) * 0.8) * (deras ? 1.15 : 1);
          cx.moveTo(hx, hy); cx.lineTo(hx + ln * L.sl, hy - ln);
        }
        cx.stroke();
        cx.fillStyle = 'rgba(236,246,255,' + L.aK + ')';
        for (var hi2 = 0; hi2 < L.n; hi2 += 2) {
          var sd2 = hi2 + li * 400, vr2 = 0.8 + acak(sd2 + 700) * 0.45, sp2 = L.spd * vr2;
          var hy2 = (acak(sd2 + 600) * pjY + t * sp2) % pjY - 40 + oy;
          var hx2 = ((acak(sd2 + 500) * pjX - hy2 * L.sl) % pjX + pjX) % pjX - 20;
          cx.fillRect(hx2 - L.r * 0.6, hy2 - L.r, L.r * 1.2, L.r * 2.1);
        }
      }
      /* cipratan butir air memantul di aspal & trotoar */
      var nCip = ribut ? 70 : deras ? 50 : 22;
      cx.fillStyle = 'rgba(230,242,255,.55)'; cx.beginPath();
      for (var ci = 0; ci < nCip; ci++) {
        var per = 260 + acak(ci + 1300) * 160, fz = ((t + acak(ci + 1400) * per) % per) / per;
        var siklusC = Math.floor((t + acak(ci + 1400) * per) / per);
        var cxp = acak(ci * 7 + siklusC * 13 + 1500) * W, cyp = yJ - 50 + acak(ci * 11 + siklusC * 17 + 1600) * Math.max(40, H - yJ + 40);
        if (fz > 0.75) continue;
        var uC = fz / 0.75;
        for (var cb = -1; cb <= 1; cb += 2) { var dx = cb * (2 + uC * 5), dy = -(uC * (1 - uC)) * 14; cx.moveTo(cxp + dx + 0.9, cyp + dy); cx.arc(cxp + dx, cyp + dy, 0.9, 0, Math.PI * 2); }
      }
      cx.fill();
    }
    /* P657 (Tahap 3): Sambaran petir bercabang realistis + pendar biru langit & kilatan pantulan aspal basah */
    if (petirOn) {
      var siklusPetir = t % (ribut ? 4600 : 6800);
      var fPetir = (siklusPetir < 130) ? (1 - siklusPetir / 130) : (siklusPetir > 190 && siklusPetir < 285) ? (0.78 * (1 - (siklusPetir - 190) / 95)) : 0;
      if (fPetir > 0.02) {
        cx.save();
        var gSkyFl = cx.createLinearGradient(0, oy - 20, 0, H + 20);
        gSkyFl.addColorStop(0, 'rgba(210,235,255,' + (0.38 * fPetir).toFixed(3) + ')');
        gSkyFl.addColorStop(0.55, 'rgba(186,224,255,' + (0.20 * fPetir).toFixed(3) + ')');
        gSkyFl.addColorStop(1, 'rgba(200,232,255,' + (0.26 * fPetir).toFixed(3) + ')');
        cx.fillStyle = gSkyFl;
        cx.fillRect(0, oy - 20, W, H + 40);
        var seedP = Math.floor(t / (ribut ? 4600 : 6800));
        var px0 = 60 + ((seedP * 97) % Math.max(120, W - 120));
        var pts = [
          [px0, 10],
          [px0 - 14 + (seedP % 11), 58],
          [px0 + 10 - (seedP % 9), 104],
          [px0 - 18 + (seedP % 13), 156],
          [px0 + 6, 208]
        ];
        /* Pendar halo biru-ungu petir */
        cx.strokeStyle = 'rgba(125,211,252,' + (0.55 * fPetir).toFixed(3) + ')';
        cx.lineWidth = 7; cx.lineCap = 'round'; cx.lineJoin = 'round';
        cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]);
        for (var pi = 1; pi < pts.length; pi++) cx.lineTo(pts[pi][0], pts[pi][1]);
        cx.stroke();
        /* Inti putih tajam + 2 cabang petir */
        cx.strokeStyle = 'rgba(248,252,255,' + (0.95 * fPetir).toFixed(3) + ')';
        cx.lineWidth = 2.4;
        cx.stroke();
        cx.lineWidth = 1.4;
        cx.beginPath();
        cx.moveTo(pts[1][0], pts[1][1]); cx.lineTo(pts[1][0] + 24, pts[1][1] + 28); cx.lineTo(pts[1][0] + 34, pts[1][1] + 54);
        cx.moveTo(pts[2][0], pts[2][1]); cx.lineTo(pts[2][0] - 26, pts[2][1] + 26); cx.lineTo(pts[2][0] - 32, pts[2][1] + 48);
        cx.stroke();
        cx.restore();
      }
    }
  }
  /* ---------- interior hunian realistis (9 variasi Kos/Kontrakan/Apartemen + 3 tipe Rumah Milik Sendiri, skala arsitektur 0.85 px/cm) ---------- */
  var TEMA_HUNIAN = {
    kos_hemat: { dinding: '#ebe1cc', plint: '#b8a082', lantai: '#c8a684', ubin: 'kotak', jendela: 'teralis', kasur: 'busa', lampu: 'bohlam', gorden: '#b85c4a', sprei: '#5a8fb8' },
    kos_ac: { dinding: '#dce8ee', plint: '#b6c5ce', lantai: '#e3e7ea', ubin: 'kotak', jendela: 'atap', kasur: 'kayu', lampu: 'plafon', gorden: '#3b7a9e', sprei: '#3d8b84', ac: true },
    kos_eksklusif: { dinding: '#e9dfd2', plint: '#8c6b48', lantai: '#dfd8cc', ubin: 'granit', panelKayu: true, jendela: 'kacaLebar', kasur: 'springbed', lampu: 'gantung', gorden: '#7a5c44', sprei: '#8e5572', ac: true },
    kontrakan_petak: { dinding: '#d7e8d4', plint: '#9eb49a', lantai: '#cfb699', ubin: 'kotak', jendela: 'nako', kasur: 'kayu', lampu: 'bohlam', gorden: '#d4843e', sprei: '#5f9a64' },
    kontrakan_1kt: { dinding: '#efe7d6', plint: '#a5845c', lantai: '#dfd4c1', ubin: 'kotakBesar', listDinding: true, jendela: 'pohon', kasur: 'springbed', lampu: 'plafon', gorden: '#5a8a7a', sprei: '#b86456' },
    kontrakan_2kt: { dinding: '#f2eee6', plint: '#8b6c4c', lantai: '#e6dfd4', ubin: 'granit', listDinding: true, lukisan: true, jendela: 'taman', kasur: 'springbed', lampu: 'gantung', gorden: '#4b6b88', sprei: '#3d6b82', ac: true },
    apt_rusunami: { dinding: '#e2e6ea', plint: '#9aa4ae', lantai: '#cfd5dc', ubin: 'vinyl', jendela: 'gedung', kasur: 'kayu', lampu: 'plafon', gorden: '#526478', sprei: '#4c7a9c', ac: true },
    apt_studio: { dinding: '#e5dfd8', plint: '#75563b', lantai: '#bfa07a', ubin: 'parket', panelKayu: true, jendela: 'skyline', kasur: 'springbed', lampu: 'gantung', gorden: '#4a5568', sprei: '#2e5c6e', ac: true },
    apt_2br: { dinding: '#f4efe7', plint: '#63462d', lantai: '#eae4da', ubin: 'marmer', panelMewah: true, lukisan: true, jendela: 'panorama', kasur: 'king', lampu: 'chandelier', gorden: '#6b4e71', sprei: '#7a3b58', ac: true },
    rumah_subsidi: { dinding: '#dfe8dc', plint: '#aebaa9', lantai: '#dad2c4', ubin: 'kotakBesar', jendela: 'pohon', kasur: 'kayu', lampu: 'plafon', gorden: '#5a8a7a', sprei: '#7a9e6a' },
    rumah_komersial: { dinding: '#efe7d8', plint: '#9c7d58', lantai: '#e3dcd0', ubin: 'granit', listDinding: true, lukisan: true, jendela: 'taman', kasur: 'springbed', lampu: 'gantung', gorden: '#8a624a', sprei: '#b85c52' },
    rumah_mewah: { dinding: '#f6f1ea', plint: '#b89b67', lantai: '#ece6dc', ubin: 'marmer', panelMewah: true, lukisan: true, jendela: 'panorama', kasur: 'king', lampu: 'chandelier', gorden: '#7a5a8a', sprei: '#8e3b56' },
    villa_dinas_bali: { dinding: '#f3e1c8', plint: '#7c2d12', lantai: '#b87644', ubin: 'parket', panelKayu: true, jendela: 'taman', kasur: 'kayu', lampu: 'gantung', gorden: '#b45309', sprei: '#9a3412', ac: true },
    rumah_dinas_pontianak: { dinding: '#e8edf0', plint: '#0c4a6e', lantai: '#cbd5e1', ubin: 'granit', listDinding: true, jendela: 'kacaLebar', kasur: 'springbed', lampu: 'plafon', gorden: '#0369a1', sprei: '#0f766e', ac: true },
    hotel_melati: { dinding: '#efe0be', plint: '#8c6239', lantai: '#c4ab89', ubin: 'kotak', jendela: 'nako', kasur: 'busa', lampu: 'bohlam', gorden: '#b45309', sprei: '#3b5998', ac: false, hotelNama: 'Penginapan Melati', hotelTier: 1 },
    hotel_wisma: { dinding: '#d9ece3', plint: '#3f6b58', lantai: '#e2e8e4', ubin: 'kotakBesar', listDinding: true, jendela: 'pohon', kasur: 'kayu', lampu: 'plafon', gorden: '#2c5e4f', sprei: '#8b2635', ac: true, hotelNama: 'Wisma / Losmen AC', hotelTier: 2 },
    hotel_hotel3: { dinding: '#e7ecf2', plint: '#475569', lantai: '#cbb396', ubin: 'parket', panelKayu: true, lukisan: true, jendela: 'gedung', kasur: 'springbed', lampu: 'gantung', gorden: '#1e3a8a', sprei: '#f8fafc', ac: true, tvHotel: true, hotelNama: 'Hotel Bintang 3', hotelTier: 3 },
    hotel_hotel4: { dinding: '#efe7da', plint: '#6b4c35', lantai: '#c7a780', ubin: 'parket', panelMewah: true, lukisan: true, jendela: 'skyline', kasur: 'springbed', lampu: 'gantung', gorden: '#065f46', sprei: '#f8fafc', ac: true, tvHotel: true, sofaHotel: true, hotelNama: 'Hotel Bintang 4', hotelTier: 4 },
    hotel_hotel5: { dinding: '#2e243d', plint: '#d4af37', lantai: '#ede6d8', ubin: 'marmer', panelMewah: true, lukisan: true, jendela: 'panorama', kasur: 'king', lampu: 'chandelier', gorden: '#7e1d4e', sprei: '#ffffff', ac: true, tvHotel: true, sofaHotel: true, hotelNama: 'Suite Bintang 5 Mewah', hotelTier: 5 }
  };
  function gambarPemandanganJendela(jenis, x, y, w, h, m) {
    var l = langit(m), gp = gelap(m);
    var gr = cx.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, l[0]); gr.addColorStop(1, l[1]);
    cx.save();
    cx.beginPath(); cx.rect(x, y, w, h); cx.clip();
    cx.fillStyle = gr; cx.fillRect(x, y, w, h);
    if (gp > 0.35) {
      for (var st = 0; st < 8; st++) bulat(x + 8 + ((st * 29) % (w - 14)), y + 8 + ((st * 17) % Math.max(18, h * 0.45)), 1.1, 'rgba(255,255,235,.8)');
    }
    if (jenis === 'skyline' || jenis === 'panorama' || jenis === 'gedung') {
      /* cakrawala gedung bertingkat khas apartemen kota */
      var nG = jenis === 'panorama' ? 7 : 5, bw = Math.ceil(w / nG) + 4;
      for (var i = 0; i < nG; i++) {
        var gh = (0.34 + ((i * 37 + 13) % 42) / 100) * h;
        var gx = x + i * (w / nG) - 2, gy = y + h - gh;
        kotak(gx, gy, bw - 3, gh, gp > 0.35 ? ['#1f2937', '#273449', '#1b2432'][i % 3] : ['#7f95a8', '#90a4b5', '#6c8296'][i % 3]);
        for (var wy = gy + 6; wy < y + h - 6; wy += 9) {
          for (var wx = gx + 4; wx < gx + bw - 8; wx += 7) {
            if ((wx + wy + i) % 3 !== 0) {
              cx.fillStyle = gp > 0.3 ? 'rgba(255,222,135,.85)' : 'rgba(220,240,255,.55)';
              cx.fillRect(wx, wy, 3.5, 4.5);
            }
          }
        }
      }
      if (jenis === 'skyline' || jenis === 'panorama') {
        /* pagar kaca balkon apartemen */
        kotak(x, y + h - 18, w, 18, 'rgba(180,215,235,.24)');
        kotak(x, y + h - 19, w, 2, '#5c6b77');
      }
    } else if (jenis === 'pohon' || jenis === 'taman' || jenis === 'nako') {
      /* suasana kontrakan / rumah tapak: pagar, pepohonan hijau & tanaman pot */
      kotak(x, y + h - 22, w, 22, gp > 0.4 ? '#2d4a35' : '#6ca86a');
      bulat(x + w * 0.25, y + h - 24, 18, gp > 0.4 ? '#1f4229' : '#3f8a48');
      bulat(x + w * 0.72, y + h - 28, 22, gp > 0.4 ? '#264f32' : '#4c9a54');
      if (jenis === 'taman') {
        kotak(x, y + h - 10, w, 3, '#d8d2c5');
        bulat(x + w * 0.5, y + h - 15, 5, '#e85d75');
      }
    } else {
      /* atap genteng tetangga khas kos-kosan dalam gang */
      cx.fillStyle = gp > 0.4 ? '#4a352c' : '#b56345';
      cx.beginPath(); cx.moveTo(x - 6, y + h); cx.lineTo(x + w * 0.35, y + h - 26); cx.lineTo(x + w * 0.75, y + h - 26); cx.lineTo(x + w + 6, y + h); cx.closePath(); cx.fill();
      kotak(x + w * 0.1, y + h - 10, w * 0.8, 10, gp > 0.4 ? '#3c424a' : '#d6cfc2');
    }
    cx.restore();
    /* P659 (Tahap 5): Cahaya matahari/senja/bulan masuk alami melalui jendela ke dalam ruangan rumah & hotel */
    cx.save();
    if (gp < 0.32) {
      var senjaJ = !!_cahayaAdegan.senja;
      var aBeamJ = Math.max(0.05, (0.20 - gp * 0.48));
      var gSunJ = cx.createLinearGradient(x, y, x + w * 1.1, y + h * 1.85);
      gSunJ.addColorStop(0, senjaJ ? ('rgba(255,190,118,' + aBeamJ.toFixed(3) + ')') : ('rgba(255,248,220,' + aBeamJ.toFixed(3) + ')'));
      gSunJ.addColorStop(1, 'rgba(255,248,220,0)');
      cx.fillStyle = gSunJ;
      cx.beginPath();
      cx.moveTo(x, y); cx.lineTo(x + w, y);
      cx.lineTo(x + w + 54, y + h + 74); cx.lineTo(x + 18, y + h + 74);
      cx.closePath(); cx.fill();
    } else if (gp >= 0.40) {
      var gMoonJ = cx.createLinearGradient(x, y, x + w * 0.8, y + h * 1.5);
      gMoonJ.addColorStop(0, 'rgba(147,197,253,' + (0.11 * gp).toFixed(3) + ')');
      gMoonJ.addColorStop(1, 'rgba(147,197,253,0)');
      cx.fillStyle = gMoonJ;
      cx.beginPath();
      cx.moveTo(x, y); cx.lineTo(x + w, y);
      cx.lineTo(x + w + 36, y + h + 46); cx.lineTo(x + 10, y + h + 46);
      cx.closePath(); cx.fill();
    }
    cx.restore();
  }
  var _geserPrb = 0;
  var _geserRumahX = 0, _rumZm = 1, _rumX = 0, _rumY = 0, _rumMinX = 0, _rumMinY = 0, _rumMaxW = 360, _rumMaxH = 640;
  function gambarInteriorHunian(s, t) {
    /* Layar landscape: perbesar skala ruangan, perabot, kasur, karakter & HB agar penuh dan proporsional */
    var adaLt2 = !!(s && (s.rumah === 'mewah' || s.rumah === 'komersial' || s.rumah === 'subsidi' || s.hunianId === 'kontrakan_2kt' || s.hunianId === 'kontrakan_keluarga'));
    var hbA = s && s.hbAnim;
    var isHbRum = !!(hbA && !hbA.mesra && (!hbA.varian || hbA.varian === 'kamar' || hbA.varian === 'foreplay' || hbA.varian === 'sofa' || hbA.varian === 'tv' || hbA.varian === 'hotel' || hbA.hotelId));
    var zm = 1, dx = 0, dy = 0;
    if (W > 560) {
      if (isHbRum && hbA.studioSaksi) {
        /* Sudut pandang studio: tarik kamera lebih lebar sedikit agar ranjang HB + produser, kameramen, ring light & suami penonton muat seutuhnya di kamar! */
        zm = Math.min(1.66, Math.max(1.36, W / 500));
        var xFocSt = 158 + ((hbA.studioTake || 1) % 2 === 1 ? -6 : 8);
        var yFocSt = 300;
        dx = Math.round(W * 0.5 - xFocSt * zm);
        dy = Math.round(H * 0.54 - yFocSt * zm);
      } else if (isHbRum) {
        var vHb = hbA.varian || 'kamar';
        zm = Math.min(2.65, Math.max(2.15, W / 360));
        var xFoc = vHb === 'sofa' ? 290 : vHb === 'tv' ? 186 : 74;
        var yFoc = (vHb === 'sofa' || vHb === 'tv') ? 326 : 296;
        dx = Math.round(W * 0.5 - xFoc * zm);
        dy = Math.round(H * 0.54 - yFoc * zm);
      } else if (adaLt2) {
        zm = Math.min(1.20, Math.max(1.10, H / 412));
        dx = Math.round((W - 360 * zm) * 0.5);
        dy = Math.round(14 - 8 * zm);
      } else {
        zm = Math.min(1.48, Math.max(1.28, W / 580));
        dx = Math.round((W - 360 * zm) * 0.5);
        dy = Math.round(H * 0.55 - 280 * zm);
      }
    }
    _geserRumahX = 0; _rumZm = zm; _rumX = dx; _rumY = dy;
    /* P452: ruang kosong kiri-kanan dipakai agar kasur, karpet & sofa berjarak (adegan HB tetap posisi lama) */
    _geserPrb = (!isHbRum && W > 560) ? Math.max(0, Math.min(58, Math.floor((W / zm - 360) / 2) - 10)) : 0;
    _rumMinX = -dx / zm; _rumMinY = -dy / zm; _rumMaxW = W / zm; _rumMaxH = H / zm;
    cx.save(); cx.translate(dx, dy); cx.scale(zm, zm);
    /* Lapisan penuh layar (gelap malam, lampu, tidur) menutup seluruh kanvas walau sedang di-zoom */
    var fr = cx.fillRect;
    if (zm !== 1 || dx || dy) {
      cx.fillRect = function (x, y, w, h) {
        if (x <= 0 && x + w >= W - 1) {
          var fhFull = (y <= 0 && y + h >= H - 1);
          return fr.call(cx, _rumMinX, fhFull ? _rumMinY : y, _rumMaxW, fhFull ? _rumMaxH : h);
        }
        return fr.call(cx, x, y, w, h);
      };
    }
    try { gambarInteriorHunianAsli(s, t); } finally { cx.fillRect = fr; cx.restore(); }
  }
  function gambarInteriorHunianAsli(s, t) {
    var m = s.menit % 1440;
    var isRumahDinas = !!(s.diMessKapal && s.diMessKapal.mode === 'rumah_dinas');
    var isHotelHb = !!(s.hbAnim && (s.hbAnim.hotelId || s.hbAnim.varian === 'hotel'));
    var temaDinas = isRumahDinas ? (s.diMessKapal.temaKota || '') : '';
    var b = isHotelHb ? {} : isRumahDinas ? { ac: true, tv: true } : (s.barang || {});
    var kunciTema = isHotelHb
      ? ('hotel_' + (s.hbAnim.hotelId || 'hotel3'))
      : isRumahDinas
      ? (temaDinas === 'bali' ? 'villa_dinas_bali' : 'rumah_dinas_pontianak')
      : s.kunjunganIstriLn ? 'apartemen_studio'
      : (s.rumah ? ('rumah_' + s.rumah) : (s.hunianId || 'kos_ac'));
    var bAsli = isHotelHb ? null : (s.kunjunganIstriLn ? { ac: true, tv: true, springbed: true } : b);
    var T = TEMA_HUNIAN[kunciTema] || TEMA_HUNIAN.kos_ac;
    if (isHotelHb) b = { ac: !!T.ac, tv: !!T.tvHotel, sofa: !!T.sofaHotel, springbed: T.hotelTier >= 3 };
    else b = bAsli;
    /* P74.9: Interior 2D konsisten 100% menyatu dengan karakter Anime 2D (tanpa wallpaper foto P72) */
    /* garis pertemuan dinding & lantai: menyisakan ruang bersih di atas dock bawah */
    var lantai = Math.max(308, Math.min(372, Math.round(H * 0.56)));
    var yBerdiri = lantai + 56;
    var rX0 = _rumMinX, rY0 = _rumMinY, rW = _rumMaxW, rX1 = rX0 + rW, rY1 = rY0 + _rumMaxH;

    /* 1. Dinding & aksen arsitektur tiap tipe rumah/kos/kontrakan/apartemen */
    kotak(rX0, rY0, rW, lantai - rY0, T.dinding);
    if (T.panelKayu) {
      kotak(0, rY0, 68, lantai - rY0, '#c9a87c');
      cx.fillStyle = 'rgba(85,55,28,.22)';
      for (var px = 6; px < 68; px += 8) cx.fillRect(px, rY0, 3, lantai - rY0);
    } else if (T.panelMewah) {
      cx.strokeStyle = 'rgba(184,155,103,.38)'; cx.lineWidth = 1.5;
      cx.strokeRect(14, lantai - 186, 94, 156);
      cx.strokeRect(252, lantai - 186, 94, 156);
      kotak(rX0, lantai - 198, rW, 4, 'rgba(184,155,103,.45)');
    } else if (T.listDinding) {
      kotak(rX0, lantai - 68, rW, 68, 'rgba(0,0,0,.035)');
      kotak(rX0, lantai - 70, rW, 3, T.plint);
    } else {
      cx.fillStyle = 'rgba(0,0,0,.025)';
      for (var wx = Math.floor(rX0 / 36) * 36; wx < rX1; wx += 36) cx.fillRect(wx, rY0, 1.5, lantai - rY0);
    }
    /* P71: Ambient Occlusion dinding + lantai bertekstur & kilau cahaya jendela HD agar rumah tidak datar seperti kertas */
    var aoAtas = cx.createLinearGradient(0, rY0, 0, rY0 + 56);
    aoAtas.addColorStop(0, 'rgba(15,23,42,0.22)'); aoAtas.addColorStop(1, 'rgba(15,23,42,0)');
    cx.fillStyle = aoAtas; cx.fillRect(rX0, rY0, rW, 56);
    var aoBawah = cx.createLinearGradient(0, lantai - 28, 0, lantai);
    aoBawah.addColorStop(0, 'rgba(15,23,42,0)'); aoBawah.addColorStop(1, 'rgba(15,23,42,0.16)');
    cx.fillStyle = aoBawah; cx.fillRect(rX0, lantai - 28, rW, 28);
    kotak(rX0, lantai - 7, rW, 7, T.plint);

    /* 2. Lantai sesuai material (keramik, granit, parket kayu, vinyl, marmer) + gradien kedalaman 3D */
    var grLnt = cx.createLinearGradient(0, lantai, 0, rY1);
    grLnt.addColorStop(0, T.lantai); grLnt.addColorStop(1, geserHex(T.lantai, -28));
    cx.fillStyle = grLnt; cx.fillRect(rX0, lantai, rW, rY1 - lantai);
    if (T.ubin === 'parket') {
      cx.strokeStyle = 'rgba(75,45,20,.18)'; cx.lineWidth = 1;
      for (var py = lantai + 12; py < rY1; py += 14) { cx.beginPath(); cx.moveTo(rX0, py); cx.lineTo(rX1, py); cx.stroke(); }
      for (var pxx = Math.floor(rX0 / 44) * 44; pxx < rX1; pxx += 44) { cx.beginPath(); cx.moveTo(pxx, lantai); cx.lineTo(pxx - 18, rY1); cx.stroke(); }
    } else if (T.ubin === 'marmer' || T.ubin === 'granit') {
      cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1;
      for (var gy = lantai + 28; gy < rY1; gy += 32) { cx.beginPath(); cx.moveTo(rX0, gy); cx.lineTo(rX1, gy); cx.stroke(); }
      for (var gx2 = Math.floor(rX0 / 64) * 64 + 20; gx2 < rX1 + 40; gx2 += 64) { cx.beginPath(); cx.moveTo(gx2, lantai); cx.lineTo(gx2 - 26, rY1); cx.stroke(); }
    } else {
      var stepU = T.ubin === 'kotakBesar' ? 34 : 24;
      cx.strokeStyle = 'rgba(0,0,0,.075)'; cx.lineWidth = 1;
      for (var uy = lantai + stepU; uy < rY1; uy += stepU) { cx.beginPath(); cx.moveTo(rX0, uy); cx.lineTo(rX1, uy); cx.stroke(); }
      for (var ux = Math.floor(rX0 / (stepU * 1.6)) * stepU * 1.6; ux < rX1 + 30; ux += stepU * 1.6) { cx.beginPath(); cx.moveTo(ux, lantai); cx.lineTo(ux - 24, rY1); cx.stroke(); }
    }
    /* Kilau pantulan cahaya jendela & volumetric light shaft pada lantai rumah */
    var gpR = gelap(m);
    if (gpR < 0.65) {
      var grSunR = cx.createLinearGradient(90, lantai - 120, 175, lantai + 120);
      grSunR.addColorStop(0, 'rgba(255,244,205,' + (0.20 * (1 - gpR)).toFixed(3) + ')');
      grSunR.addColorStop(1, 'rgba(255,244,205,0)');
      cx.fillStyle = grSunR;
      cx.beginPath(); cx.moveTo(86, lantai - 70); cx.lineTo(190, lantai - 70); cx.lineTo(245, lantai + 125); cx.lineTo(105, lantai + 125); cx.closePath(); cx.fill();
    } else {
      /* Halo hangat lampu plafon malam hari */
      var grLpR = cx.createRadialGradient(180, 42, 4, 180, 42, 165);
      grLpR.addColorStop(0, 'rgba(255,232,165,0.28)'); grLpR.addColorStop(1, 'rgba(255,232,165,0)');
      cx.fillStyle = grLpR; cx.fillRect(rX0, rY0, rW, lantai + 90 - rY0);
    }

    /* 3. Jendela & Pemandangan Luar (85 cm s/d 205 cm di dinding) */
    var isPano = T.jendela === 'skyline' || T.jendela === 'panorama';
    var jx = isPano ? 82 : 84, jy = isPano ? (lantai - 178) : (lantai - 166);
    var jw = isPano ? 142 : 104, jh = isPano ? 148 : 96;
    kotak(jx - 4, jy - 4, jw + 8, jh + 8, isPano ? '#374151' : '#7c5e3c');
    gambarPemandanganJendela(T.jendela, jx, jy, jw, jh, m);
    if (T.jendela === 'teralis') {
      cx.strokeStyle = '#4b5563'; cx.lineWidth = 1.4;
      for (var ty = jy + 16; ty < jy + jh; ty += 16) { cx.beginPath(); cx.moveTo(jx, ty); cx.lineTo(jx + jw, ty); cx.stroke(); }
      kotak(jx + jw / 2 - 1.5, jy, 3, jh, '#7c5e3c');
    } else if (T.jendela === 'nako') {
      cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 1.2;
      for (var ny = jy + 12; ny < jy + jh; ny += 12) { cx.beginPath(); cx.moveTo(jx, ny); cx.lineTo(jx + jw, ny); cx.stroke(); }
      kotak(jx + jw / 2 - 2, jy, 4, jh, '#7c5e3c');
    } else {
      kotak(jx + jw / 2 - 1.5, jy, 3, jh, isPano ? '#374151' : '#7c5e3c');
    }
    /* batang gorden & gorden samping */
    kotak(jx - 10, jy - 9, jw + 20, 5, '#4a3728');
    kotakBulat(jx - 8, jy - 5, 16, jh + 10, 4, T.gorden);
    kotakBulat(jx + jw - 8, jy - 5, 16, jh + 10, 4, T.gorden);

    /* P316: Nuansa Interior Khas Kota (Bali banget vs Pontianak/Kapuas) agar tiap rumah kota terasa berbeda! */
    var temaKotaH = (s.diMessKapal && s.diMessKapal.temaKota) || (s.provId === 'bali' || s.wilayahId === 'denpasar' ? 'bali' : s.wilayahId === 'pontianak' ? 'pontianak' : '');
    if (temaKotaH === 'bali') {
      /* P324: Desain Villa Bali 100% autentik (kaso kayu jati plafon, pilar batu paras, dinding bata terakota, ukiran Bali, Candi Bentar, kelapa & pot kamboja) */
      cx.save();
      /* Balok & kaso kayu jati tropis di plafon atas */
      kotak(rX0, rY0, rW, 14 - rY0, '#5c2d0e');
      for (var rkB = Math.floor(rX0 / 44) * 44 + 18; rkB < rX1; rkB += 44) { kotak(rkB, rY0, 8, 22 - rY0, '#78350f'); }
      /* Pilar batu paras Bali di tepi kiri & kanan ruangan */
      kotak(rX0, 14, 18, lantai - 14, '#d6b892');
      kotak(rX1 - 18, 14, 18, lantai - 14, '#d6b892');
      cx.strokeStyle = 'rgba(120,53,15,0.35)'; cx.lineWidth = 1;
      for (var bpY = 26; bpY < lantai - 8; bpY += 16) {
        cx.beginPath(); cx.moveTo(rX0, bpY); cx.lineTo(rX0 + 18, bpY); cx.moveTo(rX1 - 18, bpY); cx.lineTo(rX1, bpY); cx.stroke();
      }
      /* Dinding bata terakota hangat bagian bawah */
      kotak(rX0 + 18, lantai - 72, rW - 36, 65, 'rgba(180,83,9,0.22)');
      cx.strokeStyle = 'rgba(154,52,18,0.36)'; cx.lineWidth = 1;
      for (var byB = lantai - 68; byB < lantai - 8; byB += 12) {
        cx.beginPath(); cx.moveTo(rX0 + 18, byB); cx.lineTo(rX1 - 18, byB); cx.stroke();
      }
      /* Ornamen ukiran kayu/paras Bali keemasan di atas jendela */
      kotakBulat(jx - 8, jy - 24, jw + 16, 14, 4, '#78350f');
      kotak(jx + 4, jy - 20, jw - 8, 6, '#d97706');
      bulat(jx + jw / 2, jy - 17, 5, '#f59e0b');
      /* Siluet Gapura Candi Bentar & pohon kelapa di luar jendela Bali */
      kotak(jx + 10, jy + jh - 34, 12, 34, 'rgba(120,53,15,0.82)');
      kotak(jx + jw - 22, jy + jh - 34, 12, 34, 'rgba(120,53,15,0.82)');
      kotak(jx + 7, jy + jh - 39, 18, 5, 'rgba(146,64,14,0.9)');
      kotak(jx + jw - 25, jy + jh - 39, 18, 5, 'rgba(146,64,14,0.9)');
      /* Pot bunga Kamboja (Frangipani) khas Bali di sudut kiri lantai */
      kotakBulat(20, lantai - 20, 22, 22, 4, '#9a3412');
      bulat(26, lantai - 26, 6.5, '#15803d'); bulat(36, lantai - 28, 6.5, '#16a34a'); bulat(31, lantai - 33, 6, '#15803d');
      bulat(28, lantai - 30, 3.2, '#fef9c3'); bulat(35, lantai - 26, 3.2, '#fef08a'); bulat(32, lantai - 35, 2.8, '#ffffff');
      /* Papan elegan Villa Dinas Bali (di bawah lampu gantung agar tidak tertimpa) */
      kotakBulat(rX0 + rW / 2 - 80, 48, 160, 18, 6, 'rgba(120,53,15,0.90)');
      cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#fef3c7'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText('🌺 VILLA DINAS BALI · GRATIS', rX0 + rW / 2, 57);
      cx.restore();
    } else if (temaKotaH === 'pontianak' && s.diMessKapal && s.diMessKapal.mode === 'rumah_dinas') {
      /* Aksen Rumah Dinas Pontianak: panel kayu ulin hangat, ornamen corak insang Melayu & nuansa tepian Sungai Kapuas */
      cx.save();
      kotak(rX0, lantai - 68, rW, 61, 'rgba(120,53,15,0.12)');
      cx.strokeStyle = 'rgba(202,138,4,0.42)'; cx.lineWidth = 1.6;
      for (var ixP = rX0 + 8; ixP < rX1 - 8; ixP += 18) {
        cx.beginPath(); cx.moveTo(ixP, lantai - 66); cx.lineTo(ixP + 9, lantai - 72); cx.lineTo(ixP + 18, lantai - 66); cx.stroke();
      }
      /* Kilau air Sungai Kapuas di bagian bawah jendela */
      kotak(jx, jy + jh - 14, jw, 14, 'rgba(3,105,161,0.55)');
      kotakBulat(rX0 + rW / 2 - 86, 12, 172, 18, 6, 'rgba(12,74,110,0.86)');
      cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#e0f2fe'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText('🌊 RUMAH DINAS PONTIANAK · GRATIS', rX0 + rW / 2, 21);
      cx.restore();
    }

    /* 4. Pintu kamar 2.5D proporsional + Lemari Pakaian kayu 2.5D (satu style dengan bangunan luar 2.5D!) */
    var px0 = 288, pw = 60, ph = 166;
    kotak(px0 - 5, lantai - ph - 4, pw + 10, ph + 5, 'rgba(15,23,42,0.16)');
    kotak(px0 - 3, lantai - ph - 3, pw + 6, ph + 3, '#5c432c');
    var grPt = cx.createLinearGradient(px0, lantai - ph, px0 + pw, lantai);
    grPt.addColorStop(0, T.panelMewah ? '#68482f' : isPano ? '#e2e8f0' : '#a8825a');
    grPt.addColorStop(1, T.panelMewah ? '#47301e' : isPano ? '#b8c4cf' : '#7c5d3d');
    cx.fillStyle = grPt; cx.fillRect(px0, lantai - ph, pw, ph);
    cx.strokeStyle = 'rgba(0,0,0,.18)'; cx.lineWidth = 1.3;
    cx.strokeRect(px0 + 8, lantai - ph + 12, pw - 16, 62);
    cx.strokeRect(px0 + 8, lantai - ph + 86, pw - 16, 64);
    bulat(px0 + 10, lantai - 82, 3.2, '#e2c574');
    /* Lemari Pakaian kayu 2.5D di samping pintu */
    if (!b.kulkas2 && !b.kulkas) {
      var lxL = 224, lwL = 54, lhL = 136;
      kotak(lxL + lwL - 2, lantai - lhL + 4, 7, lhL, 'rgba(15,23,42,0.18)');
      var grLm = cx.createLinearGradient(lxL, lantai - lhL, lxL, lantai);
      grLm.addColorStop(0, '#8d6342'); grLm.addColorStop(1, '#5e4028');
      cx.fillStyle = grLm; cx.fillRect(lxL, lantai - lhL, lwL, lhL);
      kotak(lxL - 2, lantai - lhL - 4, lwL + 4, 5, '#4a311e');
      cx.strokeStyle = 'rgba(0,0,0,.22)'; cx.lineWidth = 1.2;
      cx.strokeRect(lxL + 4, lantai - lhL + 6, lwL / 2 - 5, lhL - 14);
      cx.strokeRect(lxL + lwL / 2 + 1, lantai - lhL + 6, lwL / 2 - 5, lhL - 14);
      kotak(lxL + lwL / 2 - 4, lantai - lhL + 56, 2, 14, '#e2c574');
      kotak(lxL + lwL / 2 + 2, lantai - lhL + 56, 2, 14, '#e2c574');
    }

    /* 5. Lampu plafon & hiasan dinding */
    if (T.lampu === 'chandelier') {
      kotak(178, 0, 4, 24, '#b89b67'); kotakBulat(154, 22, 52, 6, 3, '#b89b67');
      bulat(160, 31, 5, '#fff6d6'); bulat(180, 33, 6, '#fff6d6'); bulat(200, 31, 5, '#fff6d6');
    } else if (T.lampu === 'gantung') {
      kotak(179, 0, 2, 28, '#374151');
      cx.fillStyle = '#d99b43'; cx.beginPath(); cx.arc(180, 34, 13, Math.PI, 0); cx.closePath(); cx.fill();
      bulat(180, 35, 4.5, '#fff8dc');
    } else if (T.lampu === 'bohlam') {
      kotak(179, 0, 2, 20, '#333'); bulat(180, 24, 5, '#fff5cc');
    } else {
      kotakBulat(158, 8, 44, 8, 4, '#f8fafc');
    }
    if (T.lukisan) {
      kotak(26, lantai - 148, 42, 52, '#5c432c'); kotak(30, lantai - 144, 34, 44, '#f6f2e9');
      bulat(42, lantai - 128, 6, '#e07a5f'); bulat(52, lantai - 118, 8, '#3d5a80');
    }

    /* 6. Tata Letak 2.5D Seluruh Barang Toko Furniture Tersusun Rapi per Zona + Dekorasi Acara (Ulang Tahun / Pernikahan) */
    /* Garis perspektif 2.5D sudut lantai ruangan agar seluruh barang tampak tersusun berdimensi */
    cx.save();
    cx.strokeStyle = 'rgba(0,0,0,0.08)'; cx.lineWidth = 1.2;
    cx.beginPath();
    cx.moveTo(0, lantai + 18); cx.lineTo(24, lantai);
    cx.moveTo(W, lantai + 18); cx.lineTo(W - 24, lantai);
    cx.stroke();
    cx.restore();

    /* ZONA DINDING & KEAMANAN (AC, CCTV, Jam Dinding, Gitar, APAR) */
    if (T.ac || b.ac) {
      kotakBulat(200, lantai - 168, 76, 22, 5, '#f8fafc');
      kotak(206, lantai - 151, 64, 2.5, '#cbd5e1');
      bulat(266, lantai - 160, 2, s.acNyala ? '#22c55e' : '#ef4444');
    }
    if (b.cctv) {
      kotakBulat(8, lantai - 174, 18, 12, 4, '#f8fafc');
      bulat(17, lantai - 163, 4.5, '#1e293b');
      bulat(12, lantai - 169, 1.8, (Math.floor(t / 500) % 2 === 0) ? '#ef4444' : '#22c55e');
    }
    if (b.jamdinding) {
      bulat(146, lantai - 152, 11, '#ffffff');
      cx.strokeStyle = '#334155'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(146, lantai - 152, 11, 0, Math.PI * 2); cx.stroke();
      cx.beginPath(); cx.moveTo(146, lantai - 152); cx.lineTo(146, lantai - 158); cx.moveTo(146, lantai - 152); cx.lineTo(151, lantai - 152); cx.stroke();
    }
    if (b.gitar) {
      /* Gitar akustik tergantung rapi di dinding kiri */
      kotak(74, lantai - 140, 3, 22, '#451a03');
      bulat(75.5, lantai - 115, 7, '#d97706');
      bulat(75.5, lantai - 106, 9, '#b45309');
      bulat(75.5, lantai - 110, 2.5, '#1e293b');
    }
    if (b.apar) {
      /* Tabung APAR merah di dekat pintu */
      kotakBulat(276, lantai - 52, 9, 24, 3, '#dc2626');
      kotak(278, lantai - 56, 5, 4, '#1e293b');
    }

    /* ZONA DAPUR & PENYIMPANAN BELAKANG (Kulkas 1/2 Pintu, Dispenser Galon, Meja Dapur 2.5D, Kompor + LPG 3kg, Rice Cooker, Airfryer, Microwave, Mesin Kopi, Blender/Juicer, Panci Set) */
    if (b.kulkas_side) {
      kotak(230, lantai - 128, 56, 140, 'rgba(15,23,42,0.18)');
      kotakBulat(232, lantai - 130, 52, 140, 4, '#334155');
      kotak(258, lantai - 126, 2, 132, '#1e293b');
      kotakBulat(237, lantai - 86, 14, 24, 2, '#0f172a');
      kotak(240, lantai - 82, 8, 2, '#38bdf8');
      kotak(252, lantai - 72, 2.5, 22, '#94a3b8'); kotak(263, lantai - 72, 2.5, 22, '#94a3b8');
    } else if (b.kulkas2) {
      kotak(234, lantai - 124, 50, 136, 'rgba(15,23,42,0.16)');
      kotakBulat(236, lantai - 126, 46, 136, 4, '#cfd6dd');
      kotak(259, lantai - 122, 1.8, 128, '#94a3b8');
      kotak(254, lantai - 72, 2.5, 20, '#64748b'); kotak(263, lantai - 72, 2.5, 20, '#64748b');
    } else if (b.kulkas) {
      kotak(238, lantai - 86, 46, 98, 'rgba(15,23,42,0.14)');
      kotakBulat(240, lantai - 88, 42, 98, 4, '#e2e8f0');
      kotak(244, lantai - 54, 34, 1.5, '#cbd5e1'); kotak(274, lantai - 74, 2.5, 14, '#64748b');
    }
    if (b.dispenser) {
      kotakBulat(124, lantai - 54, 22, 62, 3, '#f1f5f9');
      kotak(127, lantai - 46, 16, 12, '#1e293b');
      kotak(131, lantai - 42, 3, 5, '#ef4444'); kotak(136, lantai - 42, 3, 5, '#3b82f6');
      /* Galon air 19L biru bening di atas dispenser */
      kotakBulat(126, lantai - 78, 18, 24, 5, 'rgba(56,189,248,.72)');
      kotak(131, lantai - 56, 8, 4, '#0284c7');
    }
    if (b.kompor || b.ricecooker || b.airfryer || b.microwave || b.mesinkopi || b.blender || b.slowjuicer || b.panciset || kunciTema === 'apt_studio') {
      /* Kabinet dapur 2.5D sudut miring di kanan */
      poli([280, lantai + 4, 354, lantai + 14, 354, lantai + 56, 280, lantai + 46], '#7c5838');
      poli([278, lantai, 356, lantai + 10, 350, lantai + 16, 274, lantai + 6], '#e2e8f0');
      if (b.kompor) {
        kotakBulat(284, lantai - 4, 30, 7, 2, '#475569');
        bulat(292, lantai - 4, 3.5, '#1e293b'); bulat(306, lantai - 4, 3.5, '#1e293b');
        /* Tabung Gas LPG 3kg Melon hijau di kolong meja kompor */
        bulat(296, lantai + 30, 8.5, '#22c55e');
        kotak(292, lantai + 19, 8, 4, '#15803d');
      }
      if (b.ricecooker) {
        kotakBulat(318, lantai - 10, 15, 13, 4, '#f8fafc');
        kotak(320, lantai - 12, 11, 3, '#cbd5e1');
      }
      if (b.airfryer) {
        kotakBulat(335, lantai - 11, 13, 15, 4, '#111827');
        kotak(339, lantai - 6, 5, 6, '#d97706');
      }
      if (b.panciset) {
        /* Rak gantung panci & wajan di dinding atas kompor */
        kotak(286, lantai - 44, 54, 2, '#64748b');
        bulat(296, lantai - 34, 7, '#b45309');
        bulat(314, lantai - 34, 8, '#334155');
        kotakBulat(327, lantai - 39, 11, 9, 2, '#d97706');
      }
      if (b.microwave || b.mesinkopi || b.blender || b.slowjuicer) {
        /* Rak ambalan dapur tingkat 2 untuk elektronik dapur */
        kotak(282, lantai - 66, 68, 4, '#7c5838');
        if (b.microwave) {
          kotakBulat(284, lantai - 82, 24, 15, 2, '#1e293b');
          kotak(287, lantai - 79, 14, 9, '#38bdf8');
        }
        if (b.mesinkopi) {
          kotakBulat(311, lantai - 83, 13, 16, 2, '#991b1b');
          kotak(314, lantai - 74, 7, 6, '#e2e8f0');
        }
        if (b.blender || b.slowjuicer) {
          kotakBulat(328, lantai - 84, 10, 17, 3, b.slowjuicer ? '#0f766e' : '#f59e0b');
          kotakBulat(329, lantai - 91, 8, 8, 2, 'rgba(224,242,254,0.8)');
        }
      }
    }

    /* ZONA HIBURAN TENGAH (Rak TV 2.5D, Smart TV 32"/55", Soundbar, Konsol PS1-PS5, Proyektor, Karpet) */
    if (b.tv || b.tv55 || b.tv65 || b.soundbar || b.ps1 || b.ps2 || b.ps3 || b.ps4 || b.ps5 || b.ps5disc || b.proyektor) {
      var tw = b.tv65 ? 96 : b.tv55 ? 84 : 62, th = b.tv65 ? 54 : b.tv55 ? 48 : 36, tx = 190 - tw / 2;
      /* Credenza Rak TV 2.5D */
      kotakBulat(146, lantai - 36, 88, 44, 4, '#7c5838');
      kotak(150, lantai - 31, 38, 16, '#5c4028'); kotak(192, lantai - 31, 38, 16, '#5c4028');
      if (b.tv || b.tv55 || b.tv65) {
        kotak(186, lantai - 42, 8, 6, '#1e293b');
        kotakBulat(tx, lantai - 42 - th, tw, th, 3, '#111827');
        var nyalaTv = !s.tidur && (m >= 1080 || m < 120);
        kotak(tx + 3, lantai - 39 - th, tw - 6, th - 6, nyalaTv ? ['#3b82f6', '#22c55e', '#f59e0b'][Math.floor(t / 1200) % 3] : '#1f2937');
      }
      if (b.soundbar) {
        kotakBulat(158, lantai - 41, 64, 5, 2, '#0f172a');
        kotakBulat(133, lantai - 24, 12, 28, 2, '#111827'); /* Subwoofer */
      }
      if (b.ps5 || b.ps5disc) {
        /* PS5 berdiri elegan di sisi rak TV */
        kotakBulat(222, lantai - 56, 9, 20, 2, '#f8fafc');
        kotak(224, lantai - 55, 5, 18, '#0f172a');
      } else if (b.ps4 || b.ps3 || b.ps2 || b.ps1) {
        kotakBulat(154, lantai - 28, 28, 7, 2, b.ps4 ? '#0f172a' : b.ps3 ? '#1e293b' : b.ps2 ? '#172554' : '#94a3b8');
      }
      if (b.proyektor) {
        kotakBulat(178, lantai - 27, 22, 8, 2, '#f8fafc');
        bulat(189, lantai - 23, 3, '#38bdf8');
      }
    }
    /* Matras/Karpet lantai 2.5D selalu ada secara permanen di depan TV */
    var kpL = 116 + _geserPrb * 0.55, kpR = 256 + _geserPrb * 0.25;
    poli([kpL, lantai + 34, kpR, lantai + 34, kpR + 16, lantai + 74, kpL - 16, lantai + 74], b.karpet ? 'rgba(184,92,74,.80)' : 'rgba(148,163,184,.58)');
    cx.strokeStyle = 'rgba(254,243,199,0.55)'; cx.lineWidth = 1.4;
    cx.beginPath(); cx.moveTo(122, lantai + 38); cx.lineTo(250, lantai + 38); cx.lineTo(264, lantai + 70); cx.lineTo(108, lantai + 70); cx.closePath(); cx.stroke();

    /* ZONA KERJA & CREATOR STUDIO 2.5D (Meja Kerja, Kursi Gaming, Monitor 27", Ring Light, Printer, UPS, Brankas) */
    if (b.mejakerja || b.kursigaming || b.monitor27 || b.ringlight || b.printer || b.ups || b.brankas) {
      var mxK = 74, myK = lantai - 18;
      if (b.mejakerja || b.monitor27 || b.printer) {
        kotakBulat(mxK, myK, 52, 7, 2, '#8b5a2b');
        kotak(mxK + 4, myK + 7, 5, 24, '#5c3a1d'); kotak(mxK + 43, myK + 7, 5, 24, '#5c3a1d');
      }
      if (b.monitor27) {
        kotakBulat(mxK + 10, myK - 22, 32, 19, 2, '#0f172a');
        kotak(mxK + 12, myK - 20, 28, 15, '#2563eb');
        kotak(mxK + 24, myK - 3, 4, 4, '#334155');
      }
      if (b.printer) {
        kotakBulat(mxK - 2, myK - 11, 15, 11, 2, '#e2e8f0');
        kotak(mxK + 1, myK - 14, 9, 4, '#ffffff');
      }
      if (b.kursigaming) {
        kotakBulat(mxK + 14, myK - 14, 22, 32, 6, '#dc2626');
        kotakBulat(mxK + 17, myK - 11, 16, 24, 4, '#111827');
      }
      if (b.ringlight) {
        kotak(mxK + 54, myK - 34, 2, 54, '#1e293b');
        cx.strokeStyle = '#fef08a'; cx.lineWidth = 3;
        cx.beginPath(); cx.arc(mxK + 55, myK - 42, 9, 0, Math.PI * 2); cx.stroke();
      }
      if (b.ups) {
        kotakBulat(mxK + 10, myK + 12, 11, 16, 2, '#111827');
        bulat(mxK + 15, myK + 16, 1.5, '#22c55e');
      }
      if (b.brankas) {
        kotakBulat(mxK + 25, myK + 10, 18, 18, 2, '#334155');
        bulat(mxK + 34, myK + 19, 3.5, '#eab308');
      }
    }

    /* 7. Kasur Proporsional Realistis 2.5D */
    var jenisKasur = b.springbed ? (T.kasur === 'king' ? 'king' : 'springbed') : T.kasur;
    var yDasarKasur = lantai + 52;
    var xKasur = 6 - _geserPrb, wKasur = jenisKasur === 'king' ? 196 : 190; /* P428: panjang kasur ±200 cm (lebih panjang dari tinggi badan pemain) */
    var yBantal = yDasarKasur - 38;
    if (jenisKasur === 'busa') {
      kotakBulat(xKasur, yDasarKasur - 16, 180, 18, 5, '#e2e8f0');
      kotakBulat(xKasur + 4, yDasarKasur - 23, 34, 10, 4, '#ffffff');
      kotakBulat(xKasur + 40, yDasarKasur - 17, 136, 14, 4, T.sprei);
      yBantal = yDasarKasur - 20;
    } else if (jenisKasur === 'kayu') {
      kotakBulat(xKasur, yDasarKasur - 70, 10, 70, 3, '#6b4a2e');
      kotak(xKasur + 6, yDasarKasur - 22, wKasur - 6, 14, '#7c5838');
      kotak(xKasur + wKasur - 8, yDasarKasur - 22, 7, 22, '#6b4a2e');
      kotakBulat(xKasur + 8, yDasarKasur - 36, wKasur - 10, 16, 5, '#f8fafc');
      kotakBulat(xKasur + 12, yDasarKasur - 43, 32, 11, 5, '#ffffff');
      kotakBulat(xKasur + 46, yDasarKasur - 37, wKasur - 50, 16, 5, T.sprei);
      yBantal = yDasarKasur - 40;
    } else {
      kotakBulat(xKasur, yDasarKasur - 80, 13, 80, 4, jenisKasur === 'king' ? '#4a3525' : '#6b4c35');
      kotakBulat(xKasur + 8, yDasarKasur - 26, wKasur - 8, 24, 4, '#523a28');
      kotakBulat(xKasur + 8, yDasarKasur - 44, wKasur - 8, 20, 6, '#f8fafc');
      kotakBulat(xKasur + 13, yDasarKasur - 52, 34, 12, 5, '#ffffff');
      kotakBulat(xKasur + 48, yDasarKasur - 45, wKasur - 52, 20, 5, T.sprei);
      yBantal = yDasarKasur - 48;
    }

    /* ZONA DEPAN & UTILITAS 2.5D (Kipas, Air Purifier, Sofa, Meja Makan, Mesin Cuci, Setrika, Jemuran, Robot Vacuum, EcoFlow, Treadmill, Dumbbell, Sepeda, Tanaman, Kucing) */
    if (b.kipas || kunciTema === 'kos_hemat' || kunciTema === 'kontrakan_petak') {
      var fx = 148, fy = lantai + 34;
      kotakBulat(fx - 9, fy - 3, 18, 4, 2, '#475569');
      kotak(fx - 1.5, fy - 62, 3, 60, '#64748b');
      bulat(fx, fy - 68, 14, 'rgba(226,232,240,.85)');
      cx.save(); cx.translate(fx, fy - 68); if (!s.padam) cx.rotate(t / 65);
      kotak(-2, -11, 4, 22, '#64748b'); kotak(-11, -2, 22, 4, '#64748b');
      cx.restore();
    }
    if (b.airpurifier) {
      kotakBulat(156, lantai + 8, 15, 28, 4, '#f8fafc');
      kotak(158, lantai + 12, 11, 2, '#38bdf8');
    }
    if (b.gensetmini) {
      kotakBulat(174, lantai + 14, 20, 16, 3, '#1e293b');
      kotak(177, lantai + 17, 10, 6, '#38bdf8');
    }
    /* Sofa 2.5D selalu ada secara permanen di ruangan */
    /* P428: sofa 2 dudukan ±140 cm, tinggi dudukan ±45 cm & sandaran ±85 cm — proporsional dengan tubuh pemain */
    var sfX = 222 + _geserPrb, sfW = 138, sfB = lantai + 60;
    kotakBulat(sfX + 8, sfB - 80, sfW - 16, 42, 8, '#5c7f9e');            /* sandaran */
    kotak(sfX + sfW / 2 - 1, sfB - 76, 2, 34, 'rgba(0,0,0,.12)');
    kotakBulat(sfX + 14, sfB - 46, sfW / 2 - 15, 14, 5, '#6b8fae');       /* bantalan dudukan kiri */
    kotakBulat(sfX + sfW / 2 + 1, sfB - 46, sfW / 2 - 15, 14, 5, '#6b8fae'); /* bantalan dudukan kanan */
    kotakBulat(sfX + 4, sfB - 34, sfW - 8, 28, 6, '#4b6b88');             /* badan sofa */
    kotakBulat(sfX, sfB - 58, 16, 52, 6, '#41607c'); kotakBulat(sfX + sfW - 16, sfB - 58, 16, 52, 6, '#41607c'); /* lengan sofa */
    kotak(sfX + 10, sfB - 6, 5, 6, '#3b2f2a'); kotak(sfX + sfW - 15, sfB - 6, 5, 6, '#3b2f2a');
    kotakBulat(sfX + 20, sfB - 66, 22, 20, 5, '#f59e0b');                  /* bantal kursi */
    kotakBulat(sfX + sfW - 42, sfB - 66, 22, 20, 5, '#f59e0b');
    if (b.mejamakan_6) {
      /* Meja makan marmer 6 kursi 2.5D */
      poli([242, lantai + 60, 336, lantai + 60, 348, lantai + 86, 234, lantai + 86], '#f1f5f9');
      cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 1.4; cx.strokeRect(246, lantai + 64, 88, 18);
      kotak(242, lantai + 86, 6, 24, '#475569'); kotak(334, lantai + 86, 6, 24, '#475569');
    } else if (b.mejamakan) {
      /* Meja makan 4 kursi 2.5D di kanan bawah */
      poli([252, lantai + 64, 326, lantai + 64, 336, lantai + 84, 244, lantai + 84], '#8b5a2b');
      kotak(250, lantai + 84, 5, 22, '#5c3a1d'); kotak(326, lantai + 84, 5, 22, '#5c3a1d');
    }
    if (b.mesincuci) {
      /* Mesin cuci front-loading 2.5D */
      kotakBulat(318, lantai + 46, 34, 42, 4, '#f1f5f9');
      bulat(335, lantai + 69, 11, '#334155');
      bulat(335, lantai + 69, 8, '#7dd3fc');
    }
    if (b.dryer_baju) {
      kotakBulat(318, lantai + 4, 34, 38, 4, '#e2e8f0');
      bulat(335, lantai + 23, 10, '#1e293b');
      bulat(335, lantai + 23, 6, '#38bdf8');
    }
    if (b.setrika) {
      kotakBulat(292, lantai + 58, 22, 5, 2, '#cbd5e1');
      kotak(296, lantai + 63, 2, 18, '#64748b'); kotak(308, lantai + 63, 2, 18, '#64748b');
      kotakBulat(302, lantai + 53, 8, 5, 2, '#ef4444');
    }
    if (b.jemuran) {
      cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 1.6;
      cx.beginPath(); cx.moveTo(324, lantai + 92); cx.lineTo(352, lantai + 92); cx.lineTo(348, lantai + 116); cx.moveTo(328, lantai + 116); cx.lineTo(324, lantai + 92); cx.stroke();
      kotak(329, lantai + 94, 8, 12, '#38bdf8'); kotak(340, lantai + 94, 8, 12, '#f472b6');
    }
    if (b.treadmill) {
      /* Treadmill lipat elektrik 2.5D di kiri depan */
      poli([10, lantai + 78, 66, lantai + 72, 74, lantai + 86, 16, lantai + 94], '#1e293b');
      cx.strokeStyle = '#334155'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(64, lantai + 74); cx.lineTo(58, lantai + 38); cx.lineTo(72, lantai + 34); cx.stroke();
    }
    if (b.dumbbell) {
      kotakBulat(78, lantai + 74, 20, 6, 2, '#0f172a');
      bulat(79, lantai + 77, 5, '#334155'); bulat(97, lantai + 77, 5, '#334155');
    }
    if (b.sepeda) {
      /* Sepeda Polygon parkir rapi di sudut kiri */
      cx.strokeStyle = '#64748b'; cx.lineWidth = 1.8;
      cx.beginPath(); cx.arc(22, lantai + 58, 9, 0, Math.PI * 2); cx.arc(48, lantai + 58, 9, 0, Math.PI * 2); cx.stroke();
      cx.strokeStyle = '#ef4444'; cx.lineWidth = 2;
      cx.beginPath(); cx.moveTo(22, lantai + 58); cx.lineTo(34, lantai + 45); cx.lineTo(48, lantai + 58); cx.stroke();
    }
    if (b.tanaman) {
      kotakBulat(16, lantai + 102, 18, 16, 3, '#b45309');
      bulat(20, lantai + 94, 9, '#15803d'); bulat(29, lantai + 92, 10, '#16a34a'); bulat(24, lantai + 85, 8, '#22c55e');
    }
    if (b.robotvac) {
      var rxVac = 135 + Math.sin(t / 1800) * 32;
      bulat(rxVac, lantai + 88, 9, '#1e293b');
      bulat(rxVac, lantai + 88, 2.5, '#38bdf8');
    }
    if (b.aquarium_arwana) {
      /* Akuarium besar berkilau biru dengan ikan hias berenang di kiri belakang */
      kotakBulat(14, lantai - 34, 54, 42, 3, '#5c3a1d');
      kotakBulat(16, lantai - 72, 50, 38, 3, '#0284c7');
      kotak(18, lantai - 69, 46, 32, 'rgba(56,189,248,0.85)');
      var f1x = 41 + Math.sin(t / 700) * 14, f2x = 41 + Math.cos(t / 900) * 12;
      kotakBulat(f1x - 4, lantai - 56, 8, 4, 2, '#f97316');
      kotakBulat(f2x - 3, lantai - 46, 6, 3, 2, '#ef4444');
    }
    if (b.wardrobe_kaca) {
      /* Walk-in wardrobe lemari kaca LED di sisi kiri */
      kotakBulat(6, lantai - 118, 40, 120, 3, '#475569');
      kotak(10, lantai - 112, 14, 108, 'rgba(253,230,138,0.28)');
      kotak(28, lantai - 112, 14, 108, 'rgba(253,230,138,0.28)');
      kotak(12, lantai - 108, 10, 2, '#fef08a'); kotak(30, lantai - 108, 10, 2, '#fef08a');
    }
    if (b.homegym_bench) {
      kotak(8, lantai + 4, 3, 62, '#1e293b'); kotak(42, lantai + 4, 3, 62, '#1e293b');
      kotak(4, lantai + 14, 46, 3, '#64748b');
      bulat(4, lantai + 15.5, 6, '#0f172a'); bulat(50, lantai + 15.5, 6, '#0f172a');
      kotakBulat(12, lantai + 54, 28, 8, 2, '#dc2626');
    }
    if (b.panel_surya) {
      /* Unit inverter panel surya LED hijau di dinding */
      kotakBulat(284, lantai - 94, 18, 26, 3, '#f8fafc');
      kotak(288, lantai - 88, 10, 8, '#0f172a');
      bulat(293, lantai - 74, 2.2, '#22c55e');
    }
    if (b.kucing) {
      /* Kucing peliharaan lucu duduk & mengibas ekor di atas karpet */
      var kxC = 172, kyC = lantai + 64;
      kotakBulat(kxC - 8, kyC - 6, 16, 11, 5, '#f59e0b');
      bulat(kxC + 7, kyC - 8, 6.5, '#fbbf24');
      poli([kxC + 3, kyC - 13, kxC + 6, kyC - 18, kxC + 9, kyC - 13], '#f59e0b');
      poli([kxC + 8, kyC - 13, kxC + 11, kyC - 18, kxC + 13, kyC - 13], '#f59e0b');
      cx.strokeStyle = '#d97706'; cx.lineWidth = 2.4; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(kxC - 8, kyC - 2); cx.quadraticCurveTo(kxC - 16, kyC - 10 + Math.sin(t / 280) * 4, kxC - 13, kyC - 15); cx.stroke();
    }

    /* DEKORASI RUANGAN SAAT ACARA ULANG TAHUN ATAU PEKAN PENGANTIN BARU (Variatif sesuai Budget/Paket!) */
    if (s.dekorasiAcara) {
      var dk = s.dekorasiAcara, tierDk = dk.tier || 1;
      cx.save();
      if (dk.jenis === 'ultah') {
        /* Banner buntings & balon warna-warni sesuai tier paket dekorasi */
        var colBalon = tierDk >= 3 ? ['#facc15', '#eab308', '#fef08a', '#f59e0b'] : tierDk === 2 ? ['#f472b6', '#c084fc', '#38bdf8', '#fbcfe8'] : ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'];
        if (tierDk >= 2) {
          /* Backdrop Arch Estetik / Royal Gold di dinding tengah */
          kotakBulat(134, lantai - 142, 112, 102, 52, tierDk >= 3 ? 'rgba(234,179,8,0.28)' : 'rgba(244,114,182,0.24)');
          cx.strokeStyle = tierDk >= 3 ? '#facc15' : '#f472b6'; cx.lineWidth = 3;
          cx.beginPath(); cx.arc(190, lantai - 92, 52, Math.PI, 0); cx.stroke();
        }
        for (var biD = 0; biD < (tierDk >= 3 ? 12 : tierDk === 2 ? 9 : 6); biD++) {
          var bxD = 24 + biD * (310 / (tierDk >= 3 ? 11 : tierDk === 2 ? 8 : 5));
          var byD = lantai - 148 + Math.sin(t / 420 + biD) * 4;
          bulat(bxD, byD, 8.5, colBalon[biD % colBalon.length]);
          cx.strokeStyle = 'rgba(255,255,255,0.6)'; cx.lineWidth = 1;
          cx.beginPath(); cx.moveTo(bxD, byD + 8); cx.lineTo(bxD, byD + 22); cx.stroke();
        }
        /* P452: tulisan acara pindah ke kapsul HUD */
      } else if (dk.jenis === 'nikah') {
        /* Dekorasi Kamar Pengantin Baru: kelopak mawar di atas kasur, handuk angsa & rangkaian bunga dinding */
        for (var mr = 0; mr < 14; mr++) {
          bulat(xKasur + 24 + (mr * 17) % (wKasur - 34), yBantal + 6 + (mr % 3) * 4, 2.5, '#e11d48');
        }
        /* P452: tulisan acara pindah ke kapsul HUD */
      }
      cx.restore();
    }

    /* 7B. Kamar Tidur Tambahan Rumah KPR (sesuai tipe rumah: Subsidi 2 KT, Komersial 3 KT, Mewah 4 KT) */
    var kamarTidurSlots = [];
    var extraRooms = s.rumah === 'mewah'
      ? [{ nama: 'Kamar 2', dinding: '#f1f5f9', sprei: '#60a5fa' }, { nama: 'Kamar 3', dinding: '#ecfdf5', sprei: '#34d399' }, { nama: 'Kamar Ipar', dinding: '#fdf2f8', sprei: '#f472b6' }]
      : s.rumah === 'komersial'
        ? [{ nama: 'Kamar 2', dinding: '#f1f5f9', sprei: '#60a5fa' }, { nama: 'Kamar Ipar', dinding: '#fdf2f8', sprei: '#f472b6' }]
        : s.rumah === 'subsidi'
          ? [{ nama: 'Kamar 2', dinding: '#f1f5f9', sprei: '#60a5fa' }]
          : (s.hunianId === 'kontrakan_2kt' || s.hunianId === 'kontrakan_keluarga')
            ? [{ nama: 'Kamar 2', dinding: '#f1f5f9', sprei: '#60a5fa' }]
            : [];
    if (extraRooms.length) {
      /* Lantai 2 Vertikal untuk Kamar Tidur Tambahan Rumah KPR (membentang rapi di lantai atas) */
      cx.save();
      var topY0 = 8, fl2H = 86, fl2Bot = topY0 + fl2H;
      var totalW2 = rW - 16, gapW = 5;
      var perW2 = Math.floor((totalW2 - gapW * (extraRooms.length - 1)) / extraRooms.length);
      /* Balok lantai pemisah Lantai 2 & Lantai 1 */
      kotak(rX0 + 4, fl2Bot, rW - 8, 6, '#5c432c');
      kotak(rX0 + 4, fl2Bot + 6, rW - 8, 3, 'rgba(15,23,42,0.18)');
      extraRooms.forEach(function (rm, idxR) {
        var rxK = rX0 + 8 + idxR * (perW2 + gapW);
        kotakBulat(rxK, topY0, perW2, fl2H, 6, rm.dinding);
        cx.strokeStyle = 'rgba(30,41,59,0.28)'; cx.lineWidth = 1.5;
        cx.strokeRect(rxK, topY0, perW2, fl2H);
        /* Lantai kamar atas */
        kotak(rxK + 1, fl2Bot - 14, perW2 - 2, 14, T.lantai);
        /* Jendela kecil di kamar atas */
        if (perW2 >= 95) {
          kotak(rxK + perW2 - 34, topY0 + 22, 24, 24, '#bae6fd');
          cx.strokeStyle = '#64748b'; cx.lineWidth = 1.2;
          cx.strokeRect(rxK + perW2 - 34, topY0 + 22, 24, 24);
        }
        /* Label nama kamar */
        kotakBulat(rxK + 4, topY0 + 4, Math.min(perW2 - 8, 92), 14, 4, 'rgba(15,23,42,0.68)');
        cx.font = '800 8px "Baloo 2", sans-serif'; cx.fillStyle = '#ffffff'; cx.textAlign = 'left'; cx.textBaseline = 'middle';
        cx.fillText('🛏️ ' + rm.nama, rxK + 8, topY0 + 11);
        /* Kasur di kamar atas */
        var bxK = rxK + 6, bwK = Math.min(perW2 - 14, 96), byK = fl2Bot - 24;
        kotakBulat(bxK, byK - 12, 6, 20, 2, '#6b4c35');
        kotakBulat(bxK + 4, byK, bwK - 4, 12, 3, '#f8fafc');
        kotakBulat(bxK + 7, byK - 4, 18, 6, 3, '#ffffff');
        kotakBulat(bxK + 27, byK - 1, bwK - 29, 12, 3, rm.sprei);
        kamarTidurSlots.push({ nama: rm.nama, xKasur: bxK, yBantal: byK - 3, wKasur: bwK });
      });
      /* Label Lantai 1 (Kamar Utama) */
      kotakBulat(10, fl2Bot + 12, 114, 17, 6, 'rgba(15,23,42,0.62)');
      cx.font = '800 8.5px "Baloo 2", sans-serif'; cx.fillStyle = '#fef3c7'; cx.textAlign = 'left'; cx.textBaseline = 'middle';
      cx.fillText('🛏️ Lt.1 · Kamar Utama', 16, fl2Bot + 20.5);
      cx.restore();
    }

    /* Dekorasi Khusus Kelas Penginapan / Hotel BO agar setiap kelas hotel berbeda total */
    if (isHotelHb) {
      var hTierAdegan = T.hotelTier || 3;
      cx.save();
      if (hTierAdegan === 1) {
        /* Melati: kipas dinding plastik biru, kalender dinding retro & termos air di meja kecil */
        bulat(240, lantai - 128, 12, '#cbd5e1'); bulat(240, lantai - 128, 9, '#64748b');
        kotak(42, lantai - 115, 22, 26, '#f8fafc'); kotak(42, lantai - 115, 22, 7, '#dc2626');
        kotakBulat(126, lantai - 28, 22, 28, 2, '#92400e');
        kotakBulat(131, lantai - 46, 10, 18, 2, '#e11d48');
      } else if (hTierAdegan === 2) {
        /* Wisma/Losmen AC: cermin rias bingkai jati, panel foto alam & handuk terlipat */
        kotakBulat(26, lantai - 142, 34, 48, 3, '#78350f');
        kotak(30, lantai - 138, 26, 40, '#e0f2fe');
        kotakBulat(xKasur + 28, lantai - 94, 46, 28, 2, '#065f46');
      } else if (hTierAdegan === 3) {
        /* Hotel Bintang 3: headboard empuk gelap, 2 sconce dinding hangat & table runner navy */
        kotakBulat(xKasur + 2, lantai - 86, 130, 32, 4, '#334155');
        bulat(xKasur + 12, lantai - 102, 5, 'rgba(253,230,138,0.85)');
        bulat(xKasur + 122, lantai - 102, 5, 'rgba(253,230,138,0.85)');
        kotak(xKasur + 96, lantai + 2, 36, 12, '#1e3a8a');
      } else if (hTierAdegan === 4) {
        /* Hotel Bintang 4: fluted wood accent, LED strip ambient amber & mini lounge */
        for (var fx = xKasur - 6; fx < xKasur + 136; fx += 7) kotak(fx, lantai - 130, 3.5, 96, 'rgba(120,76,42,0.34)');
        kotakBulat(xKasur + 2, lantai - 94, 134, 4, 2, 'rgba(251,191,36,0.75)');
        kotak(xKasur + 94, lantai + 2, 42, 14, '#065f46');
        bulat(52, lantai - 118, 16, '#b45309'); bulat(52, lantai - 118, 13, '#fef3c7');
      } else {
        /* Hotel Bintang 5 Suite: lampu ungu-emas glamor, chandelier, bed runner burgundy & buket mawar champagne */
        var gLux = cx.createRadialGradient(xKasur + 68, lantai - 70, 8, xKasur + 68, lantai - 10, 150);
        gLux.addColorStop(0, 'rgba(216,180,254,0.22)'); gLux.addColorStop(1, 'rgba(216,180,254,0)');
        cx.fillStyle = gLux; cx.fillRect(rX0, rY0, rW, lantai + 90 - rY0);
        kotakBulat(xKasur - 2, lantai - 98, 138, 44, 6, '#4c1d95');
        cx.strokeStyle = '#d4af37'; cx.lineWidth = 1.6; cx.strokeRect(xKasur + 2, lantai - 94, 130, 36);
        kotak(xKasur + 94, lantai + 2, 44, 15, '#881337');
        kotakBulat(206, lantai - 28, 22, 28, 3, '#1e293b');
        bulat(213, lantai - 34, 4.5, '#e11d48'); bulat(219, lantai - 36, 4.5, '#fb7185');
        kotak(222, lantai - 38, 3, 9, '#fef08a');
      }
      var lblHtl = '🏨 ' + (s.hbAnim.hotelNama || T.hotelNama || 'Hotel') + (s.hbAnim.boKotaNama ? ' · ' + s.hbAnim.boKotaNama : '');
      cx.font = '800 8px "Baloo 2", sans-serif';
      var wPlH = Math.min(240, Math.max(110, cx.measureText(lblHtl).width + 18));
      kotakBulat(xKasur + 68 - wPlH / 2, 48, wPlH, 16, 6, hTierAdegan >= 5 ? 'rgba(76,29,149,0.88)' : 'rgba(15,23,42,0.72)');
      cx.fillStyle = hTierAdegan >= 5 ? '#fde047' : '#f8fafc'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(lblHtl, xKasur + 68, 56);
      cx.restore();
    }

    /* Dekorasi Studio Syuting langsung di dalam kamar HB saat suami ikut menyaksikan istri syuting */
    if (s.hbAnim && s.hbAnim.studioSaksi) {
      var stAn = s.hbAnim;
      cx.save();
      /* Sorot lampu studio hangat & neon ke arah ranjang */
      var gSpotL = cx.createRadialGradient(xKasur + 45, lantai - 60, 6, xKasur + 50, lantai + 20, 145);
      gSpotL.addColorStop(0, 'rgba(244,114,182,0.18)'); gSpotL.addColorStop(1, 'rgba(244,114,182,0)');
      cx.fillStyle = gSpotL; cx.fillRect(rX0, rY0, rW, lantai + 95 - rY0);
      var gSpotR = cx.createRadialGradient(224, lantai - 45, 5, 200, lantai + 15, 130);
      gSpotR.addColorStop(0, 'rgba(56,189,248,0.15)'); gSpotR.addColorStop(1, 'rgba(56,189,248,0)');
      cx.fillStyle = gSpotR; cx.fillRect(rX0, rY0, rW, lantai + 95 - rY0);
      /* Stand Ring Light Studio di sebelah kepala ranjang */
      var rlX = Math.max(12, xKasur + 2);
      kotak(rlX, lantai - 38, 2.8, 86, '#334155');
      cx.strokeStyle = 'rgba(255,255,255,0.95)'; cx.lineWidth = 3.2;
      cx.beginPath(); cx.arc(rlX + 1.4, lantai - 49, 10.5, 0, Math.PI * 2); cx.stroke();
      cx.strokeStyle = 'rgba(244,114,182,0.5)'; cx.lineWidth = 2;
      cx.beginPath(); cx.arc(rlX + 1.4, lantai - 49, 13.5, 0, Math.PI * 2); cx.stroke();
      /* Boom Mic di atas ranjang (tanpa papan teks dinding agar karakter bersih) */
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 2.2;
      cx.beginPath(); cx.moveTo(286, lantai - 122); cx.lineTo(xKasur + 112, yBantal - 48); cx.stroke();
      kotakBulat(xKasur + 96, yBantal - 52, 18, 7, 3.5, '#334155');
      cx.restore();
    }

    /* 8. Gambar penghuni rumah berdiri tegak proporsional di depan perabot */
    gambarPenghuniRumah(s, t, xKasur, yBantal, yBerdiri, lantai, b, kamarTidurSlots);
    pencahayaanRuangan(m, s.tidur, t);
    if (s.kunjunganIstriLn && !s.hbAnim) {
      var kjLn = s.kunjunganIstriLn;
      var lblLn = (kjLn.bendera || '✈️') + ' Kamar ' + (kjLn.pasNama || 'Istri') + ' · ' + (kjLn.kota || '') + ', ' + (kjLn.negaraNama || '');
      cx.save();
      cx.font = '800 10.5px "Baloo 2", sans-serif';
      var twLn = Math.min(W - 24, Math.max(180, cx.measureText(lblLn).width + 24));
      kotakBulat((W - twLn) / 2, 12, twLn, 22, 11, 'rgba(15,23,42,0.74)');
      cx.fillStyle = '#fde68a'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(lblLn, W / 2, 23);
      cx.restore();
    }
  }
  function gambarRumah(s, t) { gambarInteriorHunian(s, t); }
  function gambarKos(s, t) { gambarInteriorHunian(s, t); }

  /* ---------- motor sendiri (bentuk vektor asli per jenis), ngojek, mobil, pindahan ---------- */
  var SPORT = { gsxr150: '#1e64b8', cbr150: '#d9443a', r15: '#1d4ed8', r15m: '#1e3a8a', mt25: '#3b3f46', cb150r: '#c62828', cbr250: '#d9443a', cbr250sp: '#b91c1c', ninja250: '#3da337', r25: '#1d4ed8', zx25r: '#3da337', zx25rr: '#2e8b2a', zx4rr: '#3da337', zx6r: '#3da337', zx10r: '#2e8b2a', cbr1000: '#c62828', h2: '#23272e', r6: '#1d4ed8', r1m: '#1e293b', s1000rr: '#1565c0', panigalev4: '#cc1d1d', harleysport: '#26292e' };
  var RETRO = { scoopy: 1, vespa: 1, vespasprint: 1, vespagts: 1, vespa946: 1, fazzio: 1, filano: 1, stylo160: 1 }, MAXI = { nmax: 1, nmaxturbo: 1, pcx160: 1, pcxroadsync: 1, adv160: 1, xmax250: 1, forza250: 1, aerox: 1, aeroxalpha: 1, lexi155: 1, alvacervo: 1 }, AYAGO = { satriafu: 1, mxking: 1 }, TRAIL = { klx150: 1, crf150l: 1, wr155r: 1 };
  /* motor menghadap kanan; dasar = permukaan jalan (100% vektor sesuai merk & model asli + lumpur presisi ter-clip ke kontur panel) */
  function gambarMotorKu(x, y, id, o, t) {
    o = o || {};
    var bid = String(id || 'beat').replace(/-bekas$/, '');
    var putar = o.jalan ? t / 55 : 0;
    if (g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.gambarCanvas) {
      cx.save(); cx.translate(x, y); if (o.kiri) cx.scale(-1, 1);
      var gayaM = g.KK_MOTOR_DESAIN.gambarCanvas(cx, bid, putar, o.warnaCat || null, { jalan: !!o.jalan, kotor: o.kotor || 0, jenisKotor: o.jenisKotor || '', lunturHujan: o.lunturHujan != null ? o.lunturHujan : (_cahayaAdegan.lunturMotor || 0), gp: _cahayaAdegan.gp, senja: _cahayaAdegan.senja, mendung: _cahayaAdegan.mendung, basah: _cahayaAdegan.basah });
      if (o.muatan === 'paket') { kotak(-30, -44, 20, 16, '#c8a06a'); kotak(-30, -38, 20, 2, '#a5844f'); }
      if (o.muatan === 'makanan') { kotakBulat(-34, -50, 24, 24, 3, '#1f9a3f'); kotak(-32, -42, 20, 3, '#f3f1ea'); }
      if (o.bawaDus) {
        kotakBulat(-36, -42, 24, 18, 2, '#c89b60'); kotak(-36, -35, 24, 2.5, '#f0d8a8');
        kotakBulat(-33, -58, 20, 16, 2, '#b8884e'); kotak(-33, -51, 20, 2, '#ebd19c');
        kotakBulat(-31, -67, 16, 9, 4, '#2b6cb0');
        cx.strokeStyle = '#1f2937'; cx.lineWidth = 1.6;
        cx.beginPath(); cx.moveTo(-25, -24); cx.lineTo(-24, -67); cx.moveTo(-16, -24); cx.lineTo(-19, -58); cx.stroke();
      }
      if (o.bonceng || o.naik) { setStang(bid); }
      if (o.bonceng) orangMotor(xDudukMotor(bid) - 12, o.bajuBonceng || '#5f7f9a', o.helmBonceng || '#f6f6f2', false, false, false, o.tampilanBonceng || null, o.genderBonceng || null, 'bonceng');
      if (o.naik) orangMotor(xDudukMotor(bid), o.baju || '#1f9a3f', o.helm || '#1f9a3f', true, o.hp, gayaM === 'sport' && !o.hp, o.tampilan, o.gender, gayaM);
      if (_armPnp) { _armPnp(); _armPnp = null; }
      _poseId = null;
      cx.restore();
      return;
    }
    var sport = !!SPORT[bid], retro = !!RETRO[bid], maxi = !!MAXI[bid], ayago = !!AYAGO[bid], trail = !!TRAIL[bid], klasik = bid === 'rxking' || bid === 'w175', cruiser = bid === 'harleysport', vario = bid === 'vario160' || bid === 'vario';
    var w = SPORT[bid] || WARNA_MOTOR[bid] || '#d9443a';
    cx.save(); cx.translate(x, y); if (o.kiri) cx.scale(-1, 1);
    cx.fillStyle = 'rgba(0,0,0,.26)'; cx.beginPath(); cx.ellipse(0, 1, 31, 4.2, 0, 0, Math.PI * 2); cx.fill();
    var rBan = trail ? 10 : vario ? 9.6 : 9;
    [-20, 20].forEach(function (rx) {
      bulat(rx, -rBan, rBan, '#191b1e');
      bulat(rx, -rBan, rBan - 3.6, (cruiser || bid === 'vario160') ? '#c9a654' : '#9aa3a6');
      /* Cakram rem berventilasi & kaliper */
      if (rx > 0 || sport || maxi) {
        cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(rx, -rBan, rBan - 5.0, 0, Math.PI * 2); cx.stroke();
        kotak(rx - 2, -rBan - 5.5, 3.2, 2.6, '#d97706');
      }
      cx.strokeStyle = '#3d434a'; cx.lineWidth = 1.25; cx.beginPath();
      for (var j = 0; j < 5; j++) { var a = putar + j * Math.PI * 2 / 5; cx.moveTo(rx, -rBan); cx.lineTo(rx + Math.cos(a) * (rBan - 4), -rBan + Math.sin(a) * (rBan - 4)); }
      cx.stroke();
      bulat(rx, -rBan, 2.2, '#cfd6dc');
    });
    /* Shockbreaker belakang & knalpot berpelindung panas */
    cx.strokeStyle = '#d4a843'; cx.lineWidth = 2.0; cx.beginPath(); cx.moveTo(-18, -11); cx.lineTo(-14, -22); cx.stroke();
    cx.strokeStyle = '#22262b'; cx.lineWidth = 4.2; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(-25, -11); cx.lineTo(-8, -7); cx.stroke();
    cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(-23, -10.5); cx.lineTo(-12, -8); cx.stroke();
    if (vario) {
      /* Honda Vario 160 / 125: desain tajam sporty-agresif, tameng V-shape + DRL LED ganda, dek rata, buntut runcing & knalpot sporty */
      /* knalpot sporty + pelindung perak */
      cx.strokeStyle = '#22262b'; cx.lineWidth = 4.2; cx.beginPath(); cx.moveTo(-24, -12); cx.lineTo(-9, -7); cx.stroke();
      cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(-22, -11.5); cx.lineTo(-12, -8.5); cx.stroke();
      /* rangka bawah & dek rata hitam doff */
      kotakBulat(-16, -13, 30, 5, 2, '#1c2026');
      /* bodi samping belakang meruncing agresif khas Vario 160 */
      cx.fillStyle = w;
      cx.beginPath();
      cx.moveTo(-27, -23); cx.lineTo(-4, -21); cx.lineTo(2, -12); cx.lineTo(12, -12);
      cx.lineTo(15, -28); cx.lineTo(25, -26); cx.lineTo(23, -15); cx.lineTo(17, -10);
      cx.lineTo(-18, -11); cx.closePath(); cx.fill();
      /* aksen sayap / garis bodi sporty */
      cx.strokeStyle = bid === 'vario160' ? '#d4a843' : '#f8fafc'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.moveTo(-22, -19); cx.lineTo(-5, -18); cx.moveTo(14, -23); cx.lineTo(23, -21); cx.stroke();
      /* jok 2-tingkat ergonomis Vario 160 */
      cx.fillStyle = '#181a1e';
      cx.beginPath(); cx.moveTo(-23, -23); cx.lineTo(-10, -25.5); cx.lineTo(0, -24.5); cx.lineTo(-1, -20.5); cx.lineTo(-22, -21); cx.closePath(); cx.fill();
      /* batok setang & visor sporty */
      kotakBulat(11, -34, 8, 6.5, 2.5, w);
      cx.fillStyle = '#111827'; cx.beginPath(); cx.moveTo(15, -34); cx.lineTo(20, -32); cx.lineTo(18, -37.5); cx.lineTo(13, -36); cx.closePath(); cx.fill();
      /* fork teleskopik depan + spakbor runcing */
      cx.strokeStyle = '#2d333b'; cx.lineWidth = 2.4; cx.beginPath(); cx.moveTo(20, -10); cx.lineTo(15, -27); cx.stroke();
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(15, -17); cx.lineTo(27, -15); cx.lineTo(23, -13); cx.lineTo(16, -14); cx.closePath(); cx.fill();
      /* lampu depan DRL LED putih tajam + lampu utama LED bawah & lampu rem merah tajam */
      cx.strokeStyle = '#e0f4ff'; cx.lineWidth = 1.8; cx.beginPath(); cx.moveTo(21, -26); cx.lineTo(25.5, -24); cx.stroke();
      kotakBulat(22, -23, 3.8, 4.5, 1.2, '#fff6c4');
      kotak(-28, -22, 3, 4.5, '#ef4444');
    } else if (trail) {
      /* Trail (KLX 150 / CRF150L / WR 155 R): spakbor depan tinggi, suspensi panjang, jok lurus tinggi */
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(-26, -28); cx.lineTo(-6, -26); cx.lineTo(8, -32); cx.lineTo(24, -27); cx.lineTo(14, -18); cx.lineTo(-10, -18); cx.closePath(); cx.fill();
      kotakBulat(-22, -30, 22, 4.5, 2, '#1f2226');
      cx.strokeStyle = '#d4a843'; cx.lineWidth = 2.6; cx.beginPath(); cx.moveTo(20, -10); cx.lineTo(13, -34); cx.stroke();
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(14, -28); cx.lineTo(29, -27); cx.lineTo(24, -24); cx.lineTo(14, -24); cx.closePath(); cx.fill(); /* spakbor trail */
      kotak(16, -34, 4, 5, '#fff4b8');
    } else if (cruiser) {
      /* Harley-Davidson Sportster S: stang rendah, tangki kekar, knalpot ganda */
      kotak(-16, -16, 30, 7, '#3a3f47');
      kotakBulat(-22, -22, 16, 5, 2.5, '#191b1e');
      kotakBulat(-4, -29, 18, 9, 4, w);
      kotak(-2, -26, 14, 2, '#d4a843');
      bulat(19, -26, 4.2, '#ffe89c');
      cx.strokeStyle = '#64748b'; cx.lineWidth = 2.8; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(12, -29); cx.stroke();
    } else if (sport) {
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(-25, -23); cx.lineTo(-5, -22); cx.lineTo(10, -28); cx.lineTo(25, -22); cx.lineTo(19, -10); cx.lineTo(-8, -10); cx.closePath(); cx.fill();
      /* aksen livery merk (Kawasaki hijau-putih, Honda merah-putih, Yamaha biru-hitam, BMW M) */
      if (/^(zx|ninja)/.test(bid)) { kotak(-4, -20, 18, 2.5, '#f8fafc'); }
      else if (bid === 's1000rr') { kotak(-4, -20, 16, 2.2, '#e11d48'); kotak(-4, -17.5, 16, 2.2, '#f8fafc'); }
      else if (/^(cbr|panigale)/.test(bid)) { kotak(-4, -19, 16, 2.2, '#1f2937'); }
      kotakBulat(-23, -24, 15, 4.5, 2, '#1f2226');
      kotakBulat(-2, -29, 14, 7.5, 3, w);
      cx.fillStyle = 'rgba(165,215,245,.78)'; cx.beginPath(); cx.moveTo(16, -27); cx.lineTo(24, -22); cx.lineTo(20, -34); cx.closePath(); cx.fill();
      cx.strokeStyle = '#b9933a'; cx.lineWidth = 2.4; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(15, -25); cx.stroke();
    } else if (klasik) {
      /* RX-King / Kawasaki W175: tangki klasik, mesin sirip, jok lurus, lampu bulat */
      kotak(-16, -15, 30, 5, '#8c949b');
      kotakBulat(-22, -23, 20, 6, 2.5, '#2b2420');
      kotakBulat(-2, -28, 16, 10, 3, w);
      bulat(18, -26, 4.5, '#ffe89c');
      cx.strokeStyle = '#b8bfc4'; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(14, -29); cx.stroke();
    } else if (retro) {
      /* Scoopy / Vespa / Fazzio / Filano / Stylo: bodi belakang membulat, tameng melengkung, lampu bulat */
      cx.fillStyle = w; cx.beginPath(); cx.ellipse(-10, -17, 15, 9, 0, 0, Math.PI * 2); cx.fill();
      kotakBulat(-21, -26, 18, 6, 3, '#6b4226');
      kotakBulat(8, -29, 11, 20, 5, w);
      bulat(20, -25, 4.2, '#fff2b8');
      cx.strokeStyle = '#8d969b'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(14, -29); cx.stroke();
    } else if (maxi) {
      /* NMAX / PCX / ADV / XMAX / Forza / Aerox / Alva Cervo: bodi besar gagah + windshield tinggi */
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(-26, -21); cx.lineTo(-2, -20); cx.lineTo(7, -14); cx.lineTo(16, -28); cx.lineTo(25, -24); cx.lineTo(20, -10); cx.lineTo(-21, -10); cx.closePath(); cx.fill();
      kotakBulat(-23, -25, 23, 6, 3, '#222');
      cx.fillStyle = 'rgba(180,220,245,.72)'; cx.beginPath(); cx.moveTo(16, -27); cx.lineTo(23, -25); cx.lineTo(20, -37); cx.lineTo(15, -35); cx.closePath(); cx.fill();
      cx.strokeStyle = '#4a525a'; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(16, -26); cx.stroke();
    } else if (ayago) {
      /* Satria FU / MX King: ayam jago ramping, shock depan panjang tegak, buntut runcing */
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(-24, -22); cx.lineTo(12, -20); cx.lineTo(16, -13); cx.lineTo(-10, -13); cx.closePath(); cx.fill();
      kotakBulat(-22, -25, 22, 5, 2, '#1d1f23');
      cx.strokeStyle = '#9aa3a6'; cx.lineWidth = 2.4; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(12, -31); cx.stroke();
      kotakBulat(12, -31, 8, 6, 2, w);
      kotak(19, -29, 3, 3.5, '#fff4b8');
    } else {
      /* P74.8: Skutik harian realistis (BeAT / Mio / Gear / Supra): bodi meruncing tajam, spion, jok bertingkat, dek rata & DRL LED */
      kotakBulat(-15, -13, 28, 4.5, 2, '#1c2026');
      cx.fillStyle = w; cx.strokeStyle = '#1e293b'; cx.lineWidth = 0.8;
      cx.beginPath();
      cx.moveTo(-25, -22); cx.lineTo(-4, -20); cx.lineTo(2, -12); cx.lineTo(12, -12);
      cx.lineTo(15, -28); cx.lineTo(24, -25); cx.lineTo(21, -14); cx.lineTo(16, -10);
      cx.lineTo(-19, -10); cx.closePath(); cx.fill(); cx.stroke();
      kotakBulat(-22, -25, 19, 5.2, 2.4, '#1b1f24');
      kotakBulat(11, -33.5, 7.5, 5.5, 2, w);
      /* P528: kilau di sepanjang bodi & kaca spion agar motor tampak mengilap */
      cx.strokeStyle = 'rgba(255,255,255,0.42)'; cx.lineWidth = 1.1; cx.beginPath();
      cx.moveTo(-17, -18.6); cx.lineTo(-4, -17.8); cx.lineTo(6, -14.6); cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,0.55)'; cx.beginPath(); cx.arc(9.5, -40.6, 1.1, 0, Math.PI * 2); cx.fill();
      /* Spion & tangkai */
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3; cx.beginPath(); cx.moveTo(14, -33); cx.lineTo(11, -39); cx.stroke();
      kotakBulat(8, -41, 5.5, 2.8, 1.2, '#1e293b');
      /* Fork depan & spakbor */
      cx.strokeStyle = '#334155'; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(20, -9); cx.lineTo(15, -27); cx.stroke();
      cx.fillStyle = w; cx.beginPath(); cx.moveTo(15, -16); cx.lineTo(26, -14); cx.lineTo(22, -12); cx.lineTo(15, -13); cx.closePath(); cx.fill();
      kotakBulat(21, -24, 3.2, 4.2, 1, '#fff6c4');
      kotak(-26, -21, 2.8, 4, '#ef4444');
    }
    if (o.muatan === 'paket') { kotak(-30, -44, 20, 16, '#c8a06a'); kotak(-30, -38, 20, 2, '#a5844f'); }
    if (o.muatan === 'makanan') { kotakBulat(-34, -50, 24, 24, 3, '#1f9a3f'); kotak(-32, -42, 20, 3, '#f3f1ea'); }
    if (o.bawaDus) {
      /* Tumpukan dus bawaan & tas baju terikat tali di jok belakang saat pindahan kota/daerah */
      kotakBulat(-36, -42, 24, 18, 2, '#c89b60');
      kotak(-36, -35, 24, 2.5, '#f0d8a8');
      kotakBulat(-33, -58, 20, 16, 2, '#b8884e');
      kotak(-33, -51, 20, 2, '#ebd19c');
      kotakBulat(-31, -67, 16, 9, 4, '#2b6cb0'); /* tas baju / ransel di atas dus */
      cx.strokeStyle = '#1f2937'; cx.lineWidth = 1.6;
      cx.beginPath(); cx.moveTo(-25, -24); cx.lineTo(-24, -67); cx.moveTo(-16, -24); cx.lineTo(-19, -58); cx.stroke();
    }
    if (o.bonceng) orangMotor(-15, o.bajuBonceng || '#5f7f9a', o.helmBonceng || '#f6f6f2', false, false, false, o.tampilanBonceng || null, o.genderBonceng || null, 'bonceng');
    var gayaNaik = sport ? 'sport' : maxi ? 'maxi' : trail ? 'trail' : (klasik || cruiser || ayago) ? 'klasik' : 'skutik';
    if (o.naik) orangMotor(sport ? 0 : -4, o.baju || '#1f9a3f', '#1f9a3f', true, o.hp, sport && !o.hp, o.tampilan, o.gender, gayaNaik);
    cx.restore();
  }
  /* P316: pengendara digambar ~0,7x agar proporsional dengan badan motor (sebelumnya pengendara jauh lebih besar dari motornya) */
  var _grip = null, _poseId = null;
  function setStang(id) { var f = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.stangXY; _grip = f ? f(id) : null; _poseId = id; }
  function xDudukMotor(id) { var f = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.seatX; return f ? f(id) : -4; }
  function orangMotor(x) {
    if ((arguments[3] || arguments[8] === 'bonceng') && _poseId && g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.poseMotor) { orangMotorAsli.apply(null, arguments); return; }
    cx.save(); cx.translate(x, -24); cx.scale(0.7, 0.7); cx.translate(-x, 24);
    orangMotorAsli.apply(null, arguments);
    cx.restore();
  }
  /* P326: pose pengendara & penumpang anatomis (IK sederhana). Kedua tangan pengendara di stang; HP dipasang di holder stang;
     penumpang bersandar ke punggung pengendara, tangan memeluk pinggang; badan cewek punya lekuk dada dan pinggul. */
  function ikSendi(ax, ay, bx, by, l1, l2, sisi) {
    var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy) || 0.001, tot = l1 + l2;
    if (d > tot) { var k = Math.min(d / tot, 1.15); l1 *= k; l2 *= k; tot *= k; }
    var ujung = Math.min(d, tot), ux = dx / d, uy = dy / d;
    var a = (l1 * l1 - l2 * l2 + ujung * ujung) / (2 * ujung), h2 = l1 * l1 - a * a, h = h2 > 0 ? Math.sqrt(h2) : 0;
    return { x: ax + ux * a - sisi * uy * h, y: ay + uy * a + sisi * ux * h, ex: ax + ux * ujung, ey: ay + uy * ujung };
  }
  var _armPnp = null;
  function posisiRider(P) {
    var gy = P.gaya, sport = gy === 'sport', R = { sport: sport, gaya: gy };
    R.hx = sport ? P.seatMaxX - 3.2 : (gy === 'skutik' || gy === 'maxi') ? P.seatMaxX - 2.4 : P.seatMinX + (P.seatMaxX - P.seatMinX) * (gy === 'trail' ? 0.6 : 0.7);
    R.hy = P.seatY - 2.4; R.LT = 16; R.LA = 17.8; R.gx = P.gripX - (sport ? 0 : 2.5); R.gy = P.gripY;
    function hitung(l) { R.Sx = R.hx + Math.sin(l) * R.LT; R.Sy = R.hy - Math.cos(l) * R.LT; return Math.sqrt((R.gx - R.Sx) * (R.gx - R.Sx) + (R.gy - R.Sy) * (R.gy - R.Sy)); }
    var lean, jarak;
    if (sport) { for (lean = 0.9; lean > 0.55; lean -= 0.04) { jarak = hitung(lean); if (jarak >= R.LA * 0.97) break; } }
    else { var capL = gy === 'skutik' || gy === 'maxi' ? 0.14 : 0.2; for (lean = 0.05; lean < capL; lean += 0.03) { jarak = hitung(lean); if (jarak <= R.LA * 1.08) break; } }
    hitung(lean); R.lean = lean;
    R.fx = P.footX != null ? P.footX : R.hx + (sport ? 5 : 7); R.fy = P.footY != null ? P.footY : -11.5;
    return R;
  }
  function kepalaHelm(helm, gender, tp, baju) {
    var hR = 12.6;
    /* wajah ASLI karakter (avatar), sedikit dipepatkan & digeser ke depan agar tampak menghadap laju */
    cx.save();
    gambarKepalaPotret(1, -9, 9.0, gender || 'cewek', tp || {}, { tanpaLeher: true, pakaiHelm: true, usia: tp && tp.usia });
    cx.restore();
    cx.fillStyle = helm; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.15;
    cx.beginPath(); cx.arc(0, -13.5, hR, Math.PI * 0.92, Math.PI * 1.92);
    cx.quadraticCurveTo(hR * 0.35, -17.5, -hR * 0.25, -15.5);
    cx.quadraticCurveTo(-hR * 0.95, -11.5, -hR * 0.92, -5.0);
    cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = 'rgba(148,197,235,0.48)'; cx.fillRect(3.5, -16.5, 8.5, 3.0);
    /* P524: kilau cahaya di atas helm agar tampak mengilap (bukan bidang datar) */
    cx.fillStyle = 'rgba(255,255,255,0.38)'; cx.beginPath(); cx.ellipse(-4.2, -20.2, 4.2, 1.5, -0.45, 0, Math.PI * 2); cx.fill();
  }
  /* badan dengan siluet jelas: cewek = dada menonjol di depan, pinggang ramping, bokong menonjol di belakang; cowok = datar/tegap */
  function badanManusia(hx, hy, Sx, Sy, lean, colTop, colBot, skinM, cewek) {
    var tx = Math.sin(lean), ty = -Math.cos(lean), nx = Math.cos(lean), ny = Math.sin(lean);
    var L = Math.sqrt((Sx - hx) * (Sx - hx) + (Sy - hy) * (Sy - hy));
    function gs(t, c, w) { var d = (t - c) / w; return Math.exp(-d * d); }
    function ec(t) { return t < 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(t / 0.2, 2))) : 1; }
    function dpn(t) { return ec(t) * (cewek ? 2.9 + 3.6 * gs(t, 0.66, 0.2) + 1.2 * gs(t, 0.02, 0.2) + 0.6 * t : 4.0 + 0.9 * gs(t, 0.72, 0.2)); }
    function blk(t) { return ec(t) * (cewek ? 2.9 + (lean > 0.45 ? 2.0 : 3.4) * gs(t, 0.02, 0.26) + 1.0 * gs(t, 0.82, 0.2) : 4.5 + 0.5 * gs(t, 0.8, 0.2)); }
    function pita(t0, t1, warna) {
      var n = 30, k, t, cxp, cyp, a = [], b = [];
      for (k = 0; k <= n; k++) {
        t = t0 + (t1 - t0) * k / n; cxp = hx + tx * t * L; cyp = hy + ty * t * L;
        a.push([cxp - nx * blk(t), cyp - ny * blk(t)]); b.push([cxp + nx * dpn(t), cyp + ny * dpn(t)]);
      }
      cx.beginPath(); cx.moveTo(a[0][0], a[0][1]);
      for (k = 1; k <= n; k++) cx.lineTo(a[k][0], a[k][1]);
      for (k = n; k >= 0; k--) cx.lineTo(b[k][0], b[k][1]);
      cx.closePath(); cx.fillStyle = warna; cx.fill();
      cx.strokeStyle = 'rgba(70,35,25,.38)'; cx.lineWidth = 0.7; cx.stroke();
    }
    pita(-0.2, 1, colTop);
    cx.fillStyle = colTop; cx.beginPath(); cx.arc(Sx, Sy + 0.4, cewek ? 3.5 : 4.2, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = skinM; cx.lineWidth = 3.2; cx.beginPath(); cx.moveTo(Sx, Sy); cx.lineTo(Sx + tx * 2.6, Sy + ty * 2.6); cx.stroke();
    pita(-0.2, cewek ? 0.16 : 0.1, colBot);
  }
  function pengendaraAnatomi(P, colTop, colBot, skinM, helm, gender, tp, hp, lenganPanjang) {
    var R = posisiRider(P), hx = R.hx, hy = R.hy, Sx = R.Sx, Sy = R.Sy, lean = R.lean, fx = R.fx, fy = R.fy, cewek = gender !== 'cowok';
    cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
    var kJ = ikSendi(hx - 1, hy, fx - 1.8, fy, 13.5, 13.5, -1);
    cx.strokeStyle = 'rgba(15,23,42,.55)'; cx.lineWidth = 4.6;
    cx.beginPath(); cx.moveTo(hx - 1, hy); cx.lineTo(kJ.x - 1, kJ.y); cx.lineTo(kJ.ex - 1.8, kJ.ey); cx.stroke();
    badanManusia(hx, hy, Sx, Sy, lean, colTop, colBot, skinM, cewek);
    /* P527: garis cahaya tipis di sisi jaket agar badan pengendara punya volume */
    cx.strokeStyle = 'rgba(255,255,255,0.20)'; cx.lineWidth = 1.6; cx.beginPath();
    cx.moveTo(hx + (Sx - hx) * 0.25 - 1.5, hy + (Sy - hy) * 0.25); cx.lineTo(hx + (Sx - hx) * 0.8 - 1.5, hy + (Sy - hy) * 0.8); cx.stroke();
    var kD = ikSendi(hx, hy, fx, fy, 13.5, 13.5, -1);
    cx.strokeStyle = colBot; cx.lineWidth = 5.6;
    cx.beginPath(); cx.moveTo(hx, hy); cx.lineTo(kD.x, kD.y); cx.lineTo(kD.ex, kD.ey); cx.stroke();
    cx.strokeStyle = '#191b1e'; cx.lineWidth = 3.6;
    cx.beginPath(); cx.moveTo(kD.ex - 0.8, kD.ey + 0.6); cx.lineTo(kD.ex + 3.4, kD.ey + 0.8); cx.stroke();
    if (_jasHujanAktif) {
      cx.fillStyle = 'rgba(16,185,129,.72)'; cx.beginPath();
      cx.moveTo(Sx - 5, Sy + 1); cx.lineTo(Sx + 5, Sy - 1); cx.lineTo(hx + 8, hy + 4); cx.lineTo(hx - 8, hy + 2); cx.closePath(); cx.fill();
    }
    cx.save(); cx.translate(Sx + Math.sin(lean) * 1.5, Sy - Math.cos(lean) * 1.5); cx.rotate(lean * 0.22); cx.scale(0.7, 0.7);
    kepalaHelm(helm, gender, tp, colTop); cx.restore();
    /* HP dipasang di holder stang (pengendara tetap memegang stang dengan kedua tangan) */
    if (hp) {
      cx.strokeStyle = '#334155'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(R.gx, R.gy); cx.lineTo(R.gx + 0.4, R.gy - 3.2); cx.stroke();
      kotakBulat(R.gx - 1.6, R.gy - 11.5, 4.2, 8.4, 1, '#0f172a'); kotak(R.gx - 0.8, R.gy - 10.6, 2.6, 6.4, '#7fd3e8');
    }
    var bx0 = Sx - Math.cos(lean) * 0.6, by0 = Sy + Math.sin(lean) * 0.6 + 0.8;
    var dA = Math.sqrt((R.gx - bx0) * (R.gx - bx0) + (R.gy - by0) * (R.gy - by0)), lA = Math.max(8.6, dA * 0.5 * 1.015);
    var sk = { x: (bx0 + R.gx) / 2, y: (by0 + R.gy) / 2, ex: R.gx, ey: R.gy };
    cx.strokeStyle = colTop; cx.lineWidth = 3.8;
    cx.beginPath(); cx.moveTo(bx0, by0); cx.lineTo(sk.ex, sk.ey); cx.stroke();
    cx.strokeStyle = lenganPanjang ? colTop : skinM; cx.lineWidth = 3.3;
    cx.beginPath(); cx.moveTo(sk.x, sk.y); cx.lineTo(sk.ex, sk.ey); cx.stroke();
    cx.fillStyle = skinM; cx.beginPath(); cx.arc(sk.ex, sk.ey, 2.1, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  /* penumpang: duduk di belakang pengendara, dada menempel punggung pengendara, tangan memeluk pinggang */
  function penumpangAnatomi(P, colTop, colBot, skinM, helm, gender, tp) {
    var R = posisiRider(P), cewek = gender !== 'cowok';
    var nx = Math.cos(R.lean), tx = Math.sin(R.lean);
    var rBackX = R.Sx - nx * 3.9;
    var hx = Math.max(P.seatMinX + 3.5, R.hx - 10.5), hy = P.seatY - 2.2, LT = 15.5;
    var Sx = rBackX - 4.6, sinL = Math.max(-0.05, Math.min(0.7, (Sx - hx) / LT)), lean = Math.asin(sinL);
    Sx = hx + Math.sin(lean) * LT; var Sy = hy - Math.cos(lean) * LT;
    var fx = hx + 6.5, fy = -11.5;
    cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
    var kJ = ikSendi(hx - 1, hy, fx - 1.6, fy, 12.5, 12.5, -1);
    cx.strokeStyle = 'rgba(15,23,42,.5)'; cx.lineWidth = 4.4;
    cx.beginPath(); cx.moveTo(hx - 1, hy); cx.lineTo(kJ.x - 1, kJ.y); cx.lineTo(kJ.ex - 1.6, kJ.ey); cx.stroke();
    badanManusia(hx, hy, Sx, Sy, lean, colTop, colBot, skinM, cewek);
    var kD = ikSendi(hx, hy, fx, fy, 12.5, 12.5, -1);
    cx.strokeStyle = colBot; cx.lineWidth = 5.2;
    cx.beginPath(); cx.moveTo(hx, hy); cx.lineTo(kD.x, kD.y); cx.lineTo(kD.ex, kD.ey); cx.stroke();
    cx.strokeStyle = '#191b1e'; cx.lineWidth = 3.4;
    cx.beginPath(); cx.moveTo(kD.ex - 0.8, kD.ey + 0.6); cx.lineTo(kD.ex + 3.2, kD.ey + 0.8); cx.stroke();
    cx.save(); cx.translate(Sx + Math.sin(lean) * 1.5, Sy - Math.cos(lean) * 1.5); cx.rotate(lean * 0.2); cx.scale(0.66, 0.66);
    kepalaHelm(helm, gender, tp, colTop); cx.restore();
    cx.restore();
    /* lengan memeluk pinggang pengendara: digambar SETELAH pengendara supaya terlihat di depan perutnya */
    _armPnp = function () {
      var wx = R.hx + Math.sin(R.lean) * 5.5 + nx * 3.6, wy = R.hy - Math.cos(R.lean) * 5.5 + Math.sin(R.lean) * 3.6;
      var bx0 = Sx - Math.cos(lean) * 0.4, by0 = Sy + Math.sin(lean) * 0.4 + 1;
      var sk = ikSendi(bx0, by0, wx, wy, 8.8, 8.2, 1);
      cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
      cx.strokeStyle = colTop; cx.lineWidth = 3.6; cx.beginPath(); cx.moveTo(bx0, by0); cx.lineTo(sk.x, sk.y); cx.stroke();
      cx.strokeStyle = colTop; cx.lineWidth = 3.1; cx.beginPath(); cx.moveTo(sk.x, sk.y); cx.lineTo(sk.ex, sk.ey); cx.stroke();
      cx.fillStyle = skinM; cx.beginPath(); cx.arc(sk.ex, sk.ey, 2, 0, Math.PI * 2); cx.fill();
      cx.restore();
    };
  }
  function orangMotorAsli(x, baju, helm, sopir, hp, nunduk, tp, gender, gaya) {
    tp = tp || {};
    var ED = g.KK_KARAKTER_ED;
    var isBoyM = gender === 'cowok';
    var klM = (!isBoyM && ED && tp.kulit) ? ED.cari(ED.KULIT, tp.kulit) : { mid: '#fff0e6', bayang: '#f3d8ca' };
    var skinM = klM.mid || '#fff0e6';
    var yb = nunduk ? -48 : (gaya === 'trail' ? -56 : -52);
    var topW = sopir ? ((tp.atasan && tp.atasan !== 'undefined') ? tp.atasan : (baju && !tp.kulit ? 'polos' : 'kaos')) : 'kaos';
    var botW = sopir ? ((tp.bawahan && tp.bawahan !== 'undefined') ? tp.bawahan : 'panjang') : 'panjang';
    /* Warna 100% identik dengan gambarKarakterAnime di rumah & Lemari! */
    var colTop = !sopir ? (baju || '#5f7f9a')
      : topW === 'none' ? (isBoyM ? '#334155' : '#be185d')
      : topW === 'driver' ? '#0f766e'
      : topW === 'kaos' ? (isBoyM ? '#3b82f6' : '#fbcfe8')
      : topW === 'kemeja' ? '#f8fafc'
      : topW === 'formal' ? (isBoyM ? '#1e293b' : '#334155') : (baju || '#1f9a3f');
    var colBot = !sopir ? '#2d3a46'
      : botW === 'none' ? '#3c4352'
      : botW === 'jeans' ? '#315b8e'
      : botW === 'pendek' ? (isBoyM ? '#475569' : '#4f7396') : '#3c4352';
    if (!sopir && gaya === 'bonceng' && _poseId && g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.poseMotor) {
      penumpangAnatomi(g.KK_MOTOR_DESAIN.poseMotor(_poseId), colTop, colBot, skinM, helm, gender, tp);
      return;
    }
    if (sopir && _poseId && g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.poseMotor) {
      pengendaraAnatomi(g.KK_MOTOR_DESAIN.poseMotor(_poseId), colTop, colBot, skinM, helm, gender, tp, hp, topW !== 'kaos');
      return;
    }
    /* Posisi kaki & warna celana mengikuti pilihan Lemari / Dasar */
    cx.strokeStyle = colBot; cx.lineWidth = 5.5; cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.beginPath();
    if (gaya === 'sport') {
      cx.moveTo(x - 2, -25); cx.lineTo(x + 7, -21); cx.lineTo(x - 1, -12);
    } else if (gaya === 'maxi') {
      cx.moveTo(x - 2, -25); cx.lineTo(x + 10, -21); cx.lineTo(x + 15, -13);
    } else if (gaya === 'bonceng') {
      cx.moveTo(x, -26); cx.lineTo(x + 6, -19); cx.lineTo(x + 4, -11);
    } else {
      cx.moveTo(x - 2, -25); cx.lineTo(x + 9, -23); cx.lineTo(x + 10, -13);
    }
    cx.stroke();
    if (botW === 'pendek') {
      cx.strokeStyle = skinM; cx.lineWidth = 4.6;
      cx.beginPath(); cx.moveTo(x + 9, -20); cx.lineTo(x + 10, -13); cx.stroke();
    }
    var xSep = gaya === 'sport' ? x - 2 : gaya === 'maxi' ? x + 14 : gaya === 'bonceng' ? x + 3 : x + 9;
    kotakBulat(xSep, -14, 7, 3.8, 1.8, botW === 'none' ? skinM : '#191b1e');
    cx.save(); cx.translate(x, yb); if (nunduk) cx.rotate(0.35);
    kotakBulat(-8, 0, 16, 26, 6, colTop);
    if (topW === 'none' && !isBoyM) { kotak(-8, 4, 16, 7, '#334155'); } /* sport-bra slimfit */
    if (topW === 'driver') { kotak(-8, 10, 16, 3, '#f3f1ea'); }
    if (topW === 'kemeja' || topW === 'formal') { kotak(-2, 1, 4, 24, '#e2e8f0'); }
    /* P87 (Ide #3): Jas Hujan ponco otomatis tampak dipakai pengendara motor saat hujan turun! */
    if (sopir && _jasHujanAktif) {
      cx.fillStyle = 'rgba(16, 185, 129, 0.72)';
      cx.strokeStyle = 'rgba(167, 243, 208, 0.9)';
      cx.lineWidth = 1.0;
      cx.beginPath();
      cx.moveTo(-10, -1);
      cx.lineTo(10, -1);
      cx.lineTo(15, 30);
      cx.quadraticCurveTo(2, 34, -13, 29);
      cx.closePath();
      cx.fill();
      cx.stroke();
      kotak(-9, 11, 18, 2.6, '#facc15'); /* pita reflektif jas hujan */
    }
    /* P254: Pengendara motor memakai wajah avatar asli + usia di bawah helm open-face */
    var hR = sopir ? 12.6 : 12.0;
    gambarKepalaPotret(1, -9, sopir ? 9.0 : 8.6, gender || 'cewek', tp || {}, { tanpaLeher: true, pakaiHelm: true, usia: tp && tp.usia });
    cx.fillStyle = helm; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.15;
    cx.beginPath();
    cx.arc(0, -13.5, hR, Math.PI * 0.92, Math.PI * 1.92);
    cx.quadraticCurveTo(hR * 0.35, -17.5, -hR * 0.25, -15.5);
    cx.quadraticCurveTo(-hR * 0.95, -11.5, -hR * 0.92, -5.0);
    cx.closePath(); cx.fill(); cx.stroke();
    /* Visor bening tipis di dahi (tidak menutupi mata/wajah) */
    cx.fillStyle = 'rgba(148,197,235,0.48)';
    cx.fillRect(3.5, -16.5, 8.5, 3.0);
    cx.restore();
    /* lengan memegang setang / pegang HP sesuai warna pakaian */
    if (sopir) {
      /* P323: tangan selalu sampai ke stang (target = ujung fork model motor), juga saat satu tangan memegang HP */
      var gx = x + 17, gy = nunduk ? -30 : -32;
      if (_grip) { gx = x + (_grip[0] - x) / 0.7; gy = -24 + (_grip[1] + 24) / 0.7; }
      var wLengan = topW === 'kaos' ? skinM : colTop;
      cx.strokeStyle = wLengan; cx.lineWidth = 4.2; cx.lineCap = 'round'; cx.lineJoin = 'round';
      var sx0 = x + 4, sy0 = yb + 9;
      cx.beginPath(); cx.moveTo(sx0, sy0); cx.lineTo((sx0 + gx) / 2 - 1, (sy0 + gy) / 2 + 5); cx.lineTo(gx, gy); cx.stroke();
      cx.fillStyle = skinM; cx.beginPath(); cx.arc(gx, gy, 2.6, 0, Math.PI * 2); cx.fill();
    }
    if (hp) {
      kotak(x + 7, yb + 5, 5, 9, '#222'); kotak(x + 8, yb + 6, 3, 6, '#7fd3e8');
      cx.strokeStyle = topW === 'kaos' ? skinM : colTop; cx.lineWidth = 4.2; cx.lineCap = 'round'; cx.lineJoin = 'round';
      cx.beginPath(); cx.moveTo(x + 2, yb + 10); cx.lineTo(x + 4, yb + 19); cx.lineTo(x + 9, yb + 13); cx.stroke();
      cx.fillStyle = skinM; cx.beginPath(); cx.arc(x + 9, yb + 13, 2.4, 0, Math.PI * 2); cx.fill();
    }
  }
  var WARNA_MOBIL = {
    granmax: '#e8e4da', carry: '#e8e4da', hilux: '#d6d8da', l300: '#2d5a8e', traga: '#e8e4da', triton: '#3a4048',
    calya: '#b8bcc0', sigra: '#c9ced4', ayla: '#e5a93c', agya: '#d9443a', brio: '#f0b92b', airev: '#7ec8e3', binguoev: '#c8ded9', cloudev: '#d4dbe2',
    xenia: '#cfd4d8', avanza: '#e8e4da', avanzahev27: '#dbe2ea', ertiga: '#7b8794', terios: '#d9d6cf', rush: '#2b2f36', xl7: '#59636e', veloz: '#8a2a2a', xpander: '#cfd4da', stargazer: '#bfc6cc',
    raize: '#d9443a', brv: '#d6dade', yariscross: '#1f7a8c', atto3: '#3a7ca5', hiace: '#eef0f2',
    bydm6: '#4a5568', creta: '#c8cfd6', hrv: '#8d99ae', hrvhev26: '#94a3b8', innova: '#cfd4da', zenix: '#d8d4cc', zenix27: '#e2e6ec', jimny: '#9db372', hiluxdc: '#2b2f36',
    fortuner: '#252a32', fortuner28: '#1e242c', pajerosport: '#2c3138', civicrs: '#c62828', bydseal: '#3a6b8c', crv: '#3d4550', ioniq5: '#cfd6dc', sealion7: '#1d4e89', camry: '#3a3f46', gr86: '#d9443a',
    staria: '#2e343d', palisade: '#262b33', model3: '#c92a2a', bmw330i: '#1d4e89',
    alphard: '#f3f1ea', vellfire: '#22262b', lexuslm: '#2d3138', landcruiser: '#2b2f36', porsche911: '#d93829', mercg63: '#1e2227'
  };
  /* P190+: muatan di bak pikap (galon 19L, drum oli, pasir, kayu, sak semen, mesin, atau dus) + terpal biru opsional & kernet */
  function gambarMuatanBak(pk, n, terpal, jenis) {
    var lebar = pk.x1 - pk.x0, bw = (lebar - 4) / 3, bh = 16, y0 = pk.y, i;
    var j = String(jenis || 'dus');
    if (j === 'galon') {
      var gRows = [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1]];
      var gw = (lebar - 4) / 4, gh = 14, limG = Math.min(gRows.length, Math.max(1, n + 2));
      for (i = 0; i < limG; i++) {
        var gx = pk.x0 + 2 + gRows[i][0] * gw, gy = y0 - gh * (gRows[i][1] + 1);
        kotakBulat(gx + 0.5, gy + 2, gw - 2, gh - 2, 3, '#38bdf8');
        kotak(gx + 1.5, gy + 4, gw - 4, 3, 'rgba(224,242,254,0.65)');
        kotakBulat(gx + gw * 0.28, gy, gw * 0.44, 3, 1, '#1d4ed8');
      }
      if (!terpal) {
        cx.strokeStyle = '#fbbf24'; cx.lineWidth = 1.1;
        cx.beginPath(); cx.moveTo(pk.x0 + 4, y0); cx.lineTo(pk.x0 + lebar * 0.5, y0 - 2 * gh - 2); cx.lineTo(pk.x1 - 4, y0); cx.stroke();
      }
    } else if (j === 'drum') {
      var nd = Math.min(4, Math.max(1, n));
      var dw = (lebar - 6) / 4, dh = 22;
      for (i = 0; i < nd; i++) {
        var dxD = pk.x0 + 3 + i * dw;
        kotakBulat(dxD + 0.5, y0 - dh, dw - 2, dh, 2, i % 2 === 0 ? '#dc2626' : '#1d4ed8');
        kotak(dxD + 0.5, y0 - dh * 0.65, dw - 2, 2, 'rgba(255,255,255,0.45)');
        kotak(dxD + 0.5, y0 - dh * 0.30, dw - 2, 2, 'rgba(15,23,42,0.38)');
      }
      cx.strokeStyle = '#e8d9b0'; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(pk.x0 + 2, y0 - 6); cx.lineTo(pk.x1 - 2, y0 - 16); cx.moveTo(pk.x0 + 2, y0 - 16); cx.lineTo(pk.x1 - 2, y0 - 6); cx.stroke();
    } else if (j === 'pasir') {
      var tkP = Math.min(18, 6 + n * 2.5);
      cx.fillStyle = '#a89066';
      cx.beginPath(); cx.moveTo(pk.x0 + 1, y0); cx.quadraticCurveTo((pk.x0 + pk.x1) * 0.5, y0 - tkP * 1.45, pk.x1 - 1, y0); cx.closePath(); cx.fill();
      cx.fillStyle = '#c4ae82';
      cx.beginPath(); cx.moveTo(pk.x0 + 6, y0); cx.quadraticCurveTo((pk.x0 + pk.x1) * 0.45, y0 - tkP * 1.15, pk.x1 - 8, y0); cx.closePath(); cx.fill();
    } else if (j === 'kayu') {
      var nk = Math.min(6, Math.max(2, n + 1));
      for (i = 0; i < nk; i++) {
        var rw = Math.floor(i / 3), cl = i % 3;
        var kx = pk.x0 + 1, ky = y0 - (rw + 1) * 9, kl = lebar + 2;
        kotakBulat(kx, ky, kl, 8, 1.5, (i % 2 === 0 ? '#9a5b25' : '#b87436'));
        cx.fillStyle = '#deb07a'; cx.beginPath(); cx.arc(pk.x0 + 3, ky + 4, 2.8, 0, Math.PI * 2); cx.fill();
      }
      cx.strokeStyle = '#f97316'; cx.lineWidth = 1.3;
      cx.beginPath(); cx.moveTo(pk.x0 + 14, y0); cx.lineTo(pk.x0 + 14, y0 - 20); cx.moveTo(pk.x1 - 12, y0); cx.lineTo(pk.x1 - 12, y0 - 20); cx.stroke();
    } else if (j === 'semen' || j === 'mesin') {
      var posSM = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]];
      var c1 = j === 'semen' ? '#94a3b8' : '#475569', c2 = j === 'semen' ? '#cbd5e1' : '#64748b';
      for (i = 0; i < n && i < posSM.length; i++) {
        var smx = pk.x0 + 2 + posSM[i][0] * bw + (posSM[i][1] ? bw * 0.4 : 0), smy = y0 - (bh - 1) * (posSM[i][1] + 1);
        kotakBulat(smx, smy, bw - 1.5, bh - 1.5, j === 'semen' ? 3 : 1.5, i % 2 ? c1 : c2);
        kotak(smx + 2, smy + 4, bw - 5.5, 2.2, j === 'semen' ? '#dc2626' : '#eab308');
      }
    } else {
      var pos = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], warna = ['#c89b60', '#b8884e', '#c2873c', '#b8884e', '#c89b60'];
      for (i = 0; i < n && i < pos.length; i++) {
        var bx = pk.x0 + 2 + pos[i][0] * bw + (pos[i][1] ? bw * 0.5 : 0), by = y0 - bh * (pos[i][1] + 1);
        kotakBulat(bx, by, bw - 1.5, bh - 0.5, 2, warna[i]); kotak(bx, by + 5, bw - 1.5, 2, 'rgba(255,248,225,.55)');
      }
    }
    if (terpal && n > 0) {
      var top = y0 - 2 * bh - 6, tx0 = pk.x0 - 2, tx1 = pk.x1 + 2;
      cx.fillStyle = '#2f5fb3'; cx.beginPath(); cx.moveTo(tx0, y0); cx.lineTo(tx0, y0 - 12);
      cx.quadraticCurveTo(tx0 + 2, top, tx0 + 14, top); cx.lineTo(tx1 - 14, top); cx.quadraticCurveTo(tx1 - 2, top, tx1, y0 - 12); cx.lineTo(tx1, y0); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,.16)'; cx.beginPath(); cx.moveTo(tx0 + 10, top + 1.5); cx.lineTo(tx1 - 14, top + 1.5); cx.lineTo(tx1 - 20, top + 8); cx.lineTo(tx0 + 12, top + 8); cx.closePath(); cx.fill();
      cx.strokeStyle = 'rgba(15,35,85,.5)'; cx.lineWidth = 1;
      cx.beginPath(); cx.moveTo(tx0 + 6, y0 - 4); cx.quadraticCurveTo(tx0 + 20, y0 - 14, tx0 + 30, y0 - 3); cx.moveTo(tx1 - 6, y0 - 5); cx.quadraticCurveTo(tx1 - 20, y0 - 16, tx1 - 28, y0 - 3); cx.stroke();
      cx.strokeStyle = '#e8d9b0'; cx.lineWidth = 1.4; cx.beginPath();
      var mid = (tx0 + tx1) / 2;
      [tx0 + 12, mid, tx1 - 12].forEach(function (xr, k) { cx.moveTo(xr, y0); cx.lineTo(xr + (k === 1 ? 4 : k === 0 ? 7 : -7), top + 1); });
      cx.moveTo(tx0 + 12, y0 - 3); cx.lineTo(mid + 4, top + 6); cx.moveTo(tx1 - 12, y0 - 3); cx.lineTo(mid, top + 6); cx.stroke();
    }
  }
  function gambarKernetBak(x, y, baju, topi, idx) {
    cx.save(); cx.translate(x, y); cx.scale(0.66, 0.66); x = 0; y = 0; /* P192 + P293: avatar potret terkini */
    kotak(x - 1, y - 3.5, 12, 4.5, '#1f2937');
    kotakBulat(x - 5, y - 15, 11, 14, 3, baju);
    gambarKepalaPotret(x, y - 21, 7.2, 'cowok', tampilanDariNama('kernet_' + (idx || 0), 'cowok', false), { tanpaLeher: true, baju: baju });
    kotakBulat(x - 5.8, y - 27, 11.6, 5.2, 2.5, topi);
    cx.restore();
  }
  var BAJU_KERNET = ['#dc2626', '#0284c7', '#16a34a'];
  /* P538: Skala kendaraan seragam lintas adegan — mobil selalu 2.0, motor 1.70 (skutik/bebek) atau 1.82 (maxi/sport/trail) agar proporsional (~46-50% panjang mobil) dan tidak pernah lebih besar dari mobil */
  function skalaMobilPemain() { return 2.0; }
  function skalaMotor(id) {
    var bid = String(id || 'beat').replace(/-bekas$/, '');
    if (MAXI[bid] || SPORT[bid] || TRAIL[bid] || bid === 'harleysport') return 1.82;
    return 1.70;
  }
  function gambarMobil(x, y, bentuk, id, kiri, roda, gp, bawaDus, opt) {
    var bid = String(id || '').replace(/-bekas$/, '');
    var w = (opt && opt.warnaCat) || WARNA_MOBIL[bid] || '#e2e8f0';
    var gerak = !!(roda && Math.abs(roda) > 0.001);
    var pt = gerak ? roda : 0;
    var lampu = (gp || 0) > 0.2 && gerak; /* P553: kendaraan parkir/mangkal = lampu mati (mesin mati) */
    cx.save(); cx.translate(x, y); if (kiri) cx.scale(-1, 1);
    gambarMobilRealistis(bentuk, w, pt, lampu, bid, opt);
    var isPikDc = profilMobilDari(bid, bentuk) === 'pikapdc';
    var pkB = (bentuk === 'pikap' || bentuk === 'pikapdc') ? (isPikDc ? { x0: -57, x1: -2, y: -26 } : { x0: -57, x1: 8, y: -24 }) : null;
    if (pkB && (bawaDus || (opt && opt.muatBox > 0))) {
      var nBx = bawaDus ? 5 : ((opt && opt.muatBox) || 0);
      var terpB = (opt && opt.terpal != null) ? !!opt.terpal : (bawaDus ? true : !!(opt && opt.terpal));
      if (nBx > 0) gambarMuatanBak(pkB, nBx, terpB, opt && opt.muatJenis);
    } else if (bawaDus && !pkB) {
      /* Rack atap mobil berisi dus kardus & koper baju saat pindah kota/daerah */
      kotak(-34, -47, 56, 3, '#334155');
      kotakBulat(-32, -62, 24, 15, 2, '#c89b60'); kotak(-32, -55, 24, 2, '#f0d8a8');
      kotakBulat(-6, -66, 22, 19, 2, '#b8884e'); kotak(-6, -57, 22, 2, '#ebd19c');
      kotakBulat(-26, -71, 20, 9, 4, '#2b6cb0');
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.moveTo(-22, -47); cx.lineTo(-16, -71); cx.moveTo(8, -47); cx.lineTo(4, -66); cx.stroke();
    }
    cx.restore();
  }
  function warnaGelap(w, k) { return (typeof w === 'string' && /^#[0-9a-f]{6}$/i.test(w)) ? campur(w, '#000000', k) : w; }
  /* P487: mobil tampak depan (koordinat lokal sama dengan gambarMobil: tanah y=7, lebar badan ±25) */
  var ATAP_MOBIL = { hatch: -42, sedan: -40, sport: -34, suv: -46, mpv: -45, van: -47, pikap: -45, pikapdc: -45 };
  function gambarMobilDepan(bentuk, id, lampu, opt) {
    var bid = String(id || '').replace(/-bekas$/, '');
    var w = (opt && opt.warnaCat) || WARNA_MOBIL[bid] || '#e2e8f0';
    var L = bentuk === 'sport' ? 27 : (bentuk === 'hatch' ? 23 : 25), atap = (ATAP_MOBIL[bentuk] || -44) + 1.5, pinggang = bentuk === 'sport' ? -16 : -21;
    /* ban */
    kotakBulat(-L + 1, -3, 9, 10, 2.5, '#111827'); kotakBulat(L - 10, -3, 9, 10, 2.5, '#111827');
    /* bayangan bawah */
    cx.fillStyle = 'rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0, 7.5, L + 3, 2.6, 0, 0, Math.PI * 2); cx.fill();
    /* badan bawah (kap & bemper) */
    var hx6 = typeof w === 'string' && /^#[0-9a-f]{6}$/i.test(w), gs = function (d) { return hx6 ? geserHex(w, d) : w; };
    var jalurBadan = function () { cx.beginPath(); cx.moveTo(-L, 2); cx.lineTo(-L, pinggang + 3); cx.quadraticCurveTo(-L, pinggang, -L + 4, pinggang); cx.lineTo(L - 4, pinggang); cx.quadraticCurveTo(L, pinggang, L, pinggang + 3); cx.lineTo(L, 2); cx.quadraticCurveTo(0, 5, -L, 2); cx.closePath(); };
    var gB = cx.createLinearGradient(0, pinggang, 0, 3); gB.addColorStop(0, gs(18)); gB.addColorStop(0.35, gs(-14)); gB.addColorStop(0.62, gs(-40)); gB.addColorStop(1, gs(-70));
    cx.fillStyle = gB; jalurBadan(); cx.fill();
    var gS = cx.createLinearGradient(-L, 0, L, 0); gS.addColorStop(0, 'rgba(0,0,0,.30)'); gS.addColorStop(0.2, 'rgba(0,0,0,0)'); gS.addColorStop(0.8, 'rgba(0,0,0,0)'); gS.addColorStop(1, 'rgba(0,0,0,.30)');
    cx.fillStyle = gS; jalurBadan(); cx.fill();
    /* kabin (kaca depan) */
    var lA = L - (bentuk === 'sport' ? 8 : 5), lT = L - (bentuk === 'sport' ? 13 : 10);
    var gA = cx.createLinearGradient(0, atap, 0, pinggang); gA.addColorStop(0, gs(30)); gA.addColorStop(1, gs(-6)); cx.fillStyle = gA; cx.beginPath(); cx.moveTo(-lA, pinggang); cx.lineTo(-lT, atap + 2); cx.quadraticCurveTo(0, atap - 1.5, lT, atap + 2); cx.lineTo(lA, pinggang); cx.closePath(); cx.fill();
    var gK = cx.createLinearGradient(0, atap, 0, pinggang); gK.addColorStop(0, '#0f172a'); gK.addColorStop(0.55, '#1e3a5f'); gK.addColorStop(1, '#334e6e');
    cx.fillStyle = gK; cx.beginPath(); cx.moveTo(-lA + 2.2, pinggang - 1.2); cx.lineTo(-lT + 2, atap + 4); cx.quadraticCurveTo(0, atap + 1.8, lT - 2, atap + 4); cx.lineTo(lA - 2.2, pinggang - 1.2); cx.closePath(); cx.fill();
    /* kilap kaca */
    cx.fillStyle = 'rgba(255,255,255,.16)'; cx.beginPath(); cx.moveTo(lT - 7, atap + 4.5); cx.lineTo(lT - 3, atap + 4.5); cx.lineTo(lA - 9, pinggang - 1.5); cx.lineTo(lA - 13, pinggang - 1.5); cx.closePath(); cx.fill();
    /* sopir (setir kanan: tampak di sisi kiri penonton) */
    if (!opt || opt.adaSupir !== false) {
      var yKp = atap + (pinggang - atap) * 0.5;
      cx.fillStyle = 'rgba(15,23,42,.55)'; cx.beginPath(); cx.ellipse(-7, pinggang - 1, 6.5, 4, 0, Math.PI, 0); cx.fill();
      bulat(-7, yKp, 3.6, '#e2b48c'); cx.fillStyle = (opt && opt.tampilan && opt.tampilan.warnaRambut) || '#1f1309'; cx.beginPath(); cx.arc(-7, yKp - 0.8, 3.8, Math.PI * 1.05, Math.PI * 1.95); cx.fill();
      if (opt && opt.adaPenumpang) bulat(7, yKp + 0.5, 3.3, '#d6a77f');
    }
    /* spion */
    kotakBulat(-L - 3.5, pinggang - 4, 4.5, 3.4, 1.2, gs(-20)); kotakBulat(L - 1, pinggang - 4, 4.5, 3.4, 1.2, gs(-20));
    /* gril, logo, lampu, plat */
    kotakBulat(-9, pinggang + 6, 18, 5.5, 1.5, '#111827'); kotak(-8, pinggang + 7.6, 16, 0.8, '#374151'); kotak(-8, pinggang + 9.4, 16, 0.8, '#374151');
    bulat(0, pinggang + 8.7, 1.2, '#cbd5e1');
    var cL = lampu ? '#fffbe6' : '#e5e7eb';
    kotakBulat(-L + 2.5, pinggang + 5, 9, 4.2, 1.8, cL); kotakBulat(L - 11.5, pinggang + 5, 9, 4.2, 1.8, cL);
    kotak(-L + 3.5, pinggang + 6, 3.5, 2.2, lampu ? '#fde68a' : '#94a3b8'); kotak(L - 7, pinggang + 6, 3.5, 2.2, lampu ? '#fde68a' : '#94a3b8');
    kotakBulat(-L + 1.5, -4, 2 * L - 3, 4.5, 1.8, gs(-64));
    kotakBulat(-6.5, -3.6, 13, 3.6, 0.8, '#f8fafc'); kotak(-5.8, -2.9, 11.6, 0.4, '#111827');
    if (lampu) {
      [-L + 7, L - 7].forEach(function (xl) { var gl = cx.createRadialGradient(xl, pinggang + 7, 1, xl, pinggang + 7, 16); gl.addColorStop(0, 'rgba(255,250,210,.85)'); gl.addColorStop(1, 'rgba(255,250,210,0)'); cx.fillStyle = gl; cx.beginPath(); cx.arc(xl, pinggang + 7, 16, 0, Math.PI * 2); cx.fill(); });
    }
  }
  /* P487: mobil memutar (tampak samping -> depan -> samping lain). th: 0 = menghadap kanan, PI/2 = menghadap kamera, PI = menghadap kiri */
  function gambarMobilPutar(th, bentuk, id, roda, gp, opt) {
    var c = Math.cos(th), sn = Math.sin(th), Ls = 61, Ld = (bentuk === 'sport' ? 27 : (bentuk === 'hatch' ? 23 : 25)) + 1.5;
    var wS = 2 * Ls * Math.abs(c), wD = 2 * Ld * sn, tot = wS + wD, kiriS = c < 0;
    var lampu = (gp || 0) > 0.2;
    if (c >= 0) { /* sisi kiri badan + muka di kanan */
      if (wS > 1) { cx.save(); cx.translate(-tot / 2 + wS / 2, 0); cx.scale(Math.max(0.02, Math.abs(c)), 1); gambarMobil(0, 0, bentuk, id, false, roda, gp, false, opt); cx.restore(); }
      if (wD > 1) { cx.save(); cx.translate(tot / 2 - wD / 2, 0); cx.scale(Math.max(0.02, sn), 1); gambarMobilDepan(bentuk, id, lampu, opt); cx.restore(); }
    } else { /* muka di kiri + sisi kanan badan */
      if (wD > 1) { cx.save(); cx.translate(-tot / 2 + wD / 2, 0); cx.scale(Math.max(0.02, sn), 1); gambarMobilDepan(bentuk, id, lampu, opt); cx.restore(); }
      if (wS > 1) { cx.save(); cx.translate(tot / 2 - wS / 2, 0); cx.scale(Math.max(0.02, Math.abs(c)), 1); gambarMobil(0, 0, bentuk, id, kiriS, roda, gp, false, opt); cx.restore(); }
    }
    return { depan: c >= 0 ? tot / 2 : -tot / 2 };
  }
  function svgMotor(id, warnaKustom) {
    if (g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN.htmlPreview) {
      return g.KK_MOTOR_DESAIN.htmlPreview(id, warnaKustom);
    }
    return '';
  }
  /* Preview HD Mobil (P80: Foto-Sprite PNG Asli + Blueprint Bezier Spesifik 58 Model) untuk Dealer, Agen Bekas, & Garasi */
  function svgMobil(id, bentuk, warnaKustom) {
    if (g.KK_MOBIL_DESAIN && g.KK_MOBIL_DESAIN.htmlPreview) {
      return g.KK_MOBIL_DESAIN.htmlPreview(id, bentuk, warnaKustom);
    }
    var bid = String(id || '').replace(/-bekas$/, '');
    var prof = profilMobilDari(bid, bentuk);
    var w = warnaKustom || WARNA_MOBIL[bid] || '#cbd5e1';
    var wHi = geserHex(w, 42), wLo = geserHex(w, -46);
    var uid = 'cm_' + bid + '_' + prof;
    var body = '', glass = '', extra = '', rxA = 34, rxB = 106, rW = 11.5;
    if (prof === 'micro') {
      body = 'M36,56 L35,38 L40,22 L82,22 L98,38 L105,42 L105,56 Z';
      glass = 'M43,37 L46,25 L80,25 L93,37 Z'; rxA = 48; rxB = 92; rW = 9;
    } else if (prof === 'hatch') {
      body = 'M22,56 L21,42 L31,23 L80,23 L98,38 L118,43 L119,56 Z';
      glass = 'M30,38 L36,26 L78,26 L93,38 Z'; rxA = 39; rxB = 101;
    } else if (prof === 'sport') {
      body = 'M13,57 L12,46 L26,38 L52,29 L80,30 L102,42 L126,48 L128,57 Z';
      glass = 'M34,40 L54,32 L78,32.5 L96,41 Z';
      extra = '<rect x="11" y="34" width="13" height="3" fill="#0f172a"/><rect x="15" y="37" width="3" height="5" fill="#0f172a"/>';
    } else if (prof === 'sedan') {
      body = 'M13,56 L12,43 L32,39 L48,26 L82,26 L100,39 L126,44 L128,56 Z';
      glass = 'M37,39 L50,28.5 L80,28.5 L95,39 Z';
    } else if (prof === 'boxy4x4') {
      body = 'M16,53 L15,14 L86,14 L94,33 L125,35 L127,53 Z';
      glass = 'M21,33 L21,18 L83,18 L90,33 Z';
      extra = '<rect x="7" y="25" width="9" height="20" rx="3" fill="#111827"/>'; rW = 12.8;
    } else if (prof === 'luxvan') {
      body = 'M11,56 L10,11 L98,11 L118,34 L130,38 L131,56 Z';
      glass = 'M17,34 L17,15 L95,15 L114,34 Z';
      extra = '<rect x="126" y="38" width="5" height="16" fill="#e2c87d"/><rect x="12" y="35" width="114" height="2" fill="#e2c87d"/>';
    } else if (prof === 'staria') {
      body = 'M11,56 L10,13 L86,13 L124,35 L131,44 L131,56 Z';
      glass = 'M17,34 L17,17 L84,17 L114,34 Z';
      extra = '<rect x="119" y="38" width="11" height="2.5" fill="#e0f2fe"/>';
    } else if (prof === 'vancom') {
      body = 'M10,56 L9,12 L108,12 L125,36 L130,40 L130,56 Z';
      glass = 'M17,34 L17,16 L104,16 L120,34 Z';
    } else if (prof === 'bigsuv') {
      body = 'M11,53 L10,33 L21,14 L84,14 L100,32 L129,36 L131,53 Z';
      glass = 'M22,34 L28,18 L82,18 L97,34 Z';
      extra = '<rect x="28" y="11" width="52" height="2.5" fill="#334155"/>'; rW = 12.8;
    } else if (prof === 'csuv') {
      body = 'M15,54 L14,37 L26,18 L82,18 L99,35 L125,40 L126,54 Z';
      glass = 'M24,35 L30,22 L80,22 L95,35 Z';
      extra = '<rect x="30" y="15" width="48" height="2.2" fill="#334155"/>';
    } else if (prof === 'innova') {
      body = 'M13,56 L12,37 L22,17 L84,17 L103,35 L127,41 L129,56 Z';
      glass = 'M22,35 L28,21 L82,21 L98,35 Z';
    } else if (prof === 'pikap') {
      body = 'M12,56 L12,38 L84,38 L84,18 L114,18 L124,38 L127,56 Z';
      glass = 'M89,38 L89,22 L112,22 L120,38 Z';
    } else if (prof === 'pikapdc') {
      body = 'M10,53 L10,35 L66,35 L70,15 L98,15 L112,34 L130,38 L131,53 Z';
      glass = 'M74,33 L76,19 L96,19 L107,33 Z'; rW = 12.6;
    } else {
      body = 'M15,56 L14,39 L24,20 L86,20 L104,37 L125,42 L126,56 Z';
      glass = 'M23,36 L29,24 L83,24 L98,36 Z';
    }
    return '<svg viewBox="0 0 140 72" width="100%" height="58" style="display:block;margin:2px auto 4px">' +
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + wHi + '"/><stop offset="45%" stop-color="' + w + '"/><stop offset="100%" stop-color="' + wLo + '"/></linearGradient></defs>' +
      '<ellipse cx="70" cy="63" rx="56" ry="5" fill="rgba(0,0,0,0.22)"/>' +
      '<path d="' + body + '" fill="url(#' + uid + ')" stroke="rgba(15,23,42,0.35)" stroke-width="1"/>' +
      '<path d="' + glass + '" fill="#1e293b"/>' +
      '<path d="M52,24 L60,24 L54,36 L46,36 Z" fill="rgba(255,255,255,0.24)"/>' + extra +
      '<circle cx="' + rxA + '" cy="54" r="' + rW + '" fill="#0f172a"/><circle cx="' + rxA + '" cy="54" r="' + (rW * 0.58).toFixed(1) + '" fill="#cbd5e1"/><circle cx="' + rxA + '" cy="54" r="2.2" fill="#f8fafc"/>' +
      '<circle cx="' + rxB + '" cy="54" r="' + rW + '" fill="#0f172a"/><circle cx="' + rxB + '" cy="54" r="' + (rW * 0.58).toFixed(1) + '" fill="#cbd5e1"/><circle cx="' + rxB + '" cy="54" r="2.2" fill="#f8fafc"/>' +
      '</svg>';
  }
  /* adegan jalan raya saat mengantar order ojol */
  function gambarLatarAwal(s, t) {
    var m = s.menit % 1440, jalan = H * 0.62, dasarRuko = jalan - 60, lebar = W + 44, geser = (t * 0.02) % lebar, gp = gelap(m);
    gambarLangit(m, t, s);
    cx.save(); cx.translate(-geser, 0); gambarRuko(m, dasarRuko); cx.translate(lebar, 0); gambarRuko(m, dasarRuko); cx.restore();
    kotak(0, dasarRuko, W, jalan - dasarRuko, 'rgba(185,178,166,.55)');
    kotak(0, jalan, W, H - jalan, 'rgba(68,72,78,.8)');
    var g3 = (t * 0.1) % 70; cx.fillStyle = '#e9e4d4'; for (var x1 = -70; x1 < W + 70; x1 += 70) cx.fillRect(x1 - g3, jalan + 64, 34, 3);
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.35).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
  }
  /* P274: Profil visual khas ibukota & tiap ibukota provinsi agar animasi kota tidak flat/monoton */
  function profilKotaVisual(s) {
    var raw = String((s && (s.wilayahId || s.kota)) || '').toLowerCase();
    var prov = String((s && s.provId) || '').toLowerCase();
    var tier = (s && s.tierWilayah) || 'kota';
    var su = infoSuasanaDunia(s), neg = su.neg, sd = su.seedKota;
    if (tier === 'desa') return { id: 'desa', label: 'Desa', padat: 0.45, maxPejalan: 3, metro: false, neg: neg, iklim: su.iklim, seed: sd };
    /* P614: Profil kota khas per negara dunia (bukan template Jakarta!) */
    if (neg === 'de') return { id: 'eropa_jerman', label: 'Jerman', padat: 1.65, maxPejalan: 8, metro: true, neg: neg, iklim: 'eropa', seed: sd };
    if (neg === 'fr') return { id: 'eropa_prancis', label: 'Prancis', padat: 1.7, maxPejalan: 9, metro: true, neg: neg, iklim: 'eropa', seed: sd };
    if (neg === 'gb' || neg === 'uk' || neg === 'ie') return { id: 'eropa_inggris', label: 'Inggris', padat: 1.75, maxPejalan: 9, metro: true, neg: neg, iklim: 'eropa', seed: sd };
    if (neg === 'it' || neg === 'va' || neg === 'sm') return { id: 'eropa_italia', label: 'Italia', padat: 1.55, maxPejalan: 8, metro: false, neg: neg, iklim: 'eropa', seed: sd };
    if (neg === 'tr') return { id: 'eropa_turki', label: 'Turki', padat: 1.65, maxPejalan: 9, metro: true, neg: neg, iklim: 'eropa', seed: sd };
    if (/^(ch|at|li|no|se|fi|is)$/.test(neg)) return { id: 'eropa_alpen', label: 'Eropa Utara/Alpen', padat: 1.35, maxPejalan: 7, metro: false, neg: neg, iklim: 'eropa', seed: sd };
    if (su.iklim === 'eropa') return { id: 'eropa_umum', label: 'Eropa', padat: 1.45, maxPejalan: 7, metro: false, neg: neg, iklim: 'eropa', seed: sd };
    if (neg === 'jp') return { id: 'jepang', label: 'Jepang', padat: 2.0, maxPejalan: 10, metro: true, neg: neg, iklim: 'asia_timur', seed: sd };
    if (neg === 'kr') return { id: 'korea', label: 'Korea Selatan', padat: 1.95, maxPejalan: 10, metro: true, neg: neg, iklim: 'asia_timur', seed: sd };
    if (/^(cn|tw|hk|mo)$/.test(neg)) return { id: 'tiongkok', label: 'Asia Timur', padat: 2.05, maxPejalan: 10, metro: true, neg: neg, iklim: 'asia_timur', seed: sd };
    if (su.iklim === 'gurun') return { id: 'timur_tengah', label: 'Timur Tengah / Afrika Utara', padat: 1.6, maxPejalan: 7, metro: true, neg: neg, iklim: 'gurun', seed: sd };
    if (neg === 'za') return { id: 'afrika_capetown', label: 'Afrika Selatan', padat: 1.6, maxPejalan: 8, metro: true, neg: neg, iklim: 'afrika', seed: sd };
    if (su.iklim === 'afrika') return { id: 'afrika_umum', label: 'Afrika', padat: 1.45, maxPejalan: 8, metro: false, neg: neg, iklim: 'afrika', seed: sd };
    if (neg === 'us' || neg === 'ca') return { id: 'amerika_utara', label: neg === 'us' ? 'Amerika Serikat' : 'Kanada', padat: 1.85, maxPejalan: 9, metro: true, neg: neg, iklim: 'amerika', seed: sd };
    if (neg === 'au' || neg === 'nz') return { id: 'oseania_anz', label: neg === 'au' ? 'Australia' : 'Selandia Baru', padat: 1.75, maxPejalan: 8, metro: true, neg: neg, iklim: 'amerika', seed: sd };
    if (su.iklim === 'amerika') return { id: 'amerika_selatan_s', label: 'Amerika Selatan', padat: 1.65, maxPejalan: 8, metro: true, neg: neg, iklim: 'amerika', seed: sd };
    if (su.iklim === 'latam') return { id: 'amerika_latin', label: 'Amerika Latin & Karibia', padat: 1.65, maxPejalan: 9, metro: /^(mx|br|co|pe|pa|do)$/.test(neg), neg: neg, iklim: 'latam', seed: sd };
    if (su.iklim === 'india') return { id: 'india', label: 'Asia Selatan', padat: 1.9, maxPejalan: 10, metro: true, neg: neg, iklim: 'india', seed: sd };
    if (/^(th|kh|la|mm)$/.test(neg)) return { id: 'thailand', label: 'Indochina', padat: 1.65, maxPejalan: 9, metro: true, neg: neg, iklim: 'asean', seed: sd };
    if (neg === 'vn' || neg === 'ph') return { id: 'vietnam', label: 'ASEAN', padat: 1.75, maxPejalan: 9, metro: true, neg: neg, iklim: 'asean', seed: sd };
    if (raw.indexOf('jakarta') >= 0 || prov.indexOf('jakarta') >= 0 || prov === 'dki' || raw === 'kep_seribu') {
      return { id: 'jakarta', label: 'DKI Jakarta', padat: 2.25, maxPejalan: 11, metro: true, neg: 'id', iklim: 'asean', seed: sd };
    }
    if (raw.indexOf('singapura') >= 0 || raw === 'sg' || prov === 'singapura') {
      return { id: 'singapura', label: 'Singapura', padat: 2.0, maxPejalan: 10, metro: true };
    }
    if (raw.indexOf('malaysia') >= 0 || raw.indexOf('kuala_lumpur') >= 0 || prov === 'malaysia') {
      return { id: 'malaysia', label: 'Kuala Lumpur', padat: 1.85, maxPejalan: 9, metro: true };
    }
    if (raw.indexOf('brunei') >= 0 || raw.indexOf('bandar_seri') >= 0 || prov === 'brunei') {
      return { id: 'brunei', label: 'Brunei', padat: 1.2, maxPejalan: 6, metro: false };
    }
    if (raw.indexOf('surabaya') >= 0 || raw.indexOf('sidoarjo') >= 0 || raw.indexOf('gresik') >= 0 || (prov === 'jatim' && tier !== 'desa')) {
      return { id: 'surabaya', label: 'Surabaya / Jatim', padat: 1.75, maxPejalan: 9, metro: true };
    }
    if (raw.indexOf('bandung') >= 0 || raw.indexOf('cimahi') >= 0 || raw.indexOf('bekasi') >= 0 || raw.indexOf('depok') >= 0 || raw.indexOf('bogor') >= 0 || (prov === 'jabar' && tier !== 'desa')) {
      return { id: 'bandung', label: 'Jawa Barat', padat: 1.6, maxPejalan: 8, metro: true };
    }
    if (raw.indexOf('semarang') >= 0 || raw.indexOf('surakarta') >= 0 || raw.indexOf('solo') >= 0 || (prov === 'jateng' && tier !== 'desa')) {
      return { id: 'semarang', label: 'Jawa Tengah', padat: 1.45, maxPejalan: 8, metro: false };
    }
    if (raw.indexOf('yogyakarta') >= 0 || raw.indexOf('jogja') >= 0 || raw.indexOf('sleman') >= 0 || raw.indexOf('bantul') >= 0 || prov === 'diy') {
      return { id: 'yogyakarta', label: 'Yogyakarta', padat: 1.45, maxPejalan: 8, metro: false };
    }
    if (raw.indexOf('serang') >= 0 || raw.indexOf('tangerang') >= 0 || raw.indexOf('cilegon') >= 0 || prov === 'banten') {
      return { id: 'serang', label: 'Banten', padat: 1.55, maxPejalan: 8, metro: true };
    }
    if (raw.indexOf('denpasar') >= 0 || raw.indexOf('badung') >= 0 || raw.indexOf('gianyar') >= 0 || raw.indexOf('tabanan') >= 0 || raw.indexOf('klungkung') >= 0 || raw.indexOf('bangli') >= 0 || raw.indexOf('karangasem') >= 0 || raw.indexOf('buleleng') >= 0 || raw.indexOf('jembrana') >= 0 || prov === 'bali') {
      return { id: 'bali', label: 'Pulau Dewata Bali', padat: 1.5, maxPejalan: 9, metro: false };
    }
    if (raw.indexOf('pontianak') >= 0 || raw.indexOf('singkawang') >= 0) {
      return { id: 'pontianak', label: 'Pontianak', padat: 1.35, maxPejalan: 7, metro: false };
    }
    if (raw.indexOf('samarinda') >= 0 || raw.indexOf('balikpapan') >= 0 || raw.indexOf('banjarmasin') >= 0 || raw.indexOf('palangkaraya') >= 0 || raw.indexOf('tanjung_selor') >= 0 || raw.indexOf('ikn') >= 0) {
      return { id: 'kalimantan_ibukota', label: 'Ibukota Kalimantan', padat: 1.3, maxPejalan: 7, metro: false };
    }
    if (tier === 'desa') return { id: 'desa', label: 'Desa', padat: 0.45, maxPejalan: 3, metro: false };
    if (tier === 'kabupaten') return { id: 'kabupaten', label: 'Kabupaten', padat: 0.8, maxPejalan: 5, metro: false };
    return { id: 'kota_umum', label: 'Kota', padat: 1.15, maxPejalan: 6, metro: false };
  }

  /* Gambar gedung pencakar langit realistis (sprite foto + aksen spire/LED) menyatu dengan atmosfer cakrawala */
  function gedungTinggiKhas(x, dasar, w, h, warna, gp, t, gaya) {
    var malam = gp > 0.35;
    var isGold = warna && /b48a|c278|9a5b|d977|eab3/i.test(warna);
    var isGlass = gaya === 'led' || gaya === 'spire' || (warna && /3341|3b51|0ea5|4755/i.test(warna));
    var idSk = isGold ? 'gedung_timteng_kaca' : isGlass ? 'gedung_kantor_kaca' : 'gedung_kota';
    var dwSk = Math.max(w * 1.45, Math.min(w * 2.15, h * 0.48));
    var dxSk = x + (w - dwSk) * 0.5;
    if (gambarSpriteLingkungan(idSk, dxSk, dasar, dwSk, h, gp, { depth: 'far', noShadow: true, alpha: malam ? 0.80 : 0.72 })) {
      if (gaya === 'spire') {
        kotak(x + w * 0.5 - 0.9, dasar - h - 22, 1.8, 22, malam ? '#475569' : '#94a3b8');
        if (Math.sin((t || 0) / 420 + x) > -0.2) bulat(x + w * 0.5, dasar - h - 23, 1.8, '#ef4444');
      } else if (gaya === 'led' && malam) {
        cx.save();
        cx.fillStyle = 'rgba(56,189,248,0.20)';
        cx.fillRect(dxSk + 4, dasar - h + 4, Math.max(8, dwSk - 8), 10);
        cx.restore();
      }
      return;
    }
    var gr = cx.createLinearGradient(x, dasar - h, x + w, dasar);
    gr.addColorStop(0, malam ? geserHex(warna, -34) : warna);
    gr.addColorStop(1, malam ? geserHex(warna, -54) : geserHex(warna, -24));
    cx.fillStyle = gr;
    cx.fillRect(x, dasar - h, w, h);
    cx.fillStyle = 'rgba(15,23,42,0.22)';
    cx.fillRect(x + w - Math.max(3, w * 0.16), dasar - h, Math.max(3, w * 0.16), h);
    if (gaya === 'spire') {
      kotak(x + w * 0.2, dasar - h - 10, w * 0.6, 10, malam ? '#1e293b' : geserHex(warna, -15));
      kotak(x + w * 0.5 - 1, dasar - h - 28, 2, 18, '#64748b');
      if (Math.sin((t || 0) / 420 + x) > -0.2) bulat(x + w * 0.5, dasar - h - 29, 1.8, '#ef4444');
    } else if (gaya === 'miring') {
      poli([x, dasar - h, x + w, dasar - h - 14, x + w, dasar - h], malam ? '#1e293b' : geserHex(warna, -10));
    } else if (gaya === 'led') {
      kotak(x + 2, dasar - h + 6, w - 4, 14, malam ? '#0ea5e9' : '#0284c7');
      if (malam) {
        cx.fillStyle = 'rgba(56,189,248,0.22)';
        cx.fillRect(x - 4, dasar - h + 2, w + 8, 22);
      }
    }
    cx.fillStyle = malam ? 'rgba(254,240,138,0.68)' : 'rgba(224,242,254,0.34)';
    var wyStart = dasar - h + (gaya === 'led' ? 24 : 8);
    for (var wy = wyStart; wy < dasar - 14; wy += 9) {
      if (malam && acak(wy * 0.7 + x) < 0.25) continue;
      cx.fillRect(x + 3, wy, Math.max(2, w - 8), 3.2);
    }
  }

  /* P274: Skyline & Landmark Khas Tiap Ibukota Provinsi */
  function gambarSkylineKotaKhas(prof, m, dasar, t, offX) {
    if (!prof || prof.id === 'desa' || prof.id === 'kabupaten') return;
    var gp = gelap(m), malam = gp > 0.35, off = offX || 0;
    var id = prof.id;
    cx.save();
    if (id === 'jakarta') {
      /* 1. Lapisan belakang gedung pencakar langit SCBD / Sudirman-Thamrin sangat padat */
      var bgTowers = [
        [4, 28, 138, '#64748b', 'spire'], [30, 34, 178, '#475569', 'miring'], [62, 26, 152, '#5b6b7d', ''],
        [86, 36, 198, '#3b5169', 'spire'], [120, 30, 162, '#64748b', 'led'], [182, 34, 188, '#475569', 'spire'],
        [214, 28, 156, '#52657a', 'miring'], [240, 38, 206, '#334155', 'spire'], [276, 32, 168, '#5a6b7c', 'led'],
        [306, 30, 148, '#64748b', ''], [332, 34, 174, '#475569', 'miring']
      ];
      for (var ji = 0; ji < bgTowers.length; ji++) {
        var bt = bgTowers[ji];
        var bx = ((bt[0] - off * 0.14) % (W + 40) + (W + 40)) % (W + 40) - 20;
        gedungTinggiKhas(bx, dasar, bt[1], bt[2], bt[3], gp, t, bt[4]);
      }
      /* 2. Ikon Monas megah di tengah cakrawala Jakarta */
      var mx = ((156 - off * 0.08) % (W + 60) + (W + 60)) % (W + 60) - 20;
      ikonKota('jakarta', mx, dasar - 18, 1.08, gp);
      if (malam) {
        var grMon = cx.createRadialGradient(mx, dasar - 170, 2, mx, dasar - 170, 34);
        grMon.addColorStop(0, 'rgba(251,191,36,0.52)'); grMon.addColorStop(1, 'rgba(251,191,36,0)');
        cx.fillStyle = grMon; cx.beginPath(); cx.arc(mx, dasar - 170, 34, 0, Math.PI * 2); cx.fill();
      }
      /* 3. Jalur layang MRT / LRT Jakarta + kereta meluncur halus */
      var yMrt = dasar - 96;
      kotak(0, yMrt, W, 6, malam ? '#1e293b' : '#64748b');
      kotak(0, yMrt + 5, W, 2.5, 'rgba(15,23,42,0.35)');
      for (var tp = 18; tp < W; tp += 64) {
        kotak(tp, yMrt + 6, 7, 46, malam ? '#1f2937' : '#7b8794');
      }
      var txMrt = (((t || 0) * 0.055) % (W + 170)) - 130;
      kotakBulat(txMrt, yMrt - 9, 112, 9, 3, '#f8fafc');
      kotak(txMrt + 2, yMrt - 4, 108, 2.2, '#0284c7');
      for (var jm = 0; jm < 8; jm++) kotak(txMrt + 7 + jm * 13, yMrt - 7.5, 8, 3, malam ? '#fde047' : '#38bdf8');
      if (malam) {
        var grHead = cx.createLinearGradient(txMrt + 112, yMrt - 5, txMrt + 144, yMrt - 5);
        grHead.addColorStop(0, 'rgba(254,240,138,0.55)'); grHead.addColorStop(1, 'rgba(254,240,138,0)');
        cx.fillStyle = grHead; cx.fillRect(txMrt + 112, yMrt - 9, 32, 8);
      }
    } else if (id === 'bandung') {
      /* Pegunungan Bandung Utara (Tangkuban Parahu) + Gedung Sate + gedung sejuk Art Deco */
      bukitLatar(dasar - 36, 98, malam ? '#1e2f3d' : '#5f8a8b', off * 0.06, 110, 2);
      bukitLatar(dasar - 18, 62, malam ? '#1c382c' : '#4d8263', off * 0.12, 78, 5);
      gedungTinggiKhas(24, dasar - 10, 30, 102, '#7c8b99', gp, t, '');
      gedungTinggiKhas(298, dasar - 10, 32, 112, '#6b7e91', gp, t, 'miring');
      ikonKota('bandung', 178, dasar - 14, 1.15, gp);
    } else if (id === 'semarang') {
      /* Lawang Sewu ikonik + siluet gedung bisnis Simpang Lima & Menara MAJT */
      bukitLatar(dasar - 16, 48, malam ? '#213142' : '#7a95a8', off * 0.08, 100, 3);
      gedungTinggiKhas(18, dasar - 8, 32, 118, '#64748b', gp, t, 'spire');
      gedungTinggiKhas(296, dasar - 8, 34, 128, '#53687e', gp, t, '');
      ikonKota('semarang', 176, dasar - 12, 1.15, gp);
    } else if (id === 'yogyakarta') {
      /* Gunung Merapi berasap tipis di kejauhan + Tugu Jogja Golong Gilig + atap Joglo */
      poli([20, dasar - 12, 118, dasar - 134, 134, dasar - 138, 152, dasar - 132, 248, dasar - 12], malam ? '#243447' : '#6f8ea1');
      bulat(134, dasar - 148 + Math.sin((t || 0) / 1400) * 3, 10, 'rgba(241,245,249,0.55)');
      bulat(146, dasar - 158 + Math.cos((t || 0) / 1600) * 3, 13, 'rgba(241,245,249,0.35)');
      ikonKota('yogyakarta', 268, dasar - 12, 1.05, gp);
      /* Siluet pendopo Joglo */
      kotak(42, dasar - 46, 56, 28, '#8d5d3b');
      poli([32, dasar - 46, 70, dasar - 78, 108, dasar - 46], '#6e3a24');
    } else if (id === 'surabaya') {
      /* Jembatan Suramadu di cakrawala + Tugu Pahlawan + gedung pencakar langit Tunjungan */
      cx.strokeStyle = malam ? '#94a3b8' : '#cbd5e1'; cx.lineWidth = 1.6;
      kotak(18, dasar - 52, 136, 4, malam ? '#334155' : '#94a3b8');
      [54, 118].forEach(function (pxS) {
        kotak(pxS - 3, dasar - 112, 6, 64, malam ? '#475569' : '#e2e8f0');
        cx.beginPath();
        cx.moveTo(pxS, dasar - 108); cx.lineTo(pxS - 32, dasar - 52);
        cx.moveTo(pxS, dasar - 108); cx.lineTo(pxS + 32, dasar - 52);
        cx.stroke();
      });
      gedungTinggiKhas(244, dasar - 8, 34, 156, '#475569', gp, t, 'spire');
      gedungTinggiKhas(282, dasar - 8, 32, 136, '#5b6c80', gp, t, 'led');
      gedungTinggiKhas(318, dasar - 8, 34, 168, '#334155', gp, t, 'miring');
      ikonKota('surabaya', 194, dasar - 10, 1.02, gp);
    } else if (id === 'serang') {
      /* Menara Masjid Agung Banten putih khas + gedung modern Tangerang/Banten */
      gedungTinggiKhas(26, dasar - 8, 34, 138, '#53687e', gp, t, 'miring');
      gedungTinggiKhas(66, dasar - 8, 30, 118, '#64748b', gp, t, '');
      /* Menara Banten bertingkat */
      var bxM = 204;
      kotak(bxM - 16, dasar - 44, 32, 34, '#f1efe8');
      kotak(bxM - 11, dasar - 96, 22, 54, '#f8f6f0');
      kotak(bxM - 15, dasar - 102, 30, 6, '#e2dfd5');
      kotak(bxM - 8, dasar - 126, 16, 24, '#f8f6f0');
      poli([bxM - 12, dasar - 126, bxM, dasar - 144, bxM + 12, dasar - 126], '#b45309');
      gedungTinggiKhas(286, dasar - 8, 34, 132, '#475569', gp, t, 'spire');
    } else if (id === 'bali') {
      /* P281: Ciri Khas Bali — Gunung Agung, Gapura Candi Bentar, Pura Meru bertingkat & pohon kelapa pantai */
      poli([18, dasar - 10, 112, dasar - 132, 130, dasar - 136, 224, dasar - 10], malam ? '#1e2f3d' : '#5f8799');
      /* Gapura Candi Bentar kembar khas Bali di tengah */
      var gxB = 182;
      poli([gxB - 34, dasar - 10, gxB - 28, dasar - 92, gxB - 14, dasar - 92, gxB - 10, dasar - 10], malam ? '#4b3b34' : '#9c6644');
      poli([gxB + 10, dasar - 10, gxB + 14, dasar - 92, gxB + 28, dasar - 92, gxB + 34, dasar - 10], malam ? '#4b3b34' : '#9c6644');
      /* Pura Meru atap bertingkat di sisi kanan */
      var pxB = 278;
      kotak(pxB - 14, dasar - 34, 28, 24, '#7f5539');
      poli([pxB - 22, dasar - 34, pxB, dasar - 54, pxB + 22, dasar - 34], '#2b2d42');
      poli([pxB - 17, dasar - 50, pxB, dasar - 68, pxB + 17, dasar - 50], '#2b2d42');
      poli([pxB - 12, dasar - 64, pxB, dasar - 84, pxB + 12, dasar - 64], '#2b2d42');
      pohonSawit(54, dasar - 4, 0.95);
      pohonSawit(322, dasar - 4, 0.9);
    } else if (id === 'pontianak') {
      /* Tugu Khatulistiwa ikonik + Sungai Kapuas di kejauhan */
      bukitLatar(dasar - 14, 34, malam ? '#1e3a34' : '#588c75', off * 0.08, 95, 4);
      var pxK = 186;
      kotak(pxK - 22, dasar - 34, 44, 24, '#e5e0d5');
      kotak(pxK - 12, dasar - 96, 5, 64, '#cbd5e1');
      kotak(pxK + 7, dasar - 96, 5, 64, '#cbd5e1');
      cx.strokeStyle = '#d97706'; cx.lineWidth = 3;
      cx.beginPath(); cx.arc(pxK, dasar - 106, 16, 0, Math.PI * 2); cx.stroke();
      cx.beginPath(); cx.moveTo(pxK - 22, dasar - 106); cx.lineTo(pxK + 22, dasar - 106); cx.stroke();
      poli([pxK + 18, dasar - 110, pxK + 26, dasar - 106, pxK + 18, dasar - 102], '#f59e0b');
      gedungTinggiKhas(34, dasar - 8, 30, 96, '#64748b', gp, t, '');
      gedungTinggiKhas(292, dasar - 8, 32, 108, '#5b6c80', gp, t, '');
    } else if (id === 'kalimantan_ibukota') {
      /* Jembatan lengkung khas sungai besar Kalimantan (Mahakam/Kahayan/Barito) + gedung modern */
      cx.strokeStyle = malam ? '#94a3b8' : '#e2e8f0'; cx.lineWidth = 2.4;
      cx.beginPath(); cx.arc(178, dasar - 34, 72, Math.PI, 0); cx.stroke();
      kotak(94, dasar - 36, 168, 5, malam ? '#334155' : '#cbd5e1');
      gedungTinggiKhas(26, dasar - 8, 30, 108, '#5b6c80', gp, t, '');
      gedungTinggiKhas(298, dasar - 8, 32, 118, '#475569', gp, t, 'spire');
    } else if (id === 'singapura') {
      /* Marina Bay Sands 3 menara + skydeck + skyline super padat */
      gedungTinggiKhas(14, dasar - 8, 30, 174, '#334155', gp, t, 'spire');
      gedungTinggiKhas(48, dasar - 8, 32, 192, '#475569', gp, t, 'led');
      [148, 176, 204].forEach(function (mxS) { gedungTinggiKhas(mxS, dasar - 8, 22, 156, '#64748b', gp, t, ''); });
      kotakBulat(134, dasar - 172, 104, 11, 5, malam ? '#e2e8f0' : '#f8fafc');
      gedungTinggiKhas(272, dasar - 8, 34, 186, '#3b5169', gp, t, 'spire');
      gedungTinggiKhas(312, dasar - 8, 32, 164, '#475569', gp, t, 'miring');
    } else if (id === 'malaysia') {
      /* Menara Kembar Petronas + skybridge */
      gedungTinggiKhas(22, dasar - 8, 30, 152, '#475569', gp, t, '');
      [144, 192].forEach(function (pxP) {
        gedungTinggiKhas(pxP, dasar - 8, 26, 178, '#94a3b8', gp, t, 'spire');
      });
      kotak(170, dasar - 96, 22, 5, '#e2e8f0');
      gedungTinggiKhas(284, dasar - 8, 34, 162, '#334155', gp, t, 'led');
    } else if (id === 'brunei') {
      /* Kubah Emas Masjid Sultan Omar Ali Saifuddien */
      kotak(134, dasar - 56, 92, 46, '#f8fafc');
      kubah(180, dasar - 56, 28, '#eab308');
      kotak(122, dasar - 118, 10, 108, '#f1f5f9');
      kubah(127, dasar - 118, 7, '#eab308');
    } else if (id === 'eropa_jerman') {
      /* Fernsehturm Berlin + Brandenburg/Katedral Gotik + gedung klasik batu Jerman */
      var sdG = (prof.seed || 0) % 45;
      gedungTinggiKhas(16 + sdG * 0.4, dasar - 8, 34, 118 + (sdG % 22), '#64748b', gp, t, '');
      /* Fernsehturm TV Tower */
      var fx = 165 + (sdG % 36);
      kotak(fx - 3, dasar - 178, 6, 170, malam ? '#475569' : '#cbd5e1');
      bulat(fx, dasar - 148, 13, malam ? '#64748b' : '#e2e8f0');
      kotak(fx - 1, dasar - 210, 2, 34, '#94a3b8');
      if (Math.sin((t || 0) / 450) > 0) bulat(fx, dasar - 211, 2, '#ef4444');
      /* Katedral Gotik 2 menara runcing */
      var kxG = 285 - (sdG % 28);
      kotak(kxG, dasar - 82, 48, 74, malam ? '#334155' : '#94a3b8');
      poli([kxG + 2, dasar - 82, kxG + 10, dasar - 132, kxG + 18, dasar - 82], malam ? '#1e293b' : '#64748b');
      poli([kxG + 30, dasar - 82, kxG + 38, dasar - 132, kxG + 46, dasar - 82], malam ? '#1e293b' : '#64748b');
      gedungTinggiKhas(360, dasar - 8, 38, 132, '#475569', gp, t, 'miring');
    } else if (id === 'eropa_prancis') {
      /* Menara Eiffel + atap Haussmann */
      var ex = 195 + ((prof.seed || 0) % 30);
      cx.fillStyle = malam ? '#475569' : '#64748b';
      poli([ex - 30, dasar - 8, ex - 6, dasar - 160, ex + 6, dasar - 160, ex + 30, dasar - 8], malam ? '#334155' : '#64748b');
      kotak(ex - 1.5, dasar - 205, 3, 48, malam ? '#64748b' : '#94a3b8');
      kotak(ex - 20, dasar - 56, 40, 5, malam ? '#f59e0b' : '#94a3b8');
      kotak(ex - 12, dasar - 104, 24, 4, malam ? '#fbbf24' : '#94a3b8');
      if (malam) { bulat(ex, dasar - 205, 3, '#fde047'); }
      gedungTinggiKhas(36, dasar - 8, 42, 92, '#78716c', gp, t, '');
      gedungTinggiKhas(320, dasar - 8, 44, 108, '#64748b', gp, t, '');
    } else if (id === 'eropa_inggris') {
      /* Big Ben + London Eye + The Shard */
      var bx = 112 + ((prof.seed || 0) % 24);
      kotak(bx, dasar - 132, 20, 124, malam ? '#475569' : '#a8a29e');
      poli([bx - 2, dasar - 132, bx + 10, dasar - 168, bx + 22, dasar - 132], malam ? '#1e293b' : '#475569');
      bulat(bx + 10, dasar - 114, 6.5, '#fef3c7');
      /* London Eye */
      cx.strokeStyle = malam ? '#94a3b8' : '#cbd5e1'; cx.lineWidth = 2.2;
      cx.beginPath(); cx.arc(240, dasar - 82, 44, 0, Math.PI * 2); cx.stroke();
      poli([218, dasar - 8, 240, dasar - 82, 262, dasar - 8], 'rgba(148,163,184,0.35)');
      /* The Shard */
      poli([336, dasar - 8, 352, dasar - 196, 368, dasar - 8], malam ? '#334155' : '#93c5fd');
    } else if (id === 'eropa_italia') {
      /* Kubah Renaisans Duomo + Colosseum siluet */
      var ix = 160 + ((prof.seed || 0) % 30);
      kotak(ix - 34, dasar - 64, 68, 56, malam ? '#44403c' : '#d6d3d1');
      kubah(ix, dasar - 64, 30, malam ? '#7c2d12' : '#c2410c');
      kotak(ix - 4, dasar - 106, 8, 14, '#e7e5e4');
      /* Colosseum lengkung */
      kotak(276, dasar - 56, 86, 48, malam ? '#57534e' : '#d6b48c');
      cx.fillStyle = malam ? '#1e293b' : '#78716c';
      for (var ca = 0; ca < 6; ca++) kotakBulat(282 + ca * 13, dasar - 46, 8, 14, 4, cx.fillStyle);
    } else if (id === 'eropa_turki') {
      /* Kubah Masjid Utsmaniyah + 4 menara ramping */
      var txT = 185 + ((prof.seed || 0) % 24);
      kotak(txT - 44, dasar - 58, 88, 50, malam ? '#334155' : '#e2e8f0');
      kubah(txT, dasar - 58, 34, malam ? '#475569' : '#64748b');
      [-52, -38, 38, 52].forEach(function (dxM) {
        kotak(txT + dxM - 2, dasar - 128, 4, 120, malam ? '#475569' : '#cbd5e1');
        poli([txT + dxM - 3, dasar - 128, txT + dxM, dasar - 144, txT + dxM + 3, dasar - 128], '#334155');
      });
      gedungTinggiKhas(320, dasar - 8, 34, 142, '#475569', gp, t, 'spire');
    } else if (id === 'eropa_alpen' || id === 'eropa_umum') {
      /* P662: Gunung Alpen fotorealistis sudah digambar oleh gambarPanoramaGunungRegional; cukup menara katedral & gedung jauh Eropa */
      var cxE = 180 + ((prof.seed || 0) % 40);
      kotak(cxE, dasar - 76, 32, 68, malam ? '#334155' : '#a8a29e');
      poli([cxE + 4, dasar - 76, cxE + 16, dasar - 122, cxE + 28, dasar - 76], malam ? '#0f172a' : '#475569');
    } else if (id === 'jepang') {
      /* P662: Gunung Fuji fotorealistis sudah digambar di lapis belakang (hapus segitiga salju vektor lama yang mengambang di malam hari!) */
      var txJ = 128 + ((prof.seed || 0) % 28);
      poli([txJ - 22, dasar - 8, txJ - 4, dasar - 156, txJ + 4, dasar - 156, txJ + 22, dasar - 8], '#dc2626');
      kotak(txJ - 14, dasar - 78, 28, 12, '#f8fafc');
      kotak(txJ - 8, dasar - 126, 16, 10, '#f8fafc');
      kotak(txJ - 1.5, dasar - 188, 3, 34, '#f8fafc');
      gedungTinggiKhas(24, dasar - 8, 32, 148, '#475569', gp, t, 'led');
      gedungTinggiKhas(215, dasar - 8, 34, 164, '#334155', gp, t, 'spire');
    } else if (id === 'korea') {
      /* N Seoul Tower di bukit Namsan + Lotte World Tower meruncing */
      poli([40, dasar, 145, dasar - 72, 250, dasar], malam ? '#14532d' : '#4d7c59');
      kotak(142, dasar - 152, 6, 86, '#e2e8f0');
      kotak(134, dasar - 146, 22, 12, malam ? '#ec4899' : '#cbd5e1');
      kotak(144, dasar - 180, 2, 30, '#cbd5e1');
      /* Lotte World Tower */
      poli([304, dasar - 8, 320, dasar - 208, 336, dasar - 8], malam ? '#334155' : '#93c5fd');
      gedungTinggiKhas(230, dasar - 8, 32, 140, '#475569', gp, t, 'led');
    } else if (id === 'tiongkok') {
      /* Oriental Pearl / Taipei 101 bertingkat + megapolitan */
      var pxC = 175 + ((prof.seed || 0) % 28);
      kotak(pxC - 4, dasar - 178, 8, 170, '#94a3b8');
      bulat(pxC, dasar - 86, 14, '#ec4899');
      bulat(pxC, dasar - 142, 10, '#f472b6');
      kotak(pxC - 1.5, dasar - 206, 3, 30, '#e2e8f0');
      gedungTinggiKhas(48, dasar - 8, 36, 168, '#475569', gp, t, 'led');
      gedungTinggiKhas(285, dasar - 8, 38, 182, '#334155', gp, t, 'spire');
    } else if (id === 'timur_tengah') {
      /* Burj Khalifa + menara kaca emas-biru + kubah masjid gurun */
      var bxM = 195 + ((prof.seed || 0) % 26);
      poli([bxM - 24, dasar - 8, bxM - 12, dasar - 95, bxM - 6, dasar - 160, bxM, dasar - 222, bxM + 6, dasar - 160, bxM + 12, dasar - 95, bxM + 24, dasar - 8], malam ? '#334155' : '#cbd5e1');
      gedungTinggiKhas(58, dasar - 8, 34, 152, '#b48a4e', gp, t, 'miring');
      gedungTinggiKhas(110, dasar - 8, 30, 134, '#64748b', gp, t, 'spire');
      gedungTinggiKhas(284, dasar - 8, 36, 162, '#0ea5e9', gp, t, 'led');
      kotak(342, dasar - 46, 56, 38, malam ? '#475569' : '#f5e6c8');
      kubah(370, dasar - 46, 20, '#f8fafc');
    } else if (id === 'india') {
      /* Kubah marmer + gerbang sandstone + kota ramai */
      var ixN = 175 + ((prof.seed || 0) % 28);
      kotak(ixN - 38, dasar - 56, 76, 48, malam ? '#475569' : '#f5efe6');
      kubah(ixN, dasar - 56, 26, malam ? '#cbd5e1' : '#fffbeb');
      kotak(ixN - 46, dasar - 98, 6, 90, malam ? '#64748b' : '#f5efe6');
      kotak(ixN + 40, dasar - 98, 6, 90, malam ? '#64748b' : '#f5efe6');
      gedungTinggiKhas(42, dasar - 8, 34, 128, '#c27848', gp, t, '');
      gedungTinggiKhas(290, dasar - 8, 38, 146, '#9a5b3c', gp, t, 'spire');
    } else if (id === 'thailand' || id === 'vietnam') {
      /* Stupa emas Wat + menara modern Bangkok/Saigon */
      var wxT = 135 + ((prof.seed || 0) % 30);
      poli([wxT - 20, dasar - 8, wxT, dasar - 118, wxT + 20, dasar - 8], '#eab308');
      kotak(wxT - 14, dasar - 48, 28, 6, '#ca8a04');
      gedungTinggiKhas(230, dasar - 8, 36, 168, '#475569', gp, t, 'led');
      gedungTinggiKhas(310, dasar - 8, 32, 142, '#334155', gp, t, 'spire');
    }
    /* P701: Perspektif udara (aerial perspective) pada skyline jauh agar menyatu halus dengan kabut langit */
    var fgSkRgb = _atmSmooth.init ? rgbStr3(_atmSmooth.fgRgb) : (malam ? '15,23,42' : '216,230,244');
    var grKab = cx.createLinearGradient(0, dasar - 175, 0, dasar);
    grKab.addColorStop(0, 'rgba(' + fgSkRgb + ',' + (malam ? '0.18' : '0.26') + ')');
    grKab.addColorStop(0.55, 'rgba(' + fgSkRgb + ',' + (malam ? '0.32' : '0.36') + ')');
    grKab.addColorStop(1, 'rgba(' + fgSkRgb + ',' + (malam ? '0.58' : '0.56') + ')');
    cx.fillStyle = grKab; cx.fillRect(0, dasar - 175, W, 175);
    cx.restore();
  }

  /* P614 (Tahap 8): Pemandangan Desa Khas Tiap Negara/Iklim + Bangunan Kota Regional Anti-Template */
  function gambarDesaRegional(dasar, gp, offX, su) {
    var malam = gp > 0.4, off = offX || 0, sd = (su && su.seedKota) || 0;
    var iklim = (su && su.iklim) || 'asean';
    var salju = !!(su && su.saljuLapis);
    var gugur = !!(su && su.musimKode === 'gugur');
    var semi = !!(su && su.musimKode === 'semi');
    cx.save();
    if (iklim === 'eropa') {
      /* Pegunungan Alpen realistis + Chalet Bavaria / rumah desa Eropa */
      gambarPanoramaGunungRegional(dasar - 14, gp, su, off);
      kotak(0, dasar - 24, W + 80, 28, salju ? (malam ? '#94a3b8' : '#f1f5f9') : gugur ? (malam ? '#3f2e1e' : '#a16207') : (malam ? '#1e3a24' : '#65a30d'));
      var spanD = Math.ceil((W + 180) / 118) * 118, nD = Math.round(spanD / 118);
      for (var dE = 0; dE < nD; dE++) {
        var rxE = pmod(dE * 118 - off * 0.48, spanD) - 70;
        var tipeE = (dE + sd) % 4;
        if (!gambarSpriteLingkungan('desa_eropa', rxE, dasar, 76, 62 + (tipeE % 2) * 10, gp, { fitAspect: true, flipX: tipeE % 2 === 1 })) {
          var rhE = 40 + (tipeE % 2) * 8;
          kotak(rxE, dasar - rhE, 58, rhE, malam ? '#57534e' : '#f5f5f4');
          poli([rxE - 6, dasar - rhE, rxE + 29, dasar - rhE - 28, rxE + 64, dasar - rhE], salju ? '#f8fafc' : '#7c2d12');
        }
        pohonKota(rxE + 82, dasar, 0.85, gp, su);
      }
    } else if (iklim === 'asia_timur') {
      /* Desa Jepang/Korea: Gunung Fuji + rumah + pohon sakura realistis */
      gambarPanoramaGunungRegional(dasar - 14, gp, su, off);
      kotak(0, dasar - 22, W + 80, 26, salju ? (malam ? '#94a3b8' : '#f1f5f9') : gugur ? (malam ? '#4d3b18' : '#ca8a04') : (malam ? '#244225' : '#84cc16'));
      var txTr = pmod(180 - off * 0.25, W + 120) - 40;
      kotak(txTr - 10, dasar - 56, 3, 28, '#dc2626'); kotak(txTr + 10, dasar - 56, 3, 28, '#dc2626');
      kotak(txTr - 16, dasar - 58, 35, 3.5, '#b91c1c'); kotak(txTr - 12, dasar - 50, 27, 2.5, '#dc2626');
      var spanJ = Math.ceil((W + 180) / 116) * 116, nJ = Math.round(spanJ / 116);
      for (var dJ = 0; dJ < nJ; dJ++) {
        var rxJ = pmod(dJ * 116 - off * 0.48, spanJ) - 70;
        if (!gambarSpriteLingkungan('rumah_warga', rxJ, dasar, 82, 46, gp, { fitAspect: true, flipX: dJ % 2 === 1 })) {
          kotak(rxJ, dasar - 38, 60, 38, malam ? '#44403c' : '#f5f0e6');
          poli([rxJ - 10, dasar - 38, rxJ + 8, dasar - 58, rxJ + 52, dasar - 58, rxJ + 70, dasar - 38], salju ? '#e2e8f0' : '#334155');
        }
        pohonKota(rxJ + 86, dasar, 0.86, gp, su);
      }
    } else if (iklim === 'gurun') {
      /* Desa Oasis Timur Tengah / Afrika Utara: bukit pasir emas + arsitektur kubah & kurma realistis */
      bukitLatar(dasar - 24, 68, malam ? '#5c462c' : '#d9a760', 22, 110, 1 + (sd % 3));
      kotak(0, dasar - 24, W + 80, 28, malam ? '#4a3822' : '#e5c185');
      var spanG = Math.ceil((W + 180) / 118) * 118, nG = Math.round(spanG / 118);
      for (var dG = 0; dG < nG; dG++) {
        var rxG = pmod(dG * 118 - off * 0.48, spanG) - 70;
        if (!gambarSpriteLingkungan('gedung_timteng', rxG, dasar, 62, 74, gp, { fitAspect: true, flipX: dG % 2 === 1 })) {
          kotak(rxG, dasar - 40, 56, 40, malam ? '#6b553b' : '#ead4aa');
          kubah(rxG + 28, dasar - 40, 16, malam ? '#856a49' : '#f5e6c8');
        }
        pohonKota(rxG + 82, dasar, 0.9, gp, su);
      }
    } else if (iklim === 'afrika') {
      /* Desa & Sabana Afrika: Table Mountain / bukit sabana + rumah pesisir/warisan + pohon akasia */
      gambarPanoramaGunungRegional(dasar - 14, gp, su, off);
      kotak(0, dasar - 24, W + 80, 28, malam ? '#3d351e' : '#b89f4e');
      var spanAf = Math.ceil((W + 180) / 122) * 122, nAf = Math.round(spanAf / 122);
      for (var dAf = 0; dAf < nAf; dAf++) {
        var rxAf = pmod(dAf * 122 - off * 0.48, spanAf) - 70;
        gambarSpriteLingkungan(dAf % 2 === 0 ? 'gedung_afrika' : 'rumah_warga', rxAf, dasar, 74, 62, gp, { fitAspect: true, flipX: dAf % 2 === 1 });
        pohonKota(rxAf + 88, dasar, 0.92, gp, su);
      }
    } else if (iklim === 'india') {
      /* Desa India/Asia Selatan */
      bukitLatar(dasar - 26, 62, malam ? '#3b4a2b' : '#7a9e52', 16, 95, 2);
      kotak(0, dasar - 26, W + 80, 28, malam ? '#4d461c' : '#eab308');
      var spanI = Math.ceil((W + 180) / 112) * 112, nI = Math.round(spanI / 112);
      for (var dI = 0; dI < nI; dI++) {
        var rxI = pmod(dI * 112 - off * 0.48, spanI) - 64;
        if (!gambarSpriteLingkungan(dI % 2 === 0 ? 'gedung_timteng' : 'rumah_warga', rxI, dasar, 70, 58, gp, { fitAspect: true })) {
          kotak(rxI, dasar - 42, 54, 42, '#d97706');
        }
        pohonKota(rxI + 80, dasar, 0.84, gp, su);
      }
    } else {
      /* Desa Indonesia / ASEAN: sawah hijau + rumah tropis + pohon tropis realistis */
      bukitLatar(dasar - 28, 72, malam ? '#2b4735' : '#6ea870', 18, 95, 2 + (sd % 3));
      kotak(0, dasar - 28, W + 80, 30, malam ? '#2a4a2a' : (su && su.musimKode === 'kemarau' ? '#9ccc65' : '#7cb342'));
      cx.fillStyle = malam ? 'rgba(180,220,140,.08)' : 'rgba(255,245,157,.28)';
      for (var sw = 0; sw < W + 80; sw += 22) cx.fillRect(sw, dasar - 26, 2, 26);
      var spanA = Math.ceil((W + 180) / 116) * 116, nA = Math.round(spanA / 116);
      for (var dA = 0; dA < nA; dA++) {
        var rxA = pmod(dA * 116 - off * 0.48, spanA) - 62;
        if (!gambarSpriteLingkungan('rumah_warga', rxA, dasar, 82, 46, gp, { fitAspect: true, flipX: dA % 2 === 1 })) {
          var rhA = 40 + ((dA + sd) % 2) * 8;
          kotak(rxA, dasar - rhA, 56, rhA, malam ? '#4a3a2a' : '#d7ccc8');
          poli([rxA - 7, dasar - rhA, rxA + 28, dasar - rhA - 22, rxA + 63, dasar - rhA], '#9a3412');
        }
        pohonKota(rxA + 86, dasar, 0.88, gp, su);
      }
    }
    cx.restore();
  }
  function gambarBangunanRegional(x, y, idx, roadTop, gp, wet, kotaA, su) {
    var malam = gp > 0.38, sd = (su && su.seedKota) || 0;
    var tipe = ((idx + sd) % 8 + 8) % 8;
    var iklim = (su && su.iklim) || 'eropa';
    var salju = !!(su && su.saljuLapis);
    var rw = 76, rh = 104 + (tipe % 3) * 26;
    /* P662: Variasi 26 aset foto + celah taman kota ('__taman__') agar panorama gunung & skyline terlihat megah dan tidak monoton! */
    var poolReg = iklim === 'eropa'
      ? ['gedung_eropa', 'gedung_eropa_hangat', '__taman__', 'gedung_eropa_klasik', 'desa_eropa', 'gedung_eropa_hangat', 'gedung_kantor_kaca', 'gedung_eropa_klasik']
      : iklim === 'asia_timur'
        ? ['gedung_asia_timur', 'gedung_asia_timur_2', '__taman__', 'gedung_kantor_kaca', 'gedung_asia_timur_2', 'gedung_asia_timur', 'rumah_warga', 'gedung_kota']
        : iklim === 'gurun'
          ? ['gedung_timteng', 'gedung_timteng_kaca', '__taman__', 'gedung_timteng', 'gedung_kantor_kaca', 'gedung_timteng_kaca', 'gedung_timteng', '__taman__']
          : iklim === 'afrika'
            ? ['gedung_afrika', 'gedung_afrika_koral', '__taman__', 'gedung_afrika', 'rumah_warga', 'gedung_afrika_koral', 'gedung_kota', '__taman__']
            : iklim === 'amerika'
              ? ['gedung_kantor_kaca', 'gedung_kota', '__taman__', 'gedung_eropa_klasik', 'gedung_kantor_kaca', 'gedung_eropa', 'gedung_kota', '__taman__']
              : iklim === 'latam'
                ? ['gedung_eropa_hangat', 'gedung_afrika_koral', '__taman__', 'gedung_kota', 'gedung_eropa_hangat', 'rumah_warga', 'gedung_kantor_kaca', '__taman__']
                : ['gedung_timteng', 'ruko_indo_modern', '__taman__', 'gedung_afrika_koral', 'gedung_kota', 'ruko_indo', 'rumah_warga', 'gedung_timteng'];
    var idReg = poolReg[tipe % poolReg.length];
    if (idReg === '__taman__') {
      pohonKota(x + 22, y + 2, 0.86 + (idx % 2) * 0.14, gp, su);
      pohonKota(x + 56, y + 2, 0.72 + ((idx + 1) % 2) * 0.12, gp, su);
      return;
    }
    var scVar = 0.88 + acak(idx * 17 + sd * 7 + 3) * 0.22;
    var bhReg = (idReg === 'gedung_kota' || idReg === 'gedung_kantor_kaca' || idReg === 'gedung_timteng_kaca') ? (122 + (tipe % 2) * 26)
      : (idReg === 'gedung_asia_timur' || idReg === 'gedung_asia_timur_2') ? (112 + (tipe % 2) * 20)
      : (idReg === 'gedung_eropa' || idReg === 'gedung_eropa_hangat' || idReg === 'gedung_eropa_klasik') ? (92 + (tipe % 2) * 14)
      : idReg === 'gedung_timteng' ? (98 + (tipe % 2) * 16)
      : (idReg === 'gedung_afrika' || idReg === 'gedung_afrika_koral') ? (78 + (tipe % 2) * 12)
      : idReg === 'desa_eropa' ? (74 + (tipe % 2) * 10)
      : 66;
    if (gambarSpriteLingkungan(idReg, x, y, Math.round(78 * scVar), Math.round(bhReg * scVar), gp, { fitAspect: true, flipX: ((idx + sd) % 2 === 1) })) return;
    cx.save();
    if (iklim === 'eropa') {
      /* Townhouse / Bäckerei / Café Eropa klasik dengan atap mansard & jendela simetris */
      var palE = ['#d6c7b2', '#c9a98e', '#cbd5e1', '#e2d5c3', '#b89f8d', '#d1d5db'];
      var bgE = malam ? geserHex(palE[tipe], -55) : palE[tipe];
      kotak(x, y - rh, rw, rh, bgE);
      kotak(x + rw - 6, y - rh, 6, rh, 'rgba(15,23,42,0.18)');
      /* Atap mansard / pelana Eropa */
      poli([x - 2, y - rh, x + 8, y - rh - 22, x + rw - 8, y - rh - 22, x + rw + 2, y - rh], salju ? '#f8fafc' : (tipe % 2 ? '#475569' : '#7c2d12'));
      if (salju) kotak(x - 2, y - rh - 3, rw + 4, 4, '#ffffff');
      /* Jendela klasik Eropa + balkon besi */
      for (var wyE = y - rh + 12; wyE < y - 34; wyE += 22) {
        for (var wxE = x + 9; wxE < x + rw - 14; wxE += 20) {
          kotak(wxE - 1, wyE - 1, 13, 16, '#f8fafc');
          kotak(wxE, wyE, 11, 14, malam && ((wxE + wyE + idx) % 3 !== 0) ? '#fde68a' : '#334155');
        }
      }
      /* Etalase lantai dasar + kanopi kafe */
      var kanE = ['#991b1b', '#1e3a8a', '#166534', '#92400e', '#374151', '#7e22ce'][tipe];
      kotak(x + 4, y - 32, rw - 8, 9, kanE);
      kotak(x + 6, y - 23, rw - 12, 23, malam ? '#fef08a' : '#475569');
      var lblE = ['CAFÉ', 'BÄCKEREI', 'APOTHEKE', 'BISTRO', 'HOTEL', 'MARKT'][tipe];
      teksPapan(x + 6, y - 32, rw - 12, 9, lblE, '#fff', kanE);
    } else if (iklim === 'asia_timur') {
      /* Gedung komersial Jepang/Korea/China dengan papan neon vertikal & konbini */
      rh = 118 + (tipe % 3) * 28;
      var palJ = ['#e2e8f0', '#cbd5e1', '#d6d3d1', '#94a3b8', '#e5e7eb', '#bfdbfe'];
      kotak(x, y - rh, rw, rh, malam ? geserHex(palJ[tipe], -52) : palJ[tipe]);
      if (salju) kotak(x, y - rh - 3, rw, 4, '#f8fafc');
      for (var wyJ = y - rh + 10; wyJ < y - 32; wyJ += 16) {
        kotak(x + 6, wyJ, rw - 12, 9, malam && ((wyJ + idx) % 2 === 0) ? '#fde68a' : '#334155');
      }
      /* Papan neon vertikal khas Tokyo/Seoul */
      var neonJ = ['#ef4444', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#3b82f6'][tipe];
      kotakBulat(x + rw - 14, y - rh + 14, 11, 56, 2, neonJ);
      kotak(x + 4, y - 28, rw - 8, 28, malam ? '#38bdf8' : '#1e293b');
      var lblJ = ['CONVENI', 'RAMEN', 'CAFE', 'MART', 'SUSHI', 'ARCADE'][tipe];
      teksPapan(x + 4, y - 36, rw - 8, 9, lblJ, '#fff', neonJ);
    } else if (iklim === 'gurun') {
      /* Bangunan modern kaca-emas & sandstone Timur Tengah */
      rh = 116 + (tipe % 3) * 32;
      var palM = ['#f3e5c8', '#e6d3ad', '#93c5fd', '#d6b88c', '#cbd5e1', '#ead9b7'];
      kotak(x, y - rh, rw, rh, malam ? geserHex(palM[tipe], -52) : palM[tipe]);
      if (tipe % 2 === 0) {
        for (var wyM = y - rh + 12; wyM < y - 30; wyM += 18) {
          kotakBulat(x + 10, wyM, 18, 13, 6, malam ? '#fde68a' : '#475569');
          kotakBulat(x + 44, wyM, 18, 13, 6, malam ? '#fde68a' : '#475569');
        }
      } else {
        for (var wyM2 = y - rh + 10; wyM2 < y - 30; wyM2 += 12) kotak(x + 4, wyM2, rw - 8, 6, malam ? '#38bdf8' : '#0284c7');
      }
      teksPapan(x + 6, y - 32, rw - 12, 9, ['SOUK', 'GOLD', 'CAFE', 'MALL', 'PERFUME', 'BANK'][tipe], '#fef3c7', '#78350f');
      kotak(x + 8, y - 23, rw - 16, 23, malam ? '#fde68a' : '#334155');
    } else {
      /* India / Asia Selatan: bangunan warna ochre/terracotta/pastel ramai */
      var palI = ['#f59e0b', '#e07a5f', '#f4d35e', '#8ecae6', '#d4a373', '#f28482'];
      kotak(x, y - rh, rw, rh, malam ? geserHex(palI[tipe], -52) : palI[tipe]);
      kotak(x - 2, y - rh - 5, rw + 4, 6, '#f5efe6');
      for (var wyI = y - rh + 14; wyI < y - 32; wyI += 20) {
        kotak(x + 10, wyI, 20, 12, malam ? '#fde68a' : '#334155');
        kotak(x + 44, wyI, 20, 12, malam ? '#fde68a' : '#334155');
      }
      teksPapan(x + 4, y - 32, rw - 8, 9, ['CHAI', 'BAZAAR', 'SWEETS', 'TEXTILE', 'PHARMACY', 'DHABA'][tipe], '#fff', '#9a3412');
      kotak(x + 6, y - 23, rw - 12, 23, malam ? '#fef08a' : '#475569');
    }
    cx.restore();
  }
  /* latar wilayah realistis: KOTA (ruko/gedung + skyline khas ibukota provinsi/negara), KABUPATEN, DESA (khas tiap kawasan & musim!) */
  function gambarLatarWilayah(tier, m, dasar, s, t) {
    var gp = gelap(m);
    var su = infoSuasanaDunia(s);
    if (tier === 'desa') {
      gambarDesaRegional(dasar, gp, 0, su);
      return;
    }
    if (tier === 'kabupaten') {
      /* kota kabupaten: panorama gunung regional + rumah/ruko realistis + pohon regional */
      gambarPanoramaGunungRegional(dasar + 2, gp, su, 0);
      bukitLatar(dasar - 12, 42, gp > 0.4 ? '#2d3f4d' : '#8aa8a0', 0, 120, 4);
      var idKb = su.iklim === 'eropa' ? 'desa_eropa'
        : su.iklim === 'amerika' ? 'gedung_eropa_klasik'
        : su.iklim === 'latam' ? 'gedung_eropa_hangat'
        : su.iklim === 'afrika' ? 'gedung_afrika'
        : su.iklim === 'gurun' ? 'gedung_timteng'
        : su.iklim === 'asia_timur' ? 'gedung_asia_timur'
        : 'ruko_indo';
      var nKb = Math.ceil((W + 80) / 80);
      for (var kb = 0; kb < nKb; kb++) {
        var kx = 6 + kb * 80, kh = 68 + (kb % 2) * 18;
        var spKb = (kb % 2 === 1 && su.iklim === 'asean') ? 'rumah_warga' : idKb;
        if (!gambarSpriteLingkungan(spKb, kx, dasar, 76, spKb === 'rumah_warga' ? 54 : kh, gp, { fitAspect: true, flipX: kb % 2 === 1 })) {
          var cK = ['#e0d5c1', '#d6dfe6', '#e6d8cc', '#d4e2d4', '#dfd7cb'][kb % 5];
          cx.fillStyle = cK; cx.fillRect(kx, dasar - kh, 62, kh);
          poli([kx - 4, dasar - kh, kx + 31, dasar - kh - 15, kx + 66, dasar - kh], '#8d4e3a');
        }
        if (kb % 2 === 0) pohonKota(kx + 72, dasar, 0.85, gp, su);
      }
      return;
    }
    /* Kota besar: gunung ikonik + skyline khas + bangunan regional realistis penuh */
    gambarPanoramaGunungRegional(dasar + 2, gp, su, 0);
    gambarSkylineKotaKhas(profilKotaVisual(s), m, dasar, t, 0);
    var nReg = Math.ceil((W + 80) / 76);
    if (su.iklim !== 'asean') {
      for (var ir = 0; ir < nReg; ir++) gambarBangunanRegional(ir * 76, dasar, ir, dasar, gp, 0, 1, su);
    } else {
      for (var ia = 0; ia < nReg; ia++) gambarRukoHD(ia * 76, dasar, ia + (su.seedKota % 7), dasar, gp, 0, 1);
    }
  }
  /* stand tenda penjual takjil Ramadan di pinggir jalan (muncul sore 14.00–19.30 saat bulan puasa) */
  function gambarStandTakjil(dasar, m, t) {
    var jam = (m % 1440) / 60;
    if (jam < 13.5 || jam > 19.8) return;
    var tenda = [
      { x: 24, w: 68, c: '#00897b', lbl: 'TAKJIL' },
      { x: 146, w: 68, c: '#e65100', lbl: 'ES BUAH' },
      { x: 268, w: 68, c: '#1565c0', lbl: 'KOLAK' }
    ];
    tenda.forEach(function (td, i) {
      /* tiang tenda */
      kotak(td.x + 3, dasar - 44, 3, 44, '#cfd8dc');
      kotak(td.x + td.w - 6, dasar - 44, 3, 44, '#cfd8dc');
      /* atap tenda piramid */
      poli([td.x - 4, dasar - 38, td.x + td.w / 2, dasar - 56, td.x + td.w + 4, dasar - 38], td.c);
      kotak(td.x, dasar - 38, td.w, 10, '#fff8e1');
      cx.font = '800 7.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = td.c; cx.fillText(td.lbl, td.x + td.w / 2, dasar - 33);
      /* meja & toples es buah / gorengan */
      kotak(td.x + 4, dasar - 18, td.w - 8, 18, '#8d5524');
      kotak(td.x + 2, dasar - 20, td.w - 4, 4, '#f5deb3');
      bulat(td.x + 16, dasar - 24, 5, '#ff7043');
      bulat(td.x + 32, dasar - 24, 5, '#66bb6a');
      bulat(td.x + 48, dasar - 24, 5, '#ffd54f');
      if (jam >= 17.5) {
        var grT = cx.createRadialGradient(td.x + td.w / 2, dasar - 34, 1, td.x + td.w / 2, dasar - 34, 24);
        grT.addColorStop(0, 'rgba(255,235,150,.42)'); grT.addColorStop(1, 'rgba(255,235,150,0)');
        cx.fillStyle = grT; cx.fillRect(td.x, dasar - 56, td.w, 46);
      }
    });
  }
  /* ---------- P70: GTA V HD 2D Road + Continuous Biome Morphing + Reflective Puddles & Live Tire Splash Engine (120 FPS) ---------- */
  var hdScroll = 0, hdWheel = 0, hdArah = 1; /* hdArah -1: kendaraan pemain melaju ke kiri (dunia bergulir ke kanan) */
  function pmod(v, P) { return ((v % P) + P) % P; }
  var hdSplashes = [], hdRipples = [];
  var hdPuddles = [
    { x: 64, yOff: 36, rx: 32, ry: 7.2 },
    { x: 210, yOff: 44, rx: 38, ry: 8.2 },
    { x: 350, yOff: 34, rx: 28, ry: 6.4 },
    { x: 470, yOff: 48, rx: 34, ry: 7.5 }
  ];
  var BIO_PRESET = {
    kota:         { road: [52, 56, 64], shoulder: [122, 126, 132], hill1: [76, 94, 120], hill2: [52, 74, 86], kota: 1, hutan: 0.15, bukit: 0.35, laut: 0, holes: 0.12, mud: 0, bounce: 0.35, tol: 0, basePud: 0.25 },
    tol:          { road: [48, 52, 60], shoulder: [142, 146, 150], hill1: [74, 96, 122], hill2: [48, 78, 72], kota: 0.25, hutan: 0.35, bukit: 0.45, laut: 0, holes: 0.04, mud: 0, bounce: 0.22, tol: 1, basePud: 0.15 },
    mulus:        { road: [54, 58, 64], shoulder: [108, 122, 92], hill1: [70, 96, 118], hill2: [44, 78, 62], kota: 0.45, hutan: 0.55, bukit: 0.55, laut: 0, holes: 0.14, mud: 0, bounce: 0.42, tol: 0, basePud: 0.28 },
    pesisir:      { road: [56, 60, 68], shoulder: [204, 182, 134], hill1: [44, 116, 168], hill2: [36, 98, 138], kota: 0.12, hutan: 0.18, bukit: 0.1, laut: 1, holes: 0.12, mud: 0, bounce: 0.38, tol: 0, basePud: 0.32 },
    perbukitan:   { road: [54, 58, 62], shoulder: [68, 102, 58], hill1: [56, 94, 114], hill2: [34, 76, 58], kota: 0.04, hutan: 0.95, bukit: 1, laut: 0, holes: 0.26, mud: 0.05, bounce: 0.85, tol: 0, basePud: 0.38 },
    bergelombang: { road: [60, 60, 60], shoulder: [98, 106, 74], hill1: [68, 92, 108], hill2: [44, 76, 56], kota: 0.2, hutan: 0.72, bukit: 0.65, laut: 0, holes: 0.52, mud: 0.12, bounce: 1.35, tol: 0, basePud: 0.52 },
    rusak:        { road: [62, 58, 54], shoulder: [102, 90, 66], hill1: [72, 86, 98], hill2: [46, 72, 52], kota: 0.06, hutan: 0.85, bukit: 0.55, laut: 0, holes: 1.0, mud: 0.38, bounce: 2.35, tol: 0, basePud: 0.88 },
    tanah:        { road: [112, 72, 42], shoulder: [74, 54, 30], hill1: [54, 74, 76], hill2: [32, 62, 44], kota: 0, hutan: 1.0, bukit: 0.75, laut: 0, holes: 0.92, mud: 1.0, bounce: 3.1, tol: 0, basePud: 0.92 }
  };
  var bioCur = { road: [52, 56, 64], shoulder: [122, 126, 132], hill1: [76, 94, 120], hill2: [52, 74, 86], kota: 1, hutan: 0.15, bukit: 0.35, laut: 0, holes: 0.12, mud: 0, bounce: 0.35, tol: 0, wet: 0, puddles: 0, swerveY: 0 };

  function hdLerp(a, b, k) { return a + (b - a) * k; }
  function hdLerpRgb(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function hdRgb(a, al) { return al == null ? ('rgb(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ')') : ('rgba(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ',' + al.toFixed(2) + ')'); }

  function kunciBiomaDari(cfg) {
    var knd = cfg.kondisi || '';
    var md = cfg.medan || '';
    var tm = cfg.tema || '';
    var tier = cfg.tier || 'kota';
    if (knd === 'tol') return 'tol';
    if (knd === 'tanah' || md === 'tanah') return 'tanah';
    if (knd === 'rusak' || md === 'rusak') return 'rusak';
    if (md === 'pesisir' || md === 'pulau' || tm === 'pantai' || tm === 'pelabuhan' || tm === 'danau') return 'pesisir';
    if (md === 'perbukitan' || tm === 'gunung') return 'perbukitan';
    if (knd === 'bergelombang' || md === 'bergelombang') return 'bergelombang';
    if (tm === 'sawit' || tier === 'desa') return 'perbukitan';
    if (md === 'kota' || tm === 'metropolis' || tm === 'kotaBesar' || tier === 'kota') return 'kota';
    return 'mulus';
  }
  function spawnCipratan(x, y, kmh, isMud) {
    if (kmh < 5) return;
    var cnt = Math.min(5, Math.max(2, Math.floor(kmh / 18)));
    for (var i = 0; i < cnt; i++) {
      hdSplashes.push({
        x: x + (Math.random() - 0.5) * 7,
        y: y,
        vx: -hdArah * (0.75 + Math.random() * 2.0) * Math.max(0.5, kmh / 42),
        vy: -(1.25 + Math.random() * 2.5) * Math.max(0.55, kmh / 46),
        r: 1.4 + Math.random() * 2.2,
        life: 1,
        mud: !!isMud
      });
    }
    if (Math.random() < 0.45) {
      hdRipples.push({ x: x, y: y + 1.5, r: 2.5, maxR: 15 + Math.random() * 8, life: 1 });
    }
  }
  function pohonKota(x, d, k, gp, su) {
    /* P614: Pohon peneduh adaptif musim & iklim (Sakura semi, Maple gugur, Pinus salju dingin, Kurma gurun, Tropis hijau) */
    var gelapT = gp > 0.4;
    var iklim = (su && su.iklim) || 'asean';
    var musim = (su && su.musimKode) || 'kemarau';
    var salju = !!(su && su.saljuLapis);
    cx.save(); cx.translate(x, d); cx.scale(k, k);
    cx.fillStyle = 'rgba(0,0,0,0.25)'; cx.beginPath(); cx.ellipse(0, 1, 14, 3, 0, 0, Math.PI * 2); cx.fill();
    var idPk = iklim === 'gurun' ? 'pohon_kurma'
      : iklim === 'afrika' ? 'pohon_sabana'
      : (salju || (musim === 'dingin' && (iklim === 'eropa' || iklim === 'asia_timur' || iklim === 'amerika'))) ? 'pohon_salju'
      : (musim === 'gugur' && (iklim === 'eropa' || iklim === 'asia_timur' || iklim === 'amerika')) ? 'pohon_gugur'
      : (iklim === 'asia_timur' && musim === 'semi') ? 'pohon_sakura'
      : (iklim === 'eropa' || iklim === 'amerika') ? 'hutan_pinus'
      : 'pohon_tropis';
    var pwPk = idPk === 'pohon_sabana' ? 76 : (idPk === 'hutan_pinus' || idPk === 'pohon_salju') ? 66 : idPk === 'pohon_kurma' ? 48 : 62;
    var phPk = idPk === 'pohon_kurma' ? 80 : idPk === 'pohon_sabana' ? 50 : 70;
    var flpP = (Math.abs(Math.round(x * 0.13 + d)) % 2) === 1;
    if (gambarSpriteLingkungan(idPk, -pwPk * 0.5, 2, pwPk, phPk, gp, { fitAspect: true, flipX: flpP })) {
      cx.restore();
      return;
    }
    if (iklim === 'gurun') {
      /* Pohon Kurma Gurun */
      cx.strokeStyle = gelapT ? '#4a3520' : '#7c5832'; cx.lineWidth = 4.5;
      cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(3, -24, 1, -48); cx.stroke();
      var frC = gelapT ? '#1e4620' : '#4d7c2f';
      cx.strokeStyle = frC; cx.lineWidth = 3;
      [[-20, -40], [-16, -54], [-4, -60], [10, -58], [20, -48], [18, -36]].forEach(function (pt) {
        cx.beginPath(); cx.moveTo(1, -48); cx.quadraticCurveTo(pt[0] * 0.6, pt[1] - 6, pt[0], pt[1]); cx.stroke();
      });
      cx.restore(); return;
    }
    var bg = cx.createLinearGradient(-3, 0, 3, 0); bg.addColorStop(0, '#5b4230'); bg.addColorStop(1, '#2e2016');
    cx.fillStyle = bg; cx.beginPath(); cx.moveTo(-2.6, 0); cx.lineTo(-1.8, -26); cx.lineTo(-8, -38); cx.lineTo(-6.4, -39); cx.lineTo(0, -31); cx.lineTo(6.4, -40); cx.lineTo(8, -39); cx.lineTo(1.8, -26); cx.lineTo(2.6, 0); cx.closePath(); cx.fill();
    kotak(-6, -1, 12, 2, salju ? '#e2e8f0' : '#9ca3af');
    var daun;
    if (salju || musim === 'dingin') {
      daun = gelapT ? ['#334155', '#64748b', '#cbd5e1'] : ['#64748b', '#cbd5e1', '#f8fafc'];
    } else if (musim === 'gugur' && iklim !== 'asean') {
      daun = gelapT ? ['#7c2d12', '#9a3412', '#b45309'] : ['#b45309', '#ea580c', '#f59e0b'];
    } else if (musim === 'semi' && (iklim === 'asia_timur' || iklim === 'eropa')) {
      daun = gelapT ? ['#831843', '#be185d', '#f472b6'] : ['#f472b6', '#f9a8d4', '#fce7f3'];
    } else {
      daun = gelapT ? ['#0f2b1b', '#173d27', '#1f4d31'] : ['#2f6b3a', '#3f8a46', '#5aa857'];
    }
    var blob = [[-10, -44, 11], [8, -46, 12], [0, -54, 13], [-16, -38, 8], [15, -38, 9], [-4, -42, 10], [6, -56, 8]];
    blob.forEach(function (b) { bulat(b[0], b[1] + 2, b[2], daun[0]); });
    blob.forEach(function (b) { bulat(b[0] - 1, b[1], b[2] * 0.9, daun[1]); });
    blob.forEach(function (b) { bulat(b[0] - 3, b[1] - 3, b[2] * 0.5, daun[2]); });
    cx.restore();
  }
  function gambarSkylineJauh(hor, gp, kotaA) {
    /* P539: siluet gedung tinggi SCBD / TB Simatupang 2 lapis selebar penuh layar W (tidak pernah kosong di sisi kanan!) */
    var spanSky = Math.max(480, Math.ceil((W + 140) / 56) * 56);
    var nB = Math.ceil(spanSky / 56) + 2;
    var off1 = pmod(hdScroll * 0.08, spanSky);
    var off2 = pmod(hdScroll * 0.16, spanSky);
    cx.save();
    /* Lapisan jauh (pencakar langit berkabut lembut) */
    cx.globalAlpha = 0.72 * kotaA;
    var wFar = gp > 0.4 ? '#151e30' : campur('#9bb0c6', '#7b93ab', 0.35);
    for (var i0 = 0; i0 < nB; i0++) {
      var bx0 = pmod(i0 * 56 - off1 + acak(i0 + 210) * 14, spanSky) - 48;
      var bw0 = 30 + acak(i0 + 220) * 28, bh0 = 88 + acak(i0 + 230) * 92;
      cx.fillStyle = wFar; cx.fillRect(bx0, hor - bh0, bw0, bh0);
      if (i0 % 3 === 0) cx.fillRect(bx0 + bw0 * 0.18, hor - bh0 - 14, bw0 * 0.64, 14);
      if (acak(i0 + 240) > 0.55) {
        cx.fillRect(bx0 + bw0 / 2 - 0.7, hor - bh0 - 26, 1.4, 26);
        if (gp > 0.3) bulat(bx0 + bw0 / 2, hor - bh0 - 26, 1.5, '#ef4444');
      }
      if (gp > 0.35) {
        cx.fillStyle = 'rgba(254,240,138,0.42)';
        for (var wy0 = hor - bh0 + 8; wy0 < hor - 12; wy0 += 9) {
          if (acak(i0 * 19 + wy0) > 0.48) cx.fillRect(bx0 + 3, wy0, bw0 - 6, 2.2);
        }
      }
    }
    /* Lapisan menengah (menara perkantoran & apartemen kota) */
    cx.globalAlpha = 0.88 * kotaA;
    var wMid = gp > 0.4 ? '#1c273d' : campur('#7f95ab', '#5d748c', 0.38);
    for (var i = 0; i < nB; i++) {
      var bx = pmod(i * 56 + 24 - off2 + acak(i + 300) * 12, spanSky) - 48;
      var bw = 28 + acak(i + 310) * 26, bh = 58 + acak(i + 320) * 68;
      if (gambarSpriteLingkungan(i % 2 === 0 ? 'gedung_kantor_kaca' : 'gedung_kota', bx, hor, bw * 1.45, bh * 1.15, gp, { depth: 'far', noShadow: true, alpha: gp > 0.4 ? 0.78 : 0.72 })) continue;
      cx.fillStyle = wMid; cx.fillRect(bx, hor - bh, bw, bh);
      if (acak(i + 330) > 0.62) { cx.fillRect(bx + bw / 2 - 0.6, hor - bh - 14, 1.2, 14); if (gp > 0.3) bulat(bx + bw / 2, hor - bh - 14, 1.4, '#ef4444'); }
      if (gp > 0.35) {
        cx.fillStyle = 'rgba(254,240,138,0.58)';
        for (var wy = hor - bh + 6; wy < hor - 8; wy += 7) for (var wx = bx + 3; wx < bx + bw - 3; wx += 5.5) if (acak(i * 31 + wx * 0.7 + wy) > 0.60) cx.fillRect(wx, wy, 2.2, 3);
      } else {
        cx.fillStyle = 'rgba(255,255,255,0.12)'; cx.fillRect(bx, hor - bh, bw * 0.28, bh);
        cx.fillStyle = 'rgba(15,23,42,0.10)'; cx.fillRect(bx + bw - 4, hor - bh, 4, bh);
      }
    }
    var kb = cx.createLinearGradient(0, hor - 72, 0, hor + 2);
    kb.addColorStop(0, 'rgba(203,213,225,0)'); kb.addColorStop(1, gp > 0.4 ? 'rgba(24,35,54,0.62)' : 'rgba(218,232,245,0.62)');
    cx.fillStyle = kb; cx.fillRect(0, hor - 72, W, 74);
    cx.restore();
  }
  /* P446: skala piksel nyata dari transformasi kanvas (DPR × zoom adegan) — sprite cache digambar setajam layar, tidak pecah saat diperbesar */
  function skalaPiksel(c) {
    try { var T = c.getTransform(); var q = Math.hypot(T.a, T.b); return Math.min(4, Math.max(1, Math.ceil(q * 2) / 2)); } catch (e) { return 1; }
  }
  /* P539: Arsitektur sprite bangunan realistis (WebP transparan siang & malam) + fallback arsitektur Jakarta Selatan berdetail tinggi, ter-cache per idx di _cacheRukoHD */
  var SPRITE_BANGUNAN = {};
  var _sprBgnImg = {};
  function ambilSpriteBangunan(slot, malam) {
    var ent = SPRITE_BANGUNAN[slot];
    if (!ent || typeof Image === 'undefined') return null;
    var src = malam ? (ent.malam || ent.siang) : ent.siang;
    if (!src) return null;
    var key = slot + '|' + (malam ? 1 : 0);
    if (!_sprBgnImg[key]) {
      var im = new Image();
      im.onload = function () {
        /* Invalidasi cache ubin slot ini begitu WebP siap agar langsung tampil tajam & menyatu */
        Object.keys(_cacheRukoHD).forEach(function (k) { if (k.indexOf(slot + '|') === 0) delete _cacheRukoHD[k]; });
      };
      im.src = src;
      _sprBgnImg[key] = im;
    }
    var imC = _sprBgnImg[key];
    return (imC && imC.complete && imC.naturalWidth > 0) ? imC : null;
  }
  var NAMA_JAKSEL = ['KOPI KENANGAN', 'BARBERSHOP', 'APOTEK K24', 'BAKMI JAKSEL', 'LAUNDRY KILAT', 'KLINIK GIGI', 'OPTIK MODERN', 'ROTI & KOPI', 'WARUNG PASTA', 'TOKO BUKU', 'SALON & SPA', 'COFFEESHOP'];
  var _cacheRukoHD = {};
  function gambarRukoHD(x, y, idx, roadTop, gp, wet, kotaA) {
    var slot = ((idx % 8) + 8) % 8;
    var modeB = gp > 0.38 ? 'malam' : _cahayaAdegan.senja ? 'senja' : _cahayaAdegan.mendung ? 'mendung' : 'siang';
    var malam = modeB === 'malam';
    var qH = skalaPiksel(cx), kH = slot + '|' + modeB + '|' + qH;
    if (typeof document !== 'undefined' && document.createElement) {
      if (!_cacheRukoHD[kH]) {
        var cvH = document.createElement('canvas');
        cvH.width = Math.ceil(110 * qH); cvH.height = Math.ceil(236 * qH);
        var gH = cvH.getContext('2d');
        if (gH) {
          gH.scale(qH, qH);
          var cxL = cx;
          try {
            cx = gH;
            var imB = ambilSpriteBangunan(slot, malam);
            if (imB) {
              var entB = SPRITE_BANGUNAN[slot] || {};
              var bwS = entB.w || 86, bhS = entB.h || Math.min(220, Math.round(bwS * (imB.naturalHeight / Math.max(1, imB.naturalWidth))));
              gH.imageSmoothingEnabled = true;
              try { gH.imageSmoothingQuality = 'high'; } catch (e) {}
              gH.drawImage(imB, 10, 230 - bhS, bwS, bhS);
            } else {
              gambarRukoHDIsi(10, 230, slot, 234, gp, 0, 1);
            }
            /* P701: Hanya beri tint ekstra pada imB lama (sprite lingkungan sudah ter-tint presisi di ambilSpriteLingkunganTinted!) */
            if (imB) {
              gH.save(); gH.globalCompositeOperation = 'source-atop';
              var grAt = gH.createLinearGradient(0, 16, 0, 230);
              if (modeB === 'malam') { grAt.addColorStop(0, 'rgba(14,24,48,0.34)'); grAt.addColorStop(1, 'rgba(12,20,40,0.22)'); }
              else if (modeB === 'senja') { grAt.addColorStop(0, 'rgba(255,186,122,0.18)'); grAt.addColorStop(1, 'rgba(116,126,162,0.14)'); }
              else if (modeB === 'mendung') { grAt.addColorStop(0, 'rgba(164,180,198,0.20)'); grAt.addColorStop(1, 'rgba(140,156,176,0.18)'); }
              else { grAt.addColorStop(0, 'rgba(255,244,218,0.06)'); grAt.addColorStop(1, 'rgba(186,208,228,0.10)'); }
              gH.fillStyle = grAt; gH.fillRect(0, 0, 110, 236);
              gH.restore();
            }
            _cacheRukoHD[kH] = cvH;
          } finally { cx = cxL; }
        }
      }
      if (_cacheRukoHD[kH]) {
        cx.drawImage(_cacheRukoHD[kH], x - 10, y - 230, 110, 236);
        /* P701: Pantulan halus lampu etalase di aspal basah (gradien lembut vertikal, bukan kotak solid!) */
        if (wet > 0.14 && malam) {
          var gRefR = cx.createLinearGradient(0, roadTop + 2, 0, roadTop + 34);
          gRefR.addColorStop(0, 'rgba(255,222,148,' + Math.min(0.22, wet * 0.22 * kotaA).toFixed(3) + ')');
          gRefR.addColorStop(1, 'rgba(255,222,148,0)');
          cx.fillStyle = gRefR; cx.fillRect(x + 12, roadTop + 2, 52, 32);
        }
        return;
      }
    }
    gambarRukoHDIsi(x, y, slot, roadTop, gp, wet, kotaA);
  }
  function gambarRukoHDIsi(x, y, idx, roadTop, gp, wet, kotaA) {
    var malam = gp > 0.38;
    var tipe = ((idx % 8) + 8) % 8;
    var neon = ['#ef4444', '#0284c7', '#f59e0b', '#0f766e', '#ea580c', '#1d4ed8', '#be185d', '#10b981'][tipe];
    var rw = 76, rh = 112;
    /* P662: Variasi jalanan Indonesia — ruko modern, ruko klasik, gedung kaca, rumah warga + celah taman pohon tropis */
    var poolId = ['ruko_indo', 'ruko_indo_modern', '__taman__', 'gedung_kantor_kaca', 'ruko_indo_modern', 'rumah_warga', 'ruko_indo', 'gedung_kota'];
    var idB = poolId[tipe % poolId.length];
    if (idB === '__taman__') {
      gambarSpriteLingkungan('pohon_tropis', x + 4, y + 2, 46, 56, gp, { fitAspect: true });
      gambarSpriteLingkungan('pohon_tropis', x + 34, y + 2, 40, 48, gp, { fitAspect: true, flipX: true });
      return;
    }
    var scB = 0.90 + acak(tipe * 23 + 5) * 0.18;
    var bhB = (idB === 'gedung_kota' || idB === 'gedung_kantor_kaca') ? 136 : (idB === 'ruko_indo' || idB === 'ruko_indo_modern') ? 102 : 64;
    if (gambarSpriteLingkungan(idB, x, y, Math.round(78 * scB), Math.round(bhB * scB), gp, { fitAspect: true, flipX: (tipe % 2 === 1) })) return;

    /* Helper unit outdoor AC & pot tanaman trotoar khas Jakarta Selatan */
    function acOutdoor(ax, ay) {
      kotak(ax, ay, 8, 5.5, '#cbd5e1'); kotak(ax, ay, 8, 1.2, '#94a3b8');
      bulat(ax + 3, ay + 3.2, 1.8, '#334155');
      kotak(ax + 5.6, ay + 1.8, 1.6, 2.8, '#64748b');
    }
    function potTrotoar(px, py) {
      kotakBulat(px - 5, py - 5, 10, 5, 1.2, '#78716c');
      bulat(px - 2.5, py - 7.5, 3.6, malam ? '#14532d' : '#15803d');
      bulat(px + 2.5, py - 7, 3.2, malam ? '#166534' : '#22c55e');
      bulat(px, py - 9.5, 3.0, malam ? '#158034' : '#4ade80');
    }

    if (tipe === 1) {
      /* 1. Gedung Perkantoran Kaca SCBD / TB Simatupang */
      rw = 76; rh = 186;
      var gk = cx.createLinearGradient(x, y - rh, x + rw, y);
      if (malam) { gk.addColorStop(0, '#1e293b'); gk.addColorStop(0.5, '#17253d'); gk.addColorStop(1, '#0f172a'); }
      else { gk.addColorStop(0, '#c8dfee'); gk.addColorStop(0.35, '#6893b8'); gk.addColorStop(0.58, '#aac6dc'); gk.addColorStop(1, '#314f6c'); }
      cx.fillStyle = gk; cx.fillRect(x, y - rh, rw, rh);
      /* Sirip arsitektur & rangka aluminium */
      cx.fillStyle = malam ? '#334155' : '#475569';
      cx.fillRect(x, y - rh, 3.5, rh); cx.fillRect(x + rw - 4, y - rh, 4, rh);
      cx.fillStyle = 'rgba(15,23,42,0.34)';
      for (var mx = x + 15; mx < x + rw - 4; mx += 14) cx.fillRect(mx, y - rh, 1.2, rh - 24);
      for (var my = y - rh + 12; my < y - 24; my += 13) cx.fillRect(x + 3, my, rw - 7, 1.3);
      if (malam) {
        for (var wy2 = y - rh + 15; wy2 < y - 28; wy2 += 13) {
          for (var wx2 = x + 5; wx2 < x + rw - 10; wx2 += 14) {
            var ny = acak(idx * 17 + wy2 * 3 + wx2);
            if (ny > 0.34) {
              cx.fillStyle = ny > 0.72 ? 'rgba(254,243,199,0.78)' : 'rgba(186,230,253,0.45)';
              cx.fillRect(wx2, wy2, 10, 7.5);
            }
          }
        }
      } else {
        /* Kilau kaca diagonal langit Jakarta */
        cx.fillStyle = 'rgba(255,255,255,0.22)';
        cx.beginPath(); cx.moveTo(x + 8, y - rh); cx.lineTo(x + 28, y - rh); cx.lineTo(x + 4, y - rh + 92); cx.lineTo(x + 4, y - rh + 32); cx.closePath(); cx.fill();
        cx.fillStyle = 'rgba(255,255,255,0.12)';
        cx.beginPath(); cx.moveTo(x + 42, y - rh); cx.lineTo(x + 54, y - rh); cx.lineTo(x + 12, y - 34); cx.lineTo(x + 4, y - 34); cx.closePath(); cx.fill();
      }
      /* Mahkota atap + menara antena + lampu aviasi */
      kotak(x - 1, y - rh - 7, rw + 2, 7, '#334155');
      kotak(x + 12, y - rh - 16, rw - 24, 9, '#475569');
      kotak(x + rw / 2 - 1, y - rh - 30, 2, 14, '#64748b');
      if (malam) bulat(x + rw / 2, y - rh - 30, 2, '#ef4444');
      /* Lobi kaca tinggi + kanopi drop-off */
      kotak(x, y - 26, rw, 26, malam ? '#1e293b' : '#475569');
      var lbG = cx.createLinearGradient(0, y - 24, 0, y);
      lbG.addColorStop(0, malam ? '#fef3c7' : '#93c5fd'); lbG.addColorStop(1, malam ? '#d97706' : '#334155');
      cx.fillStyle = lbG; cx.fillRect(x + 6, y - 23, rw - 12, 23);
      kotak(x + rw / 2 - 1, y - 23, 2, 23, '#334155');
      kotak(x - 3, y - 28, rw + 6, 3.5, '#cbd5e1');
      potTrotoar(x + 7, y); potTrotoar(x + rw - 7, y);
    } else if (tipe === 2) {
      /* 2. Minimarket 24 Jam Modern + Kantor Lantai 2 (khas sudut jalan Jaksel) */
      rw = 78; rh = 96;
      var grM = cx.createLinearGradient(x, y - rh, x + rw, y - rh);
      grM.addColorStop(0, '#f1f5f9'); grM.addColorStop(0.88, '#e2e8f0'); grM.addColorStop(1, '#cbd5e1');
      cx.fillStyle = grM; cx.fillRect(x, y - rh, rw, rh);
      /* Lantai 2 kaca kantor/gudang */
      kotak(x - 1, y - rh - 4, rw + 2, 5, '#475569');
      jendelaKusen(x + 8, y - rh + 12, 26, 20, gp, false, false, null);
      jendelaKusen(x + 42, y - rh + 12, 26, 20, gp, true, false, '#f5e6c8');
      acOutdoor(x + rw - 12, y - rh + 36);
      /* Fascia warna minimarket (merah-kuning-biru khas Indonesia) */
      kotak(x - 2, y - 54, rw + 4, 14, '#1d4ed8');
      kotak(x - 2, y - 41, rw + 4, 3.5, '#dc2626');
      kotak(x - 2, y - 37.5, rw + 4, 3, '#facc15');
      teksPapan(x + 2, y - 53, rw - 4, 11, 'MART 24 JAM', '#ffffff');
      /* Etalase kaca terang + rak produk + sudut ATM */
      var kg = cx.createLinearGradient(0, y - 34, 0, y);
      kg.addColorStop(0, malam ? '#fffbeb' : '#dbeafe'); kg.addColorStop(1, malam ? '#fde68a' : '#7ea2c2');
      cx.fillStyle = kg; cx.fillRect(x + 4, y - 34, rw - 8, 34);
      for (var rk2 = 0; rk2 < 3; rk2++) {
        kotak(x + 8 + rk2 * 18, y - 24, 13, 24, 'rgba(71,85,105,0.48)');
        for (var it = 0; it < 4; it++) kotak(x + 9 + rk2 * 18, y - 22 + it * 5.2, 11, 3.4, ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b'][(it + rk2) % 4]);
      }
      /* Bilik ATM di kanan */
      kotak(x + rw - 17, y - 31, 13, 31, '#1e3a8a'); kotak(x + rw - 15, y - 23, 9, 8, malam ? '#7dd3fc' : '#bae6fd');
      kotak(x + rw / 2 - 4, y - 34, 2, 34, '#64748b');
      if (!malam) { cx.fillStyle = 'rgba(255,255,255,0.28)'; cx.beginPath(); cx.moveTo(x + 6, y - 34); cx.lineTo(x + 24, y - 34); cx.lineTo(x + 12, y); cx.lineTo(x + 4, y); cx.closePath(); cx.fill(); }
    } else if (tipe === 3) {
      /* 3. Apartemen / Hotel Butik Modern Jaksel (batu hangat + kisi kayu + balkon hijau) */
      rw = 76; rh = 160;
      var hg = cx.createLinearGradient(x, 0, x + rw, 0);
      hg.addColorStop(0, '#ebe3d5'); hg.addColorStop(0.84, '#d2c5b0'); hg.addColorStop(1, '#a89982');
      cx.fillStyle = hg; cx.fillRect(x, y - rh, rw, rh);
      /* Strip kisi kayu vertikal modern */
      cx.fillStyle = '#92400e';
      for (var ky = 0; ky < 3; ky++) cx.fillRect(x + 4 + ky * 3, y - rh + 6, 1.6, rh - 32);
      for (var fl = 0; fl < 7; fl++) {
        var yf = y - rh + 10 + fl * 18;
        for (var bk = 0; bk < 3; bk++) {
          var bxB = x + 15 + bk * 19;
          var on = malam && acak(idx * 11 + fl * 3 + bk) > 0.42;
          kotak(bxB, yf, 15, 11, on ? '#fde68a' : (malam ? '#1e293b' : '#537391'));
          kotak(bxB - 1, yf + 11, 17, 2.2, '#f8fafc');
          cx.fillStyle = 'rgba(30,41,59,0.52)'; cx.fillRect(bxB, yf + 11.5, 15, 3.2);
          if ((fl + bk) % 3 === 0) bulat(bxB + 3, yf + 10.5, 2.2, malam ? '#14532d' : '#16a34a');
        }
      }
      kotak(x - 2, y - rh - 5, rw + 4, 5, '#57534e');
      teksPapan(x + 10, y - rh - 17, rw - 20, 11, 'RESIDENCE', malam ? '#fde68a' : '#ffffff', '#1e293b');
      /* Kanopi lobi porte-cochere + lampu sorot bawah */
      kotak(x - 2, y - 24, rw + 4, 4, '#292524');
      kotak(x + 6, y - 20, rw - 12, 20, malam ? '#fef3c7' : '#334155');
      kotak(x + 12, y - 18, rw - 24, 18, malam ? 'rgba(217,119,6,0.55)' : 'rgba(148,163,184,0.35)');
      potTrotoar(x + 9, y); potTrotoar(x + rw - 9, y);
    } else if (tipe === 4) {
      /* 4. Kafe & Coffeeshop Industrial Hits Jaksel (Kemang / Senopati) */
      rw = 78; rh = 104;
      var kfG = cx.createLinearGradient(x, y - rh, x, y);
      kfG.addColorStop(0, '#7c533c'); kfG.addColorStop(0.52, '#5c3d2e'); kfG.addColorStop(1, '#3f2e26');
      cx.fillStyle = kfG; cx.fillRect(x, y - rh, rw, rh);
      /* Lantai 2 beton ekspos modern + kisi hitam */
      kotak(x, y - rh, rw, 44, '#948b80');
      kotak(x + rw - 5, y - rh, 5, rh, 'rgba(15,23,42,0.24)');
      kotak(x - 2, y - rh - 5, rw + 4, 5, '#27272a');
      /* Jendela besar frame besi hitam lantai 2 */
      kotak(x + 7, y - rh + 9, rw - 16, 26, malam ? '#fef08a' : '#4b6584');
      cx.strokeStyle = '#18181b'; cx.lineWidth = 1.6; cx.strokeRect(x + 7, y - rh + 9, rw - 16, 26);
      for (var jk = 1; jk < 4; jk++) kotak(x + 7 + jk * ((rw - 16) / 4), y - rh + 9, 1.4, 26, '#18181b');
      /* Papan nama kafe kayu + lampu sorot */
      teksPapan(x + 5, y - 55, rw - 10, 12, 'KOPI & BISTRO', '#fef3c7', '#18181b');
      /* Etalase kaca tinggi lantai 1 dengan lampu gantung hangat di dalam */
      var kiG = cx.createLinearGradient(0, y - 40, 0, y);
      kiG.addColorStop(0, malam ? '#fed7aa' : '#94a3b8'); kiG.addColorStop(1, malam ? '#c2410c' : '#334155');
      cx.fillStyle = kiG; cx.fillRect(x + 6, y - 40, rw - 14, 40);
      cx.strokeStyle = '#18181b'; cx.lineWidth = 1.5; cx.strokeRect(x + 6, y - 40, rw - 14, 40);
      for (var lp = 0; lp < 3; lp++) {
        var lxP = x + 16 + lp * 20;
        kotak(lxP, y - 40, 1, 8, '#18181b');
        bulat(lxP + 0.5, y - 31, 3, malam ? '#fef08a' : '#f59e0b');
      }
      /* Awning kain + pot monstera */
      cx.fillStyle = '#14532d'; cx.beginPath(); cx.moveTo(x + 2, y - 42); cx.lineTo(x + rw - 4, y - 42); cx.lineTo(x + rw, y - 35); cx.lineTo(x - 1, y - 35); cx.closePath(); cx.fill();
      potTrotoar(x + 8, y); potTrotoar(x + rw - 10, y);
    } else if (tipe === 5) {
      /* 5. Gedung Bank / Menara Komersial Modern (podium batu + menara kaca biru-teal) */
      rw = 76; rh = 166;
      var bkG = cx.createLinearGradient(x, y - rh, x + rw, y);
      bkG.addColorStop(0, malam ? '#172554' : '#38bdf8');
      bkG.addColorStop(0.5, malam ? '#1e3a8a' : '#0369a1');
      bkG.addColorStop(1, malam ? '#0f172a' : '#1e3a5f');
      cx.fillStyle = bkG; cx.fillRect(x + 4, y - rh, rw - 8, rh - 36);
      /* Garis horizontal kaca menara + lampu LED vertikal */
      cx.fillStyle = 'rgba(255,255,255,0.22)';
      for (var by5 = y - rh + 10; by5 < y - 40; by5 += 12) cx.fillRect(x + 6, by5, rw - 12, 1.5);
      if (malam) {
        kotak(x + 5, y - rh + 4, 2.2, rh - 44, '#38bdf8');
        kotak(x + rw - 7.2, y - rh + 4, 2.2, rh - 44, '#38bdf8');
        for (var wy5 = y - rh + 14; wy5 < y - 44; wy5 += 12) if (acak(wy5 + idx) > 0.36) { cx.fillStyle = 'rgba(224,242,254,0.52)'; cx.fillRect(x + 11, wy5, rw - 22, 5); }
      }
      teksPapan(x + 8, y - rh - 12, rw - 16, 11, 'BANK TOWER', '#ffffff', '#1e3a8a');
      /* Podium granit mewah lantai dasar */
      kotak(x, y - 38, rw, 38, '#d6d3d1'); kotak(x + rw - 5, y - 38, 5, 38, 'rgba(15,23,42,0.22)');
      kotak(x - 2, y - 41, rw + 4, 4, '#78716c');
      kotak(x + 10, y - 30, rw - 20, 30, malam ? '#fef3c7' : '#334155');
      for (var kl = 0; kl < 4; kl++) kotak(x + 6 + kl * 20, y - 34, 4, 34, '#e7e5e4');
    } else {
      /* 0 & 6. Ruko Modern 3–4 Lantai Jakarta Selatan (Fatmawati / Tebet / Radio Dalam) */
      rw = 76; rh = tipe === 6 ? 128 : 114;
      var wc = tipe === 6 ? '#dfd3c3' : '#d8e0e8';
      var wg = cx.createLinearGradient(x, y - rh, x, y);
      wg.addColorStop(0, geserHex(wc, 14)); wg.addColorStop(1, geserHex(wc, -28));
      cx.fillStyle = wg; cx.fillRect(x, y - rh, rw, rh);
      /* Pilar sisi + bayangan kedalaman kanan */
      kotak(x, y - rh, 3, rh, geserHex(wc, 18));
      kotak(x + rw - 5, y - rh, 5, rh, 'rgba(15,23,42,0.22)');
      /* Lis atap + tandon air / parabola */
      kotak(x - 2, y - rh - 6, rw + 4, 6, geserHex(wc, -24));
      kotak(x - 3, y - rh - 7.5, rw + 6, 2, geserHex(wc, 22));
      if (tipe === 0) toren(x + rw - 14, y - rh - 7.5, '#2563eb');
      else parabola(x + 12, y - rh - 7.5);
      /* Jendela lantai atas + unit AC outdoor + balkon */
      for (var lv = 0; (y - rh + 12 + lv * 29) < y - 44; lv++) {
        var yw = y - rh + 12 + lv * 29;
        jendelaKusen(x + 8, yw, 25, 18, gp, acak(idx * 13 + lv) > 0.38, acak(idx + lv * 5) > 0.5, null);
        jendelaKusen(x + 41, yw, 25, 18, gp, acak(idx * 17 + lv) > 0.40, false, acak(idx * 3 + lv) > 0.5 ? '#f5e6c8' : null);
        kotak(x - 1, yw + 22, rw + 2, 2.5, geserHex(wc, 24));
        if (lv === 0) acOutdoor(x + rw - 13, yw + 13);
      }
      /* Papan toko LED & awning modern */
      var nmToko = NAMA_JAKSEL[(idx * 3 + (tipe === 6 ? 5 : 0)) % NAMA_JAKSEL.length];
      teksPapan(x + 4, y - 42, rw - 8, 11, nmToko, '#ffffff', neon);
      /* Papan gantung vertikal neon (blade sign khas ruko ramai Jaksel) */
      if (tipe === 6) {
        kotakBulat(x - 5, y - 78, 8, 28, 2, malam ? '#fde047' : neon);
        kotak(x - 3, y - 74, 4, 20, malam ? '#fef9c3' : 'rgba(255,255,255,0.45)');
      }
      cx.fillStyle = tipe === 6 ? '#0f766e' : '#991b1b';
      cx.beginPath(); cx.moveTo(x + 2, y - 29); cx.lineTo(x + rw - 2, y - 29); cx.lineTo(x + rw + 2, y - 22); cx.lineTo(x - 2, y - 22); cx.closePath(); cx.fill();
      /* Etalase lantai 1 + rolling door atas */
      var ig = cx.createLinearGradient(0, y - 22, 0, y);
      ig.addColorStop(0, malam ? '#fef08a' : '#cbd5e1'); ig.addColorStop(1, malam ? '#b45309' : '#475569');
      cx.fillStyle = ig; cx.fillRect(x + 6, y - 22, rw - 12, 22);
      cx.fillStyle = 'rgba(0,0,0,0.18)';
      for (var rj = y - 22; rj < y - 14; rj += 2.2) cx.fillRect(x + 6, rj, rw - 12, 0.7);
      kotak(x + rw / 2 - 1, y - 22, 2, 22, '#334155');
      potTrotoar(x + 6, y);
    }
    /* Garis bayangan kedalaman tipis tepat setinggi bangunan (tidak melayang di langit) */
    cx.fillStyle = 'rgba(8,12,20,0.18)';
    cx.fillRect(x, y - rh, 3, rh);
    /* Pantulan papan/lampu ke aspal basah */
    if (wet > 0.12) {
      cx.save(); cx.globalAlpha = Math.min(0.32, wet * 0.26 * kotaA);
      cx.fillStyle = malam ? '#fde68a' : neon; cx.fillRect(x + 8, roadTop + 4, rw - 16, 28);
      cx.restore();
    }
  }
  function gambarJalanHD(s, t, dt, cfg) {
    var pf60 = pantauPerforma60Fps(dt || 16);
    var m = (s.menit || 600) % 1440, gp = gelap(m);
    var cw = s.cuacaInfo, lvlHujan = cw ? (cw.hujan || 0) : (s.hujan || 0);
    var mendung = cw ? (cw.mendung || 0) : (lvlHujan > 0 ? 0.65 : 0);
    var kmh = Math.max(0, cfg.kmh != null ? cfg.kmh : 42);
    var hor = cfg.hor, jt = cfg.jalanTop, roadH = 98;

    /* 1. Continuous Smooth Biome Morphing (zero cuts!) */
    var keyT = kunciBiomaDari(cfg);
    var tgt = BIO_PRESET[keyT] || BIO_PRESET.mulus;
    /* P257 (Poin 8): Jika tidak hujan, jalanan 100% KERING (tidak ada genangan air / aspal basah fiktif)! */
    var tgtWet = lvlHujan > 0 ? Math.min(1, 0.68 + lvlHujan * 0.16) : 0;
    var tgtPud = lvlHujan > 0 ? Math.min(1, 0.70 + lvlHujan * 0.15) : 0;
    var kLerp = 1 - Math.exp(-Math.max(1, dt) * 0.0052);
    var kDry = lvlHujan === 0 ? (1 - Math.exp(-Math.max(1, dt) * 0.032)) : kLerp;
    bioCur.road = hdLerpRgb(bioCur.road, lvlHujan > 0 ? [tgt.road[0] * 0.74, tgt.road[1] * 0.76, tgt.road[2] * 0.80] : tgt.road, kLerp);
    bioCur.shoulder = hdLerpRgb(bioCur.shoulder, tgt.shoulder, kLerp);
    bioCur.hill1 = hdLerpRgb(bioCur.hill1, tgt.hill1, kLerp);
    bioCur.hill2 = hdLerpRgb(bioCur.hill2, tgt.hill2, kLerp);
    bioCur.kota = hdLerp(bioCur.kota, tgt.kota, kLerp);
    bioCur.hutan = hdLerp(bioCur.hutan, tgt.hutan, kLerp);
    bioCur.bukit = hdLerp(bioCur.bukit, tgt.bukit, kLerp);
    bioCur.laut = hdLerp(bioCur.laut, tgt.laut, kLerp);
    bioCur.holes = hdLerp(bioCur.holes, tgt.holes, kLerp);
    bioCur.mud = hdLerp(bioCur.mud, tgt.mud, kLerp);
    bioCur.bounce = hdLerp(bioCur.bounce, tgt.bounce, kLerp);
    bioCur.tol = hdLerp(bioCur.tol, tgt.tol, kLerp);
    bioCur.wet = hdLerp(bioCur.wet, tgtWet, kDry);
    bioCur.puddles = hdLerp(bioCur.puddles, tgtPud, kDry);
    if (lvlHujan === 0) {
      if (bioCur.wet < 0.03) bioCur.wet = 0;
      if (bioCur.puddles < 0.03) bioCur.puddles = 0;
    }

    /* Scroll, wheel rotation & road dx synced 1:1 to live km/j! */
    var dxRoad = dt * kmh * 0.0056;
    hdScroll += dt * kmh * 0.0032;
    hdArah = cfg.balik ? -1 : 1;
    var HS = hdArah * hdScroll;
    hdWheel += dt * Math.max(0, kmh) * 0.00052;

    var su = infoSuasanaDunia(s);
    /* 2. Langit Dinamis + Lapis 1 Awan Paralaks 2.5D + Volumetric Sunbeams */
    gambarLangit(m, t, s);
    gambarAwanParalaks25D(hor, gp, su, HS, mendung);
    var lSk = langit(m);
    if (gp < 0.45 && lvlHujan < 2) {
      cx.save();
      cx.globalAlpha = 0.14 * (1 - gp * 1.8) * (1 - mendung * 0.65);
      for (var rb = 0; rb < 3; rb++) {
        var rayG = cx.createLinearGradient(W * 0.84, 12, W * (0.18 + rb * 0.25), hor);
        rayG.addColorStop(0, '#fff7ed'); rayG.addColorStop(1, 'rgba(255,247,237,0)');
        cx.fillStyle = rayG;
        cx.beginPath();
        cx.moveTo(W * 0.80, 0); cx.lineTo(W * 0.96, 0);
        cx.lineTo(W * (0.34 + rb * 0.24), hor); cx.lineTo(W * (0.14 + rb * 0.24), hor);
        cx.closePath(); cx.fill();
      }
      cx.restore();
    }

    /* 3. P701: Pegunungan & Perbukitan Organik 3-Oktaf + Kabut Atmosferik Berjenjang */
    if (bioCur.bukit > 0.02 || bioCur.hutan > 0.02) {
      cx.save(); cx.globalAlpha = Math.min(1, Math.max(bioCur.bukit, bioCur.hutan * 0.78));
      var grH1 = cx.createLinearGradient(0, hor - 95, 0, hor);
      grH1.addColorStop(0, hdRgb(bioCur.hill1, 0.88));
      grH1.addColorStop(1, 'rgba(' + rgbStr3(_atmSmooth.fgRgb) + ',0.55)');
      cx.fillStyle = grH1;
      cx.beginPath(); cx.moveTo(0, hor);
      for (var hx1 = 0; hx1 <= W + 16; hx1 += 14) {
        var u1 = hx1 + HS * 0.08;
        var h1 = (28 + bioCur.bukit * 54) * (0.42 + 0.30 * Math.sin(u1 / 72) + 0.17 * Math.sin(u1 / 29 + 1.1) + 0.11 * Math.cos(u1 / 13 + 2.4));
        cx.lineTo(hx1, hor - Math.max(6, h1));
      }
      cx.lineTo(W, hor); cx.closePath(); cx.fill();
      var grH2 = cx.createLinearGradient(0, hor - 55, 0, hor);
      grH2.addColorStop(0, hdRgb(bioCur.hill2, 0.96));
      grH2.addColorStop(1, hdRgb([bioCur.hill2[0] * 0.72, bioCur.hill2[1] * 0.76, bioCur.hill2[2] * 0.72], 0.95));
      cx.fillStyle = grH2;
      cx.beginPath(); cx.moveTo(0, hor);
      for (var hx2 = 0; hx2 <= W + 14; hx2 += 12) {
        var u2 = hx2 + HS * 0.16;
        var h2 = (14 + bioCur.bukit * 28) * (0.44 + 0.28 * Math.sin(u2 / 46 + 1.4) + 0.18 * Math.sin(u2 / 19 + 0.6) + 0.10 * Math.cos(u2 / 9.5));
        cx.lineTo(hx2, hor - Math.max(4, h2));
      }
      cx.lineTo(W, hor); cx.closePath(); cx.fill();
      cx.restore();
    }
    if (bioCur.laut > 0.02) {
      cx.save(); cx.globalAlpha = bioCur.laut;
      var sg = cx.createLinearGradient(0, hor - 32, 0, hor + 2);
      sg.addColorStop(0, gp > 0.4 ? '#0c2742' : '#075985');
      sg.addColorStop(1, gp > 0.4 ? '#1e4066' : '#38bdf8');
      cx.fillStyle = sg; cx.fillRect(0, hor - 32, W, 34);
      cx.fillStyle = 'rgba(255,255,255,0.42)';
      for (var wv = 0; wv < 7; wv++) {
        var wx = (((wv * 64 - HS * 0.25) % (W + 64)) + W + 64) % (W + 64) - 24;
        cx.fillRect(wx, hor - 24 + (wv % 3) * 7, 22, 1.8);
      }
      cx.restore();
    }
    if (cfg.ikonAsal && cfg.u < 0.3) ikonKota(cfg.ikonAsal, 200 - cfg.u / 0.3 * 340, hor + 2, cfg.sk || 0.8, gp);
    if (cfg.ikonTujuan && cfg.u > 0.7) ikonKota(cfg.ikonTujuan, 160 + (1 - cfg.u) / 0.3 * 340, hor + 2, cfg.sk || 0.8, gp);

    /* 4. Bahu Jalan + Permukaan Aspal / Tanah (Transisi 100% Smooth Musim & Iklim P680) */
    var wrBahu = 'rgb(' + rgbStr3(_atmSmooth.bahuRgb) + ')';
    cx.fillStyle = wrBahu; cx.fillRect(0, hor, W, jt - hor + 4);
    if (bioCur.kota > 0.04 && bioCur.mud < 0.7) {
      cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, (bioCur.kota - 0.04) * 1.4) * (1 - bioCur.mud));
      var cTr = lerpRgb3(gp > 0.4 ? [52, 56, 64] : [172, 166, 155], gp > 0.4 ? [100, 116, 139] : [220, 230, 240], _atmSmooth.salju);
      cx.fillStyle = 'rgb(' + rgbStr3(cTr) + ')';
      cx.fillRect(0, hor + 2, W, jt - hor - 2);
      cx.fillStyle = 'rgba(0,0,0,0.22)'; cx.fillRect(0, hor + 2, W, 3);
      var gk = pmod(HS * 2.2, 24);
      cx.fillStyle = '#26292e'; cx.fillRect(0, jt - 5, W, 5);
      cx.strokeStyle = '#f3f1ea'; cx.lineWidth = 5; cx.setLineDash([12, 12]); cx.lineDashOffset = gk;
      cx.beginPath(); cx.moveTo(0, jt - 2.5); cx.lineTo(W, jt - 2.5); cx.stroke();
      cx.setLineDash([]);
      cx.restore();
    }
    /* P701: Permukaan aspal kontinu realistis (tanpa garis belah dua warna kaku!) dengan profil crown & bayangan selokan/kanstin */
    var rdTop = [bioCur.road[0] * 0.86, bioCur.road[1] * 0.86, bioCur.road[2] * 0.88];
    var rdMid = [bioCur.road[0] * 0.98, bioCur.road[1] * 0.98, bioCur.road[2] * 1.00];
    var rdBot = [bioCur.road[0] * 0.74, bioCur.road[1] * 0.74, bioCur.road[2] * 0.76];
    var gRoad = cx.createLinearGradient(0, jt, 0, jt + roadH);
    gRoad.addColorStop(0, hdRgb(rdTop));
    gRoad.addColorStop(0.10, hdRgb(rdMid));
    gRoad.addColorStop(0.50, hdRgb([rdMid[0] * 0.94, rdMid[1] * 0.94, rdMid[2] * 0.96]));
    gRoad.addColorStop(0.90, hdRgb(rdBot));
    gRoad.addColorStop(1, hdRgb([rdBot[0] * 0.82, rdBot[1] * 0.82, rdBot[2] * 0.84]));
    cx.fillStyle = gRoad; cx.fillRect(0, jt, W, roadH);
    /* Bayangan AO selokan tepi atas & bawah tempat aspal bertemu kanstin */
    var gGut = cx.createLinearGradient(0, jt, 0, jt + 8);
    gGut.addColorStop(0, 'rgba(6,10,16,0.36)'); gGut.addColorStop(1, 'rgba(6,10,16,0)');
    cx.fillStyle = gGut; cx.fillRect(0, jt, W, 8);
    /* Kanstin beton 3D (bevel terang di atas + wajah vertikal gelap + sambungan blok) */
    var cKerb = lerpRgb3(lvlHujan > 0 ? [44, 49, 55] : [132, 128, 120], [203, 213, 225], _atmSmooth.salju);
    var cKerbHi = lerpRgb3(lvlHujan > 0 ? [68, 74, 82] : [176, 172, 162], [232, 238, 246], _atmSmooth.salju);
    kotak(0, jt + roadH, W, 2, 'rgb(' + rgbStr3(cKerbHi) + ')');
    kotak(0, jt + roadH + 2, W, 4, 'rgb(' + rgbStr3(cKerb) + ')');
    /* Bahu rumput bawah + gradasi kedalaman foreground */
    var gRumB = cx.createLinearGradient(0, jt + roadH + 6, 0, H);
    gRumB.addColorStop(0, 'rgb(' + rgbStr3(_atmSmooth.rumputRgb) + ')');
    gRumB.addColorStop(1, 'rgb(' + rgbStr3([_atmSmooth.rumputRgb[0] * 0.72, _atmSmooth.rumputRgb[1] * 0.72, _atmSmooth.rumputRgb[2] * 0.72]) + ')');
    cx.fillStyle = gRumB; cx.fillRect(0, jt + roadH + 6, W, H - (jt + roadH + 6) + 40);
    /* Trotoar beton bertekstur realistis (pre-baked texTrotoarHD + sambungan ubin halus) */
    var tpY = jt + roadH + 6, tpH = 11;
    cx.fillStyle = lvlHujan > 0 ? '#393f46' : (gp > 0.45 ? '#525760' : '#b8b1a2'); cx.fillRect(0, tpY, W, tpH);
    if (texTrotoarHD) {
      var txTr0 = -pmod(HS * 1.75, 240);
      for (var txTr = txTr0 - 240; txTr < W + 240; txTr += 240) cx.drawImage(texTrotoarHD, txTr, tpY, 240, tpH);
    }
    cx.fillStyle = 'rgba(0,0,0,0.22)'; cx.fillRect(0, tpY + tpH - 1.5, W, 1.5);
    if (texTrotoarHD && bioCur.kota > 0.15 && bioCur.mud < 0.7) {
      cx.save(); cx.globalAlpha = Math.min(0.65, bioCur.kota * 0.65) * (1 - bioCur.mud);
      var txUp0 = -pmod(HS * 0.9, 240);
      for (var txUp = txUp0 - 240; txUp < W + 240; txUp += 240) cx.drawImage(texTrotoarHD, txUp, hor + 2, 240, Math.max(4, jt - hor - 6));
      cx.restore();
    }
    /* Garis tepi jalan termoplastik realistis */
    kotak(0, jt + 3, W, 2.0, 'rgba(241,245,249,' + (0.34 * (1 - bioCur.mud * 0.9)).toFixed(2) + ')');
    kotak(0, jt + roadH - 4, W, 2.2, 'rgba(241,245,249,' + (0.32 * (1 - bioCur.mud * 0.9)).toFixed(2) + ')');

    /* P521 + P671: rumpun rumput tepi jalan ter-batch 2 path (dari 60 draw call -> 2 draw call, +20 FPS di HP!) */
    var nRmp = Math.round(44 * pf60), rTop = jt + roadH + 20, rsp = W + 60;
    cx.lineWidth = 1.4;
    cx.strokeStyle = su.saljuLapis ? 'rgba(148,163,184,0.45)' : su.iklim === 'gurun' ? 'rgba(138,104,52,0.5)' : 'rgba(20,50,20,0.52)';
    cx.beginPath();
    for (var rt = 0; rt < nRmp; rt += 2) {
      var rz = 0.35 + acak(rt * 5 + 2) * 0.65, rys = rTop + rz * (H - rTop), rsz = 2 + rz * 5;
      var rxs = (acak(rt * 11 + 7) * rsp - HS * (0.6 + rz * 1.2)) % rsp; if (rxs < 0) rxs += rsp;
      cx.moveTo(rxs, rys); cx.lineTo(rxs - rsz * 0.6, rys - rsz * 1.6);
      cx.moveTo(rxs, rys); cx.lineTo(rxs + rsz * 0.2, rys - rsz * 1.9);
      cx.moveTo(rxs, rys); cx.lineTo(rxs + rsz * 0.8, rys - rsz * 1.3);
    }
    cx.stroke();
    cx.strokeStyle = su.saljuLapis ? 'rgba(226,232,240,0.45)' : su.iklim === 'gurun' ? 'rgba(217,179,124,0.4)' : 'rgba(150,200,110,0.34)';
    cx.beginPath();
    for (var rt2 = 1; rt2 < nRmp; rt2 += 2) {
      var rz2 = 0.35 + acak(rt2 * 5 + 2) * 0.65, rys2 = rTop + rz2 * (H - rTop), rsz2 = 2 + rz2 * 5;
      var rxs2 = (acak(rt2 * 11 + 7) * rsp - HS * (0.6 + rz2 * 1.2)) % rsp; if (rxs2 < 0) rxs2 += rsp;
      cx.moveTo(rxs2, rys2); cx.lineTo(rxs2 - rsz2 * 0.6, rys2 - rsz2 * 1.6);
      cx.moveTo(rxs2, rys2); cx.lineTo(rxs2 + rsz2 * 0.2, rys2 - rsz2 * 1.9);
      cx.moveTo(rxs2, rys2); cx.lineTo(rxs2 + rsz2 * 0.8, rys2 - rsz2 * 1.3);
    }
    cx.stroke();
    /* Kilau cakrawala basah + cermin langit halus di permukaan aspal saat hujan */
    if (bioCur.wet > 0.08 && bioCur.mud < 0.75) {
      var wFac = bioCur.wet * (1 - bioCur.mud * 0.9);
      var sheen = cx.createLinearGradient(0, jt, 0, jt + roadH * 0.75);
      var sRgb = _atmSmooth.senjaF > 0.12 ? '255,200,138' : (gp > 0.45 ? '110,145,195' : '212,232,250');
      sheen.addColorStop(0, 'rgba(' + sRgb + ',' + (0.24 * wFac).toFixed(3) + ')');
      sheen.addColorStop(0.55, 'rgba(' + sRgb + ',' + (0.10 * wFac).toFixed(3) + ')');
      sheen.addColorStop(1, 'rgba(' + sRgb + ',0)');
      cx.fillStyle = sheen; cx.fillRect(0, jt, W, roadH * 0.75);
    }

    /* P525 + P614 + P680: kabut kedalaman atmosfer 2 lapis di cakrawala — 100% smooth RGB lerp! */
    var fgH = hor + 6, fgG = cx.createLinearGradient(0, fgH - 94, 0, fgH + 6);
    var fgRgb = rgbStr3(_atmSmooth.fgRgb);
    var fgA = 0.30 + Math.min(0.18, _atmSmooth.hujan * 0.05 + _atmSmooth.salju * 0.12 + _atmSmooth.gurun * 0.06 + _atmSmooth.mendung * 0.06);
    fgG.addColorStop(0, 'rgba(' + fgRgb + ',0)');
    fgG.addColorStop(0.65, 'rgba(' + fgRgb + ',' + (fgA * 0.58).toFixed(3) + ')');
    fgG.addColorStop(1, 'rgba(' + fgRgb + ',' + fgA.toFixed(3) + ')');
    cx.fillStyle = fgG; cx.fillRect(0, fgH - 94, W, 100);
    /* P526: cahaya matahari hangat di siang hari, makin lembut saat dingin/malam */
    var hangat = Math.max(0, 1 - gp * 2.4) * (1 - _atmSmooth.hujan * 0.14) * (1 - _atmSmooth.dingin * 0.65);
    if (hangat > 0.01) {
      var cHang = lerpRgb3([255, 236, 190], [255, 214, 138], Math.max(_atmSmooth.gurun, _atmSmooth.senjaF));
      cx.fillStyle = 'rgba(' + rgbStr3(cHang) + ',' + ((0.055 + _atmSmooth.gurun * 0.025 + _atmSmooth.senjaF * 0.04) * hangat).toFixed(3) + ')';
      cx.fillRect(0, 0, W, H);
    }
    /* 5. Crossfade 100% Smooth antara Kota/Panorama Gunung & Pedesaan (tanpa pop-in mendadak!) */
    var desaA = _atmSmooth.desa;
    var kotaLayerA = 1 - desaA;
    if (kotaLayerA > 0.02) {
      cx.save(); cx.globalAlpha = kotaLayerA;
      gambarPanoramaGunungRegional(hor + 4, gp, su, HS);
      if (bioCur.kota > 0.02) {
        var profHD = profilKotaVisual(s);
        if (profHD && profHD.id !== 'kota_umum' && profHD.id !== 'desa' && profHD.id !== 'kabupaten') {
          cx.save(); cx.globalAlpha = kotaLayerA * Math.min(1, bioCur.kota * 0.92);
          gambarSkylineKotaKhas(profHD, m, hor + 2, t, HS);
          cx.restore();
        } else {
          gambarSkylineJauh(hor + 2, gp, bioCur.kota * kotaLayerA);
        }
        /* Kabut pemisah kedalaman atmosferik antara skyline jauh dan bangunan pinggir jalan */
        var sepG = cx.createLinearGradient(0, hor - 62, 0, hor + 5);
        sepG.addColorStop(0, 'rgba(' + fgRgb + ',0)');
        sepG.addColorStop(1, 'rgba(' + fgRgb + ',' + ((0.34 + gp * 0.08) * kotaLayerA).toFixed(3) + ')');
        cx.fillStyle = sepG; cx.fillRect(0, hor - 62, W, 67);

        cx.save(); cx.globalAlpha = bioCur.kota * kotaLayerA;
        var spanRk = Math.ceil((W + 160) / 76) * 76;
        var nRuko = Math.round(spanRk / 76);
        for (var rk = 0; rk < nRuko; rk++) {
          var rx = pmod(rk * 76 - HS * 0.48, spanRk) - 76;
          if (su.iklim !== 'asean') {
            gambarBangunanRegional(rx, hor + 2, rk, jt, gp, bioCur.wet, bioCur.kota, su);
          } else {
            gambarRukoHD(rx, hor + 2, rk + (su.seedKota % 7), jt, gp, bioCur.wet, bioCur.kota);
          }
        }
        var aoGr = cx.createLinearGradient(0, hor - 2, 0, hor + 10);
        aoGr.addColorStop(0, 'rgba(15,23,42,' + (gp > 0.4 ? '0.44' : '0.28') + ')');
        aoGr.addColorStop(1, 'rgba(15,23,42,0)');
        cx.fillStyle = aoGr; cx.fillRect(0, hor - 2, W, 12);
        if (s.ramadan && (su.iklim === 'asean' || su.iklim === 'gurun')) { cx.save(); cx.translate(-pmod(HS * 0.5, W + 44), 0); gambarStandTakjil(hor + 10, m, t); cx.restore(); }
        cx.restore();
      }
      cx.restore();
    }
    if (desaA > 0.02) {
      cx.save(); cx.globalAlpha = desaA;
      gambarDesaRegional(hor + 2, gp, HS, su);
      cx.restore();
    }
    if (kotaLayerA > 0.15 && bioCur.kota > 0.5 && bioCur.laut < 0.3) {
      cx.save(); cx.globalAlpha = kotaLayerA;
      var nPohon = Math.ceil((W + 120) / 190) + 1;
      for (var tk = 0; tk < nPohon; tk++) {
        var tkx = (((tk * (W + 120) / nPohon + 40 - HS * 1.0) % (W + 120)) + W + 120) % (W + 120) - 50;
        pohonKota(tkx, jt - 6, 0.9 + (tk % 2) * 0.12, gp, su);
      }
      cx.restore();
    } else if (kotaLayerA > 0.15 && (bioCur.hutan > 0.02 || bioCur.laut > 0.02)) {
      cx.save(); cx.globalAlpha = Math.min(1, bioCur.hutan + bioCur.laut * 0.9) * kotaLayerA;
      for (var tr = 0; tr < 9; tr++) {
        var tx = (((tr * 52 - HS * 0.62) % (W + 60)) + W + 60) % (W + 60) - 24;
        if (bioCur.laut > 0.55 || su.iklim === 'gurun') {
          pohonKota(tx, hor + 4, 0.85 + (tr % 3) * 0.1, gp, su.iklim === 'gurun' ? su : { iklim: 'gurun', musimKode: 'kemarau' });
        } else {
          pohonKota(tx, hor + 4, 0.82 + (tr % 3) * 0.1, gp, su);
        }
      }
      cx.restore();
    }
    if (bioCur.tol > 0.25) {
      cx.save(); cx.globalAlpha = bioCur.tol;
      kotak(0, jt - 2, W, 3.5, '#cbd5e1');
      var gTol = pmod(HS * 1.9, 120);
      for (var xTol = -120; xTol < W + 120; xTol += 120) {
        var lxT = xTol - gTol;
        kotak(lxT, jt - 46, 3, 48, '#64748b'); kotak(lxT, jt - 46, 16, 3, '#64748b');
        if (gp > 0.22) {
          /* Kerucut sorot lampu tol + pendar di aspal & refleksi aspal basah */
          var gConeT = cx.createLinearGradient(lxT + 14, jt - 43, lxT + 14, jt + 24);
          gConeT.addColorStop(0, 'rgba(255,224,148,' + (0.34 * gp).toFixed(3) + ')');
          gConeT.addColorStop(1, 'rgba(255,224,148,0)');
          cx.fillStyle = gConeT;
          cx.beginPath(); cx.moveTo(lxT + 10, jt - 43); cx.lineTo(lxT + 18, jt - 43); cx.lineTo(lxT + 42, jt + 22); cx.lineTo(lxT - 14, jt + 22); cx.closePath(); cx.fill();
          var glT = cx.createRadialGradient(lxT + 14, jt - 43, 1, lxT + 14, jt - 43, 30);
          glT.addColorStop(0, 'rgba(255,232,168,' + (0.62 * gp).toFixed(2) + ')');
          glT.addColorStop(1, 'rgba(255,224,148,0)');
          cx.fillStyle = glT; cx.beginPath(); cx.arc(lxT + 14, jt - 43, 30, 0, Math.PI * 2); cx.fill();
          if (bioCur.wet > 0.12) {
            var gWrT = cx.createLinearGradient(lxT + 14, jt + 4, lxT + 14, jt + 44);
            gWrT.addColorStop(0, 'rgba(255,224,148,' + (0.32 * bioCur.wet * gp).toFixed(3) + ')');
            gWrT.addColorStop(1, 'rgba(255,224,148,0)');
            cx.fillStyle = gWrT; cx.fillRect(lxT + 8, jt + 4, 12, 40);
          }
        }
      }
      cx.restore();
    } else if (gp > 0.28 || bioCur.kota > 0.35) {
      var gLp = pmod(HS * 1.6, 150);
      for (var xLp = -150; xLp < W + 150; xLp += 150) {
        var pxL = xLp - gLp;
        cx.fillStyle = '#475569'; cx.fillRect(pxL, jt - 50, 3, 50); kotak(pxL - 1.5, jt - 6, 6, 6, '#334155');
        cx.strokeStyle = '#475569'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(pxL + 1.5, jt - 50); cx.quadraticCurveTo(pxL + 2, jt - 56, pxL + 12, jt - 54); cx.stroke();
        kotakBulat(pxL + 7, jt - 55.5, 10, 3.4, 1.5, '#1f2937'); kotak(pxL + 8, jt - 52.4, 8, 1.2, gp > 0.22 ? '#fde68a' : '#cbd5e1');
        if (gp > 0.22) {
          /* Sorot kerucut lampu jalan menerangi trotoar & aspal */
          var gConeL = cx.createLinearGradient(pxL + 12, jt - 52, pxL + 12, jt + 24);
          gConeL.addColorStop(0, 'rgba(255,218,136,' + (0.30 * gp).toFixed(3) + ')');
          gConeL.addColorStop(1, 'rgba(255,218,136,0)');
          cx.fillStyle = gConeL;
          cx.beginPath(); cx.moveTo(pxL + 8, jt - 52); cx.lineTo(pxL + 16, jt - 52); cx.lineTo(pxL + 42, jt + 22); cx.lineTo(pxL - 18, jt + 22); cx.closePath(); cx.fill();
          var gHal = cx.createRadialGradient(pxL + 11, jt - 45, 1, pxL + 11, jt - 45, 32);
          gHal.addColorStop(0, 'rgba(255,224,148,' + (0.58 * gp).toFixed(2) + ')');
          gHal.addColorStop(1, 'rgba(255,218,136,0)');
          cx.fillStyle = gHal; cx.beginPath(); cx.arc(pxL + 11, jt - 45, 32, 0, Math.PI * 2); cx.fill();
          /* Pool cahaya di permukaan aspal + refleksi vertikal aspal basah saat hujan */
          cx.save();
          cx.fillStyle = 'rgba(255,226,158,' + (0.16 * gp).toFixed(3) + ')';
          cx.beginPath(); cx.ellipse(pxL + 12, jt + 14, 24, 5.5, 0, 0, Math.PI * 2); cx.fill();
          if (bioCur.wet > 0.12) {
            var gWrL = cx.createLinearGradient(pxL + 12, jt + 6, pxL + 12, jt + 52);
            gWrL.addColorStop(0, 'rgba(255,224,146,' + (0.36 * bioCur.wet * gp).toFixed(3) + ')');
            gWrL.addColorStop(1, 'rgba(255,224,146,0)');
            cx.fillStyle = gWrL;
            cx.fillRect(pxL + 6, jt + 6, 12, 46);
          }
          cx.restore();
        }
      }
    }

    /* 6. Tekstur Agregat Aspal Kasar & Retakan Halus (Pre-Baked Offscreen 120 FPS!) */
    var texUse = bioCur.mud > 0.55 ? (texTanahHD || texAspalHD) : texAspalHD;
    if (texUse) {
      var twU = texUse.width || 320;
      var gx0 = -pmod(HS * 1.75, twU);
      for (var gx = gx0 - twU; gx < W + twU; gx += twU) cx.drawImage(texUse, gx, jt, twU, Math.min(220, roadH));
    }

    /* P252 + P671: Marka & Patok Pinggir Jalan Autentik Per Kawasan Dunia (ID / Eropa / Asia Timur / Timteng / Afrika) */
    if (bioCur.mud < 0.80) {
      cx.save(); cx.globalAlpha = Math.max(0, (1 - bioCur.mud * 1.25) * (1 - bioCur.holes * 0.52));
      var markaTengah = (bioCur.tol > 0.4 || su.iklim === 'asia_timur' || su.iklim === 'amerika' || su.iklim === 'latam') ? '#fde047' : '#f1f5f9';
      cx.fillStyle = markaTengah;
      var mOff = pmod(HS * 1.75, 72);
      for (var mx = -72; mx < W + 72; mx += 72) {
        var mrx = mx - mOff;
        cx.fillStyle = markaTengah; cx.fillRect(mrx, jt + 47.5, 34, 3.2);
        /* Mata kucing / cat's-eye reflektor jalan (mengilap emas/putih saat senja & malam!) */
        var studX = mrx + 53;
        cx.fillStyle = gp > 0.25 ? (markaTengah === '#fde047' ? '#fde047' : '#e0f2fe') : '#94a3b8';
        cx.fillRect(studX - 2, jt + 48, 4, 2.4);
        if (gp > 0.25) {
          cx.fillStyle = markaTengah === '#fde047' ? ('rgba(253,224,71,' + (0.42 * gp).toFixed(2) + ')') : ('rgba(224,242,254,' + (0.40 * gp).toFixed(2) + ')');
          cx.beginPath(); cx.arc(studX, jt + 49.2, 4.8, 0, Math.PI * 2); cx.fill();
        }
      }
      if (bioCur.tol > 0.4 || su.iklim === 'afrika' || su.iklim === 'eropa') {
        cx.fillStyle = su.iklim === 'afrika' ? 'rgba(250,204,21,0.82)' : 'rgba(255,255,255,0.75)';
        cx.fillRect(0, jt + 4, W, 2.2); cx.fillRect(0, jt + roadH - 6, W, 2.2);
      }
      /* Patok reflektor regional di bahu atas jalan */
      var pStep = 140, pOff = pmod(HS * 1.75, pStep);
      for (var pxR = -pStep; pxR < W + pStep; pxR += pStep) {
        var xr = pxR - pOff;
        if (su.iklim === 'eropa') {
          /* Leitpfosten Eropa (putih + pita hitam + reflektor oranye/merah) */
          kotak(xr, jt - 12, 3.5, 11, '#f8fafc'); kotak(xr, jt - 10, 3.5, 3, '#0f172a'); kotak(xr + 0.5, jt - 8.5, 2.5, 1.5, gp > 0.25 ? '#fb923c' : '#ef4444');
        } else if (su.iklim === 'gurun') {
          /* Patok chevron gurun merah-putih */
          kotak(xr, jt - 10, 4, 9, '#ef4444'); kotak(xr, jt - 7, 4, 3, '#f8fafc');
        } else if (su.iklim === 'asia_timur') {
          /* Guardrail tiang putih-kuning modern */
          kotak(xr, jt - 9, 3, 8, '#e2e8f0'); kotak(xr, jt - 9, 3, 2, '#facc15');
        } else {
          /* Patok KM Nusantara / Afrika */
          kotak(xr, jt - 9, 4.5, 8, '#f8fafc'); kotak(xr, jt - 9, 4.5, 2.5, su.iklim === 'afrika' ? '#eab308' : '#16a34a');
        }
      }
      cx.restore();
    }
    /* B) Jalan Tanah Merah Laterit Kalimantan: alur roda lumpur dalam, kerikil batu, & kubangan lumpur */
    if (bioCur.mud > 0.08) {
      cx.save();
      cx.globalAlpha = bioCur.mud * 0.65;
      /* Warna tanah merah laterit khas pedalaman Kalimantan (lebih gelap & licin saat hujan) */
      cx.fillStyle = lvlHujan > 0 ? 'rgba(94,48,24,0.48)' : 'rgba(156,82,42,0.42)';
      cx.fillRect(0, jt, W, roadH);
      /* Alur ban truk sawit/tambang bergelombang */
      cx.fillStyle = lvlHujan > 0 ? '#2b160a' : '#4a2812';
      cx.fillRect(0, jt + 22, W, 10); cx.fillRect(0, jt + 54, W, 11);
      /* Batu koral / kerikil kasar & bekas gundukan tanah di tengah jalan tanah */
      var gKer = pmod(HS * 1.75, 92);
      for (var kr = -92; kr < W + 92; kr += 46) {
        var kx = kr - gKer;
        var kHash = Math.abs(Math.floor((HS * 1.75 + kr) / 46));
        cx.fillStyle = kHash % 2 ? '#785136' : '#a67b5b';
        cx.beginPath(); cx.ellipse(kx + 18, jt + 38 + (kHash % 3) * 5, 5 + (kHash % 4), 2.4, 0, 0, Math.PI * 2); cx.fill();
        cx.fillStyle = '#5c4033';
        cx.fillRect(kx + 32, jt + 14 + (kHash % 5) * 14, 3.2, 2.0);
        cx.fillRect(kx + 11, jt + 68 + (kHash % 3) * 7, 2.6, 1.8);
      }
      cx.restore();
    }
    /* C) Variasi Tambalan Aspal, Retak Buaya, Lubang Dangkal, Kawah Dalam + Rambu Kayu di Jalan Bergelombang & Rusak! */
    if (bioCur.holes > 0.16 && bioCur.mud < 0.82) {
      cx.save();
      var segStep = bioCur.holes > 0.65 ? 88 : 132;
      var scrollPx = HS * 1.75;
      var firstSeg = Math.floor(scrollPx / segStep) - 1;
      var countSeg = Math.ceil(W / segStep) + 3;
      for (var si = 0; si < countSeg; si++) {
        var idSeg = firstSeg + si;
        var sxH = idSeg * segStep - scrollPx;
        var hSeed = Math.abs((idSeg * 73856093) ^ (idSeg * 19349663)) % 100;
        var laneY = jt + 16 + (hSeed % 5) * 14;
        if (bioCur.holes < 0.45 && hSeed > 45) continue; /* jalan kota/mulus jarang lubang, hanya sesekali tambalan/retak */
        if (hSeed % 4 === 0) {
          /* 1) Tambalan aspal hotmix kotak gelap + garis aspal cair */
          cx.globalAlpha = Math.min(0.82, bioCur.holes * 0.85);
          cx.fillStyle = '#24272c';
          cx.fillRect(sxH, laneY, 26 + (hSeed % 18), 11 + (hSeed % 7));
          cx.strokeStyle = 'rgba(10,12,16,0.75)'; cx.lineWidth = 1.2;
          cx.strokeRect(sxH, laneY, 26 + (hSeed % 18), 11 + (hSeed % 7));
        } else if (hSeed % 4 === 1) {
          /* 2) Retak buaya / retak aspal bercabang */
          cx.globalAlpha = Math.min(0.75, bioCur.holes * 0.85);
          cx.strokeStyle = 'rgba(15,17,21,0.8)'; cx.lineWidth = 1.1;
          cx.beginPath();
          cx.moveTo(sxH, laneY); cx.lineTo(sxH + 10, laneY + 4); cx.lineTo(sxH + 22, laneY + 1);
          cx.moveTo(sxH + 10, laneY + 4); cx.lineTo(sxH + 15, laneY + 11);
          cx.moveTo(sxH + 16, laneY + 3); cx.lineTo(sxH + 26, laneY + 8);
          cx.stroke();
        } else if (hSeed % 4 === 2) {
          /* 3) Lubang aspal berkerikil (tepi aspal pecah + dasar tanah/koral) */
          cx.globalAlpha = Math.min(0.92, bioCur.holes * 0.95);
          var rxL = 10 + (hSeed % 9), ryL = 3.8 + (hSeed % 3);
          cx.fillStyle = '#181a1e';
          cx.beginPath(); cx.ellipse(sxH + 18, laneY + 4, rxL + 2.5, ryL + 1.4, 0, 0, Math.PI * 2); cx.fill();
          cx.fillStyle = lvlHujan > 0 ? '#5c4732' : '#7a5a3a';
          cx.beginPath(); cx.ellipse(sxH + 18, laneY + 4.4, rxL, ryL, 0, 0, Math.PI * 2); cx.fill();
          if (lvlHujan > 0 || bioCur.wet > 0.5) {
            cx.fillStyle = 'rgba(148,163,184,0.45)';
            cx.beginPath(); cx.ellipse(sxH + 17, laneY + 4.2, rxL * 0.72, ryL * 0.62, 0, 0, Math.PI * 2); cx.fill();
          }
        } else if (bioCur.holes > 0.55) {
          /* 4) Kawah lubang dalam di jalan rusak berat + rambu kayu/ban bekas penanda khas Indonesia! */
          cx.globalAlpha = 0.95;
          var rxD = 15 + (hSeed % 8), ryD = 5.2 + (hSeed % 3);
          cx.fillStyle = '#141518';
          cx.beginPath(); cx.ellipse(sxH + 20, laneY + 5, rxD + 3, ryD + 1.8, 0, 0, Math.PI * 2); cx.fill();
          cx.fillStyle = lvlHujan > 0 ? '#422d1a' : '#6b4423';
          cx.beginPath(); cx.ellipse(sxH + 20, laneY + 5.6, rxD, ryD, 0, 0, Math.PI * 2); cx.fill();
          /* Aspal terkelupas di sekitar lubang */
          cx.fillStyle = '#3f3f46';
          cx.fillRect(sxH + 6, laneY + 1, 5, 2.5); cx.fillRect(sxH + 31, laneY + 7, 4, 2.2);
          /* Penanda lubang (tonggak kayu + plastik merah / ban bekas di pinggir lubang parah) */
          if (hSeed % 8 === 3) {
            cx.strokeStyle = '#78350f'; cx.lineWidth = 1.6;
            cx.beginPath(); cx.moveTo(sxH + 20, laneY + 4); cx.lineTo(sxH + 22, laneY - 12); cx.stroke();
            cx.fillStyle = '#ef4444'; cx.beginPath(); cx.moveTo(sxH + 22, laneY - 12); cx.lineTo(sxH + 29, laneY - 9); cx.lineTo(sxH + 22, laneY - 6); cx.closePath(); cx.fill();
          }
        }
      }
      cx.restore();
    }

    /* 7. GENANGAN AIR REFLEKTIF (HANYA SAAT HUJAN!) + PENGEMUDI PINTAR MENGHINDARI LUBANG GENANGAN! */
    var fTireX = cfg.frontTireX, rTireX = cfg.rearTireX, tireY = cfg.tireY;
    var tgtSwerve = 0;
    for (var pi = 0; pi < hdPuddles.length; pi++) {
      var p = hdPuddles[pi];
      p.x -= hdArah * dxRoad;
      if (hdArah > 0 ? p.x < -p.rx - 24 : p.x > W + p.rx + 24) {
        p.x = hdArah > 0 ? W + 45 + Math.random() * 110 : -45 - Math.random() * 110;
        p.rx = 22 + Math.random() * 18;
        p.ry = 5.4 + Math.random() * 2.4;
        p.yOff = 24 + Math.random() * 34;
      }
      if (bioCur.puddles > 0.08 && lvlHujan > 0) {
        var py = jt + p.yOff;
        cx.save();
        /* P662: Genangan air aspal basah realistis (gelap reflektif menyatu dengan aspal, BUKAN oval biru terang seperti stiker!) */
        cx.globalAlpha = Math.min(0.68, bioCur.puddles * 0.65);
        cx.fillStyle = bioCur.mud > 0.5 ? 'rgba(38,22,10,0.68)' : 'rgba(10,14,20,0.58)';
        cx.beginPath(); cx.ellipse(p.x, py, p.rx + 3.5, p.ry + 1.8, 0, 0, Math.PI * 2); cx.fill();
        var pg = cx.createLinearGradient(p.x - p.rx, py - p.ry, p.x + p.rx, py + p.ry);
        if (bioCur.mud > 0.55) {
          pg.addColorStop(0, 'rgba(84,56,34,0.72)'); pg.addColorStop(0.5, 'rgba(138,112,84,0.56)'); pg.addColorStop(1, 'rgba(58,38,22,0.72)');
        } else if (gp > 0.35) {
          pg.addColorStop(0, 'rgba(18,28,44,0.72)'); pg.addColorStop(0.5, 'rgba(56,78,108,0.48)'); pg.addColorStop(1, 'rgba(16,24,38,0.72)');
        } else {
          pg.addColorStop(0, 'rgba(34,44,58,0.56)'); pg.addColorStop(0.5, 'rgba(128,154,178,0.44)'); pg.addColorStop(1, 'rgba(30,40,54,0.56)');
        }
        cx.fillStyle = pg;
        cx.beginPath(); cx.ellipse(p.x, py, p.rx, p.ry, 0, 0, Math.PI * 2); cx.fill();
        cx.strokeStyle = 'rgba(226,238,252,0.22)'; cx.lineWidth = 0.8;
        cx.beginPath(); cx.ellipse(p.x, py - 0.5, p.rx * 0.78, p.ry * 0.58, 0, Math.PI * 1.15, Math.PI * 1.85); cx.stroke();
        cx.restore();

        /* P257 (Poin 8): Deteksi genangan di depan & belok halus menghindar (tidak menabrak lubang basah seperti bot!) */
        if (cfg.vehX != null && cfg.vehY != null && kmh > 6) {
          var dxPud = p.x - cfg.vehX;
          if (dxPud > -38 && dxPud < 118 && Math.abs(py - cfg.vehY) < 15) {
            /* Pilih sisi yang aman di dalam lajur kiri (atas atau bawah genangan) */
            var ruangAtas = (py - (jt + 18));
            tgtSwerve = ruangAtas >= 16 ? -Math.min(13, (15 - (cfg.vehY - py)) * 0.72 + 7) : Math.min(12, (15 - (py - cfg.vehY)) * 0.72 + 7);
          }
        }
      }
    }
    bioCur.swerveY = hdLerp(bioCur.swerveY || 0, tgtSwerve, 1 - Math.exp(-Math.max(1, dt) * 0.0085));
    var tireYActual = tireY != null ? (tireY + (bioCur.swerveY || 0)) : null;
    if (bioCur.puddles > 0.06 && tireYActual != null) {
      for (var pi2 = 0; pi2 < hdPuddles.length; pi2++) {
        var p2 = hdPuddles[pi2], py2 = jt + p2.yOff;
        if (fTireX != null && Math.abs(fTireX - p2.x) < p2.rx * 0.72 && Math.abs(tireYActual - py2) < 7.5) {
          spawnCipratan(fTireX - 3, tireYActual, kmh, bioCur.mud > 0.5);
        }
        if (rTireX != null && Math.abs(rTireX - p2.x) < p2.rx * 0.72 && Math.abs(tireYActual - py2) < 7.5) {
          spawnCipratan(rTireX - 3, tireYActual, kmh, bioCur.mud > 0.5);
        }
      }
    }

    /* Riak air mengembang di genangan */
    for (var ri = hdRipples.length - 1; ri >= 0; ri--) {
      var rp = hdRipples[ri];
      rp.x -= hdArah * dxRoad * 0.85;
      rp.r += dt * 0.026;
      rp.life -= dt * 0.0022;
      if (rp.life <= 0 || rp.r <= 0.1) { hdRipples.splice(ri, 1); continue; }
      cx.strokeStyle = bioCur.mud > 0.5
        ? ('rgba(180,140,100,' + (rp.life * 0.65).toFixed(2) + ')')
        : ('rgba(224,242,254,' + (rp.life * 0.68).toFixed(2) + ')');
      cx.lineWidth = 1.15;
      cx.beginPath(); cx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.3, 0, 0, Math.PI * 2); cx.stroke();
    }

    /* P664: Papan rambu jalan khas negara + Atmosfer Golden Hour, Kabut Pagi & Salju Halus */
    gambarRambuJalanRegional(HS, jt, hor, gp, su, s);
    gambarAtmosferLanjut25D(m, gp, hor, jt, roadH, HS, su, bioCur, t);

    /* Papan rambu jalan (Travel) */
    if (cfg.rambuTeks && cfg.rambuX != null) {
      kotak(cfg.rambuX + 54, jt - 18, 4, 24, '#64748b');
      kotakBulat(cfg.rambuX, jt - 40, 116, 22, 5, '#0f766e');
      cx.font = '800 10.5px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#fff';
      cx.fillText(cfg.rambuTeks, cfg.rambuX + 58, jt - 29);
    }

    selimutMalam(gp, 0.34);

    /* P658 (Tahap 4): Zona Jembatan Kabel & Terowongan Berlampu (transisi mulus di tol/bukit/pesisir) */
    gambarTerowonganJembatan25D(HS, jt, roadH, hor, gp, bioCur, su, kmh);

    /* P657 (Tahap 3): Bayangan matahari dinamis + Sorot lampu mobil di aspal + Pantulan aspal basah (kota, lampu depan & lampu rem) */
    gambarPencahayaanAspal25D(m, gp, jt, roadH, HS, bioCur, cfg, s, t);

    /* P658 (Tahap 4): 4 Musim Hidup (Sakura/Daun Gugur, Salju, Asap Knalpot Dingin, Fatamorgana Gurun) + Speed Feel & Tetesan Hujan Lensa */
    gambarPartikelMusim25D(su, gp, jt, roadH, kmh, t, cfg, bioCur);
    /* P659 + P673: Event Lalu Lintas Aktif (Strobo Ambulans/Polisi Regional!) + Kilap/Kotor Mobil + Embun Kaca */
    gambarLaluLintasDarurat25D(jt, roadH, gp, bioCur, t, kmh, HS, su);
    gambarKondisiBodiMobil25D(cfg, s, gp, t, bioCur);
    gambarKacaKabin25D(s, lvlHujan, su, gp, t, cfg);
    gambarEfekKecepatan25D(kmh, jt, roadH, t, lvlHujan, cfg);

    /* Lapis 5 Paralaks 2.5D (Foreground): patok reflektor / rumput tepi bawah yang melintas cepat untuk rasa kedalaman */
    gambarLapisanDepan25D(jt + roadH, gp, su, HS, bioCur);

    /* P155 + P371: shock masih bagus & shock upgrade (Ohlins/RCB) = badan mobil/motor super stabil di jalan rusak/berlubang */
    var kdRedam = cfg.kdSusp || s.motor || s.mobil;
    var spRedam = kdRedam && (kdRedam.suspensi == null ? 100 : kdRedam.suspensi) > 0 ? 100 : 0;
    var hasShockUpg = !!(kdRedam && kdRedam.modif && kdRedam.modif.shock_ohlins);
    var redam = (1 - 0.9 * spRedam / 100) * (hasShockUpg ? 0.25 : 1);
    var goyang = Math.sin(t / (bioCur.holes > 0.5 ? 52 : 88)) * bioCur.bounce * Math.min(1.4, kmh / 26 + 0.25) * redam;
    var swerveStab = (bioCur.swerveY || 0) * (hasShockUpg ? 0.28 : 1);
    return { goyang: goyang, swerveY: swerveStab, wheel: hdWheel, dxRoad: dxRoad, gp: gp };
  }
  function gambarCipratanHD(dt) {
    for (var si = hdSplashes.length - 1; si >= 0; si--) {
      var sp = hdSplashes[si];
      sp.x += sp.vx * (dt * 0.06);
      sp.y += sp.vy * (dt * 0.06);
      sp.vy += 0.13 * (dt * 0.06);
      sp.life -= dt * 0.0026;
      if (sp.life <= 0) { hdSplashes.splice(si, 1); continue; }
      cx.fillStyle = sp.mud
        ? ('rgba(116,74,40,' + (sp.life * 0.9).toFixed(2) + ')')
        : ('rgba(220,244,255,' + (sp.life * 0.9).toFixed(2) + ')');
      cx.beginPath(); cx.arc(sp.x, sp.y, sp.r * sp.life + 0.55, 0, Math.PI * 2); cx.fill();
    }
    if (hdSplashes.length > 96) hdSplashes.splice(0, hdSplashes.length - 96);
  }
  function gambarBloomLampuRem(x, y, gp) {
    var tb = cx.createRadialGradient(x, y, 1, x, y, 20);
    tb.addColorStop(0, 'rgba(239,68,68,' + (0.48 + gp * 0.35).toFixed(2) + ')');
    tb.addColorStop(1, 'rgba(239,68,68,0)');
    cx.fillStyle = tb; cx.beginPath(); cx.arc(x, y, 20, 0, Math.PI * 2); cx.fill();
  }

  /* P431: linimasa berangkat dari pangkalan (motor) */
  var berangkatHD = null;
  function amanKeluar() { /* tidak ada kendaraan yang akan melintas di jalur keluar & putar selama ±3 detik */
    for (var i = 0; i < anim.motor.length; i++) {
      var mt = anim.motor[i];
      for (var tau = 0; tau <= 2.8; tau += 0.14) {
        var xF = mt.x + mt.arah * mt.v * tau;
        if (mt.jalur === 1 && xF > W * 0.5 - 140 && xF < W * 0.74 + 300) return false;
        if (mt.jalur === 0 && xF > W * 0.5 - 300 && xF < W * 0.74 + 140) return false;
      }
    }
    return true;
  }
  function hitungBerangkat(s, jalan) {
    var f = s.ojek, now = Date.now(), mulai = now - (f.dtk || 0) * 1000;
    if (!berangkatHD || berangkatHD.key !== f.kunci) berangkatHD = { key: f.kunci, fase: 'siap', tFase: mulai };
    var b = berangkatHD, d = (now - b.tFase) / 1000, x0 = W * 0.74, yR = jalan + 112;
    var r = { x: x0, y: yR, naik: false, jalan: false, std: 1, sx: 1, rot: 0, sein: false, jalanOrang: null };
    var tJl = 1.1, tNaik = 0.5, tStd = 0.6;
    if (b.fase === 'siap') {
      if (d < tJl) { r.jalanOrang = d / tJl; }
      else if (d < tJl + tNaik) { r.naik = true; }
      else if (d < tJl + tNaik + tStd) { r.naik = true; r.std = 1 - (d - tJl - tNaik) / tStd; }
      else { b.fase = 'tunggu'; b.tFase = now; d = 0; }
    }
    if (b.fase === 'tunggu') {
      r.naik = true; r.std = 0; r.sein = true;
      if (d > 0.5 && amanKeluar()) { b.fase = 'keluar'; b.tFase = now; d = 0; }
    }
    if (b.fase !== 'siap') anim.tMotor = Math.max(anim.tMotor, 600); /* sambil menunggu & bermanuver tidak ada kendaraan baru masuk, jalan berangsur sepi */
    if (b.fase === 'keluar') {
      var uK = Math.min(1, d / 0.8), eK = uK * uK * (3 - 2 * uK);
      r.naik = true; r.std = 0; r.sein = true; r.jalan = true;
      r.x = x0 - 24 * eK; r.y = yR - 36 * eK;
      if (uK >= 1) { b.fase = 'putar'; b.tFase = now; d = 0; }
    }
    if (b.fase === 'putar') {
      var uP = Math.min(1, d / 1.9), eP = uP * uP * (3 - 2 * uP), xA = x0 - 24, xB = W * 0.5;
      r.naik = true; r.std = 0; r.jalan = true; r.sein = uP < 0.5;
      r.x = xA + (xB - xA) * eP - Math.sin(Math.PI * uP) * 46;
      r.y = (jalan + 76) + ((jalan + 36) - (jalan + 76)) * eP;
      var c = Math.cos(Math.PI * uP); /* menghadap kiri → kanan; tidak digepengkan: balik arah saat menghadap kamera, sedikit miring */
      r.sx = (c > 0 ? 1 : -1) * Math.max(0.86, Math.abs(c));
      r.rot = Math.sin(Math.PI * uP) * 0.12;
      if (uP >= 1) { b.fase = 'selesai'; b.tFase = now; }
    }
    if (b.fase === 'selesai') {
      r.naik = true; r.std = 0; r.jalan = true; r.x = W * 0.5; r.y = jalan + 36; r.sx = -1;
      window.KK_SINYAL_BERANGKAT = b.key; anim.kmhHalus = 0; /* beri tahu logika order: motor sudah di lajur, perjalanan dimulai */
      anim.lepasPkl = { tmpt: { jenis: (f.warkop && (f.warkop.jenis || (f.warkop.kafe ? 'coffeeshop' : 'warkop'))) || 'warkop', nama: f.warkop && f.warkop.nama }, hs: null };
    }
    return r;
  }
  /* P430: struktur tempat mangkal (warkop/ruko/SPBU) + penjual + tamu, koordinat lokal; dipakai adegan pangkalan & saat tiba dari perjalanan */
  function gambarStrukturTempat(tmpt, nowWk, gp) {
    var gy = GAYA_TEMPAT[tmpt.jenis] || GAYA_TEMPAT.warkop;
      var namaPapan = (tmpt.nama && tmpt.jenis === 'minimarket') ? tmpt.nama.toUpperCase() : tmpt.jenis === 'madura' ? 'WARUNG MADURA 24 JAM' : null;
      if (tmpt.jenis === 'spbu') gambarSpbuTempat(nowWk, gp);
      else if (gy.ruko) {
        if (tmpt.jenis === 'minimarket' && /alfa/i.test(tmpt.nama || '')) gy = GAYA_TEMPAT.minimarket2;
        gambarRukoTempat(tmpt.jenis, gy, nowWk, gp, namaPapan);
      } else {
      /* alas tanah padat + bayangan tenda */
      cx.fillStyle = 'rgba(0,0,0,.16)'; cx.beginPath(); cx.ellipse(-140, 3, 92, 7, 0, 0, Math.PI * 2); cx.fill();
      /* tiang & atap tenda terpal, papan nama di atas */
      kotak(-222, -80, 3, 82, '#6b7280'); kotak(-62, -80, 3, 82, '#6b7280');
      var wTnd = gy.tenda;
      for (var ti = 0; ti < 8; ti++) poli([-232 + ti * 22, -80, -210 + ti * 22, -80, -207 + ti * 22, -92, -229 + ti * 22, -92], wTnd[ti % 2]);
      for (var tj = 0; tj < 8; tj++) { cx.fillStyle = wTnd[tj % 2]; cx.beginPath(); cx.arc(-221 + tj * 22, -80, 11, 0, Math.PI); cx.fill(); }
      kotakBulat(-196, -110, 112, 17, 3, gy.papan); kotak(-148, -93, 2, 3, '#374151'); kotak(-130, -93, 2, 3, '#374151');
      cx.font = '900 9.5px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = gy.teksPapan || '#fff';
      cx.fillText(gy.label, -140, -101.2);
      if (gp > 0.2) { /* lampu bohlam di bawah tenda saat gelap */
        var glWk = cx.createRadialGradient(-140, -74, 2, -140, -60, 90);
        glWk.addColorStop(0, 'rgba(253,230,138,' + Math.min(0.32, gp * 0.36).toFixed(3) + ')'); glWk.addColorStop(1, 'rgba(253,230,138,0)');
        cx.fillStyle = glWk; cx.fillRect(-235, -80, 180, 84);
        bulat(-140, -76, 2.5, '#fef3c7');
      }
      /* penjual berdiri di balik gerobak / etalase */
      gambarKarakterRumah(-184, -6, gy.penjualG || 'cowok', nowWk, { skala: 0.8, baju: gy.baju, label: 'Penjual' });
      kotak(-212, -30, 56, 30, gy.gerobak); kotak(-215, -35, 62, 6, gy.atasGerobak); kotak(-212, -16, 56, 16, gy.gerobakBawah);
      gambarPropTempat(tmpt.jenis, nowWk);
      cx.font = '800 6px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#fef3c7';
      cx.fillText(gy.kecil, -184, -22);
      }
      /* tamu lain & pemain duduk (pemain baru duduk setelah selesai parkir & berjalan) */
      /* P447: pengunjung = NPC baru atau teman kita (teman diberi tanda) */
      var tmu = pilihTamuTempat(tmpt, gy.berdiri ? 2 : 1);
      if (!gy.berdiri && tmu[0]) gambarWarkopSopir(-140, 0, nowWk + 800, { gender: tmu[0].gender, warnaBaju: tmu[0].baju, namaPemain: tmu[0].nama, tampilan: tmu[0].tp, usiaPemain: tmu[0].usia });
      if (!gy.berdiri && tmu[0]) labelTamu(-140, -66, tmu[0]);
      if (gy.berdiri) {
        var xsT = tmpt.jenis === 'spbu' ? [-40] : [-234, -176];
        var awT = gy.berdiri ? 0 : 1;
        for (var kT = awT; kT < tmu.length && (kT - awT) < xsT.length; kT++) {
          var tq = tmu[kT], xT = xsT[kT - awT];
          gambarKarakterRumah(xT, -2, tq.gender, nowWk + kT * 900, { skala: 0.8, baju: tq.baju, tampilan: tq.tp });
          labelTamu(xT, -78, tq);
        }
      }
    return gy;
  }
  var _sAdgTamu = null;
  var WARNA_BAJU_TAMU = ['#ec4899', '#0ea5e9', '#f59e0b', '#8b5cf6', '#10b981', '#ef4444', '#64748b', '#f97316'];
  function _hashTamu(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var _cacheTamu = { kunci: '', hasil: [] };
  function pilihTamuTempat(tmpt, n) {
    var s = _sAdgTamu || {};
    var jamB = Math.floor(((s.hariKini || 0) * 1440 + (s.menit || 0)) / 90); /* ganti pengunjung tiap 1,5 jam game */
    var tmList = s.temanList || [];
    var kunci = (tmpt.jenis || '') + '|' + (tmpt.nama || '') + '|' + jamB + '|' + n + '|' + tmList.length;
    if (_cacheTamu.kunci === kunci) return _cacheTamu.hasil;
    var h = _hashTamu(kunci), out = [], pakai = {};
    var NP = g.KK_NPC_POOL, KN = g.KK_NAMA;
    for (var i = 0; i < n; i++) {
      var hi = _hashTamu(kunci + '#' + i);
      var tm = null;
      if (tmList.length && (hi % 100) < 35) { /* ±35% peluang teman kita mampir */
        for (var c = 0; c < tmList.length; c++) {
          var cand = tmList[(hi + c) % tmList.length];
          if (cand && cand.nama && !pakai[cand.nama] && (cand.gender === 'cowok' || cand.gender === 'cewek')) { tm = cand; break; }
        }
      }
      var o;
      if (tm) {
        o = { nama: (KN && KN.rapikan) ? KN.rapikan(tm.nama, tm.gender) : tm.nama, gender: tm.gender, tp: tampilanPakai(tm.tampilan, tm.nama, tm.gender, false), usia: tm.usia || 25, teman: true };
      } else {
        var gd = (hi >> 7) % 2 ? 'cowok' : 'cewek';
        var npc = NP && NP.get ? NP.get(gd, (hi >> 9) % (NP.JUMLAH_PER_GENDER || 1500)) : null;
        if (npc && pakai[npc.nama]) npc = NP.get(gd, ((hi >> 9) + 37) % (NP.JUMLAH_PER_GENDER || 1500));
        o = npc ? { nama: npc.nama, gender: npc.gender, tp: tampilanPakai(npc.tampilan, npc.nama, npc.gender, false), usia: npc.usia || 25, teman: false }
                : { nama: 'Warga', gender: gd, tp: tampilanDariNama('Warga' + hi, gd, false), usia: 25, teman: false };
      }
      o.baju = WARNA_BAJU_TAMU[(hi >> 3) % WARNA_BAJU_TAMU.length];
      pakai[o.nama] = true;
      out.push(o);
    }
    _cacheTamu = { kunci: kunci, hasil: out };
    return out;
  }
  function labelTamu(x, y, o) {
    var nm = o.nama.split(' ')[0];
    var teks = o.teman ? '💚 Teman · ' + nm : nm;
    cx.save();
    cx.font = '800 6.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    var w = cx.measureText(teks).width + 8;
    kotakBulat(x - w / 2, y - 5, w, 10, 5, o.teman ? 'rgba(22,163,74,.92)' : 'rgba(15,23,42,.62)');
    cx.fillStyle = '#fff'; cx.fillText(teks, x, y + 0.3);
    cx.restore();
  }
  /* ---------- P429: jemput / ambil / antar di adegan perjalanan yang sama (tanpa potong adegan) ---------- */
  var putarHD = null; /* P431: status U-turn balik ke pangkalan */
  var DATANG_HD = 3.6, A_DATANG = 0, A_PERGI = 130, titikHD = null, pintuHD = {};
  function hitungTitikHD(f, kmhAsli) {
    var stop = f.status === 'ambil' || f.status === 'turun', pnp = f.jenis === 'penumpang';
    var r = { kmh: kmhAsli, f: null, dtk: 99, off: 0, berhenti: false, judul: '' };
    var jarakMasuk = W * 0.6; A_DATANG = 2 * jarakMasuk / (DATANG_HD * DATANG_HD);
    if (stop) {
      var ambil = f.status === 'ambil', dur = ambil ? (pnp ? 5.2 : 6.8) : 5.2;
      var dtk = Math.max(0, f.u || 0) * (dur + DATANG_HD) - DATANG_HD + 1.4; /* tiba tepat di dtk 1,4 (sama dengan linimasa adegan lama) */
      var tLepas = ambil ? (pnp ? 4.2 : 6.5) : (pnp ? 2.0 : 3.3);
      var key = f.status + '|' + (f.nama || '') + '|' + (f.seed || 0) + '|' + (f.tujuan || f.asalJenis || '');
      if (!titikHD || titikHD.key !== key) titikHD = { key: key, f: {}, lepasMs: null };
      for (var k in f) titikHD.f[k] = f[k];
      titikHD.f.status = f.status;
      if (dtk < 1.4) { var tau = 1.4 - dtk; r.off = 0.5 * A_DATANG * tau * tau; r.kmh = A_DATANG * tau / 5.6; }
      else if (dtk < tLepas) { r.off = 0; r.kmh = 0; }
      else { var t2 = dtk - tLepas; r.off = -0.5 * A_PERGI * t2 * t2; r.kmh = Math.min(kmhAsli || 40, A_PERGI * t2 / 5.6); titikHD.lepasMs = Date.now() - t2 * 1000; }
      r.f = titikHD.f; r.dtk = dtk; r.berhenti = true;
      var nmP = (f.nama || 'Penumpang').split(' ')[0];
      r.judul = ambil ? (pnp ? '📍 Jemput ' + nmP + ' di ' + (f.asalNama || 'titik jemput') : (f.asalIkon || '🛍️') + ' Ambil pesanan di ' + (f.asalNama || 'toko')) : '🏁 Tiba di ' + (f.namaTujuan || 'tujuan');
      return r;
    }
    if (titikHD && titikHD.lepasMs) { /* sudah jalan lagi: bangunan tertinggal di belakang sampai keluar layar */
      var t3 = (Date.now() - titikHD.lepasMs) / 1000, off3 = -0.5 * A_PERGI * t3 * t3;
      if (off3 < -(W + 420) || t3 > 12) { titikHD = null; return r; }
      r.off = off3; r.kmh = Math.min(kmhAsli, A_PERGI * t3 / 5.6); r.f = titikHD.f; r.dtk = 99;
      return r;
    }
    titikHD = null;
    return r;
  }
  function pintuTujuanHD(jns, seed, lbl) {
    var kk = jns + '|' + seed + '|' + (lbl || '');
    if (pintuHD[kk] == null) { cx.save(); cx.globalAlpha = 0; var inf = gambarTujuan(jns, seed, 0, lbl) || { pintu: 0 }; cx.restore(); pintuHD[kk] = inf.pintu || 0; }
    return pintuHD[kk];
  }
  function gambarTitikHD(s, t, tHD, jalan, hor, gp, vehX, isCar, goyang) {
    var f = tHD.f, ambil = f.status === 'ambil', dtk = tHD.dtk, off = tHD.off, k = 0.85;
    var penumpang = f.jenis === 'penumpang';
    var jnsB = ambil ? (f.asalJenis || 'rumah') : (f.tujuan || 'rumah'), seedB = ambil ? (f.seed || 7) : (f.seed || 1);
    var lblB = ambil ? (f.asalJenis === 'resto' || f.asalJenis === 'toko' ? f.asalNama : '') : '';
    var xStop = vehX, xPintu = xStop - (isCar ? 70 : 40) + off, xS = xStop + off; /* titik turun/naik ikut dunia */
    var xB = xPintu - pintuTujuanHD(jnsB, seedB, lblB) * k, yB = hor + 4, yTrot = jalan - 3;
    if (xB > -260 && xB < W + 260) { cx.save(); cx.translate(xB, yB); cx.scale(k, k); gambarTujuan(jnsB, seedB, gp, lblB); cx.restore(); }
    if (!tHD.berhenti) return; /* sesudah berangkat lagi: kendaraan digambar oleh adegan perjalanan biasa */
    var naikPnp = penumpang && (ambil ? dtk >= 3.8 : dtk < 1.7);
    var bawaMuatan = !penumpang && (ambil ? dtk >= 6.0 : dtk < 2.4);
    var drvTurun = !penumpang && ambil && dtk >= 1.6 && dtk < 6.0;
    var rp0 = rupaPenumpang(f.nama, f.gender, f.anak), gnd = rp0.gender, tpP = rp0.tampilan, bjP = rp0.baju;
    var opsiOrg = function (jl, arah, label) { return { skala: rp0.anak ? 0.6 : 0.85, usia: rp0.anak ? 9 : undefined, jalan: jl, arah: arah, baju: bjP, tampilan: tpP, label: label }; };
    var nmPend = (f.nama || 'Penumpang').split(' ')[0];
    var kantong = function (x, y) { if (f.jenis === 'makanan') { kotakBulat(x - 5, y - 7, 10, 9, 2, '#16a34a'); kotak(x - 2, y - 10, 4, 3, '#14532d'); } else { kotak(x - 6, y - 7, 12, 9, '#c8a06a'); kotak(x - 6, y - 3, 12, 1.5, '#92400e'); } };
    if (penumpang) {
      if (ambil && dtk < 1.4 && off < W * 0.5) gambarKarakterRumah(xPintu + 18, yTrot, gnd, t, opsiOrg(false, -1, nmPend)); /* menunggu di depan pintu */
      if (ambil && dtk >= 1.4 && dtk < 3.8) { var uA = Math.min(1, (dtk - 1.4) / 2.2); gambarKarakterRumah(xPintu + (xS - xPintu) * uA, yTrot, gnd, t, opsiOrg(uA < 1, 1, nmPend)); }
      if (!ambil && dtk >= 1.7 && dtk < 4.6) { var uT = Math.min(1, (dtk - 1.7) / 2.6); gambarKarakterRumah(xS + (xPintu - xS) * uT, yTrot, gnd, t, opsiOrg(uT < 1, -1, nmPend)); }
    } else if (ambil) {
      var tpD = pakaianLuar(s.tampilan), opD = function (jl, arah) { return { skala: 0.85, jalan: jl, arah: arah, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: tpD, usia: s.usiaPemain, label: 'Kamu' }; };
      if (dtk >= 1.6 && dtk < 3.0) { var u1 = (dtk - 1.6) / 1.4; gambarKarakterRumah(xS + (xPintu - xS) * u1, yTrot, s.gender || 'cewek', t, opD(true, -1)); }
      else if (dtk >= 3.0 && dtk < 4.6) { teksTengah('⏳ Menunggu pesanan disiapkan…', yB - 140 * k, 12); }
      else if (dtk >= 4.6 && dtk < 6.0) { var u2 = (dtk - 4.6) / 1.4, xD = xPintu + (xS - xPintu) * u2; gambarKarakterRumah(xD, yTrot, s.gender || 'cewek', t, opD(true, 1)); kantong(xD + 9, yTrot - 58); }
    } else {
      if (dtk >= 1.2 && dtk < 2.6) { var uD = (dtk - 1.2) / 1.4; gambarKarakterRumah(xPintu + (xS - xPintu) * uD, yTrot, gnd, t, opsiOrg(true, 1, nmPend)); }
      else if (dtk >= 2.6 && dtk < 3.2) { gambarKarakterRumah(xS - 18, yTrot, gnd, t, opsiOrg(false, 1, nmPend)); kantong(xS - 6 - (dtk - 2.6) / 0.6 * 10, yTrot - 58); }
      else if (dtk >= 3.2 && dtk < 4.8) { var uK = (dtk - 3.2) / 1.6, xK = xS + (xPintu - xS) * uK; gambarKarakterRumah(xK, yTrot, gnd, t, opsiOrg(uK < 1, -1, nmPend)); kantong(xK - 9, yTrot - 58); }
    }
    var gerak = tHD.kmh > 0.3;
    var hlm = 0; /* ambil barang: motor naik ke halaman toko */
    if (ambil && !penumpang && !isCar) { var mU = Math.max(0, Math.min(1, (dtk - 0.9) / 0.6)), kU = Math.max(0, Math.min(1, (dtk - 6.0) / 0.5)); hlm = mU * (1 - kU); hlm = hlm * hlm * (3 - 2 * hlm); if (hlm > 0 && hlm < 1) gerak = true; }
    if (isCar) {
      gambarBloomLampuRem(vehX - 72, jalan + 20 + goyang, gp);
      cx.save(); cx.translate(vehX, jalan + 50 + goyang); var skP2 = skalaMobilPemain(s.mobil); cx.scale(skP2, skP2);
      gambarMobil(0, 0, s.mobil.bentuk, s.mobil.id, false, gerak ? t * 0.02 : 0, gp, f.mode === 'pikap' && bawaMuatan, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '', adaSupir: !drvTurun, adaPenumpang: naikPnp, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
      cx.restore();
    } else {
      var yM = jalan + 36 - hlm * 38, skM = skalaMotor(s.motorId) - hlm * 0.1;
      cx.save(); cx.translate(vehX, yM + goyang); cx.scale(skM, skM);
      gambarMotorKu(0, 0, s.motorId, drvTurun ? { kiri: false, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '' } : { kiri: false, naik: true, jalan: gerak, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, bonceng: naikPnp, bajuBonceng: bjP, tampilanBonceng: tpP, genderBonceng: gnd, helmBonceng: rp0.helm, muatan: bawaMuatan ? (f.jenis === 'makanan' ? 'makanan' : 'paket') : null }, t);
      cx.restore();
    }
  }
  var _vigKey = '', _vigG = null; /* P519: cache vinyet adegan ojol */
  function gambarJalanRaya(s, t, dt) {
    var m = s.menit % 1440, f = s.ojek || {}, jalan = W > H ? Math.round(H * 0.47) : (H - 345), hor = jalan - 32; /* P430: sejajar adegan pangkalan */
    var isCar = (f.mode === 'mobil' || f.mode === 'pikap') && !!s.mobil;
    var kmh = f.kmh != null ? f.kmh : 44;
    /* P429: Indonesia lajur kiri — motor & mobil kita melaju ke KANAN di lajur jauh, jadi tempat jemput/antar ada di deretan bangunan seberang.
       Jemput, ambil pesanan, turunkan penumpang terjadi di adegan perjalanan yang SAMA (tanpa ganti adegan): kendaraan melambat,
       bangunan tujuan bergulir masuk lalu berhenti tepat di depannya, lalu kita jalan lagi dan bangunan tertinggal keluar layar. */
    /* P431: balik ke pangkalan — U-turn yang masuk akal: menepi ke kiri & menyalakan sein kanan, menunggu lajur lawan kosong
       (mobil dari depan lewat dulu), baru memutar ke lajur dekat lalu melaju ke kiri. Tidak pernah memotong kendaraan lain. */
    var blk = f.status === 'balik', nowP = Date.now();
    var xJauh = isCar ? W * 0.44 : W * 0.5, xDekat = isCar ? W * 0.44 : W * 0.74;
    var yJauh = isCar ? jalan + 26 : jalan + 26, yDekat = isCar ? jalan + 74 : jalan + 72; /* P541: pusat lajur sama dengan lalu lintas (lajur atas jalan+24, lajur bawah jalan+72) */
    /* P487: mobil butuh waktu & ruang putar lebih besar (maju melengkung ke depan, muka mobil sempat menghadap kamera) */
    var DUR_PT = isCar ? 2900 : 1900, MAJU_PT = isCar ? 150 : 46;
    var lajuLw = hdScroll * 2.2 + t * 0.30, siklusLw = W + 260, xLawan = W + 110 - (lajuLw % siklusLw); /* posisi mobil lawan arah di lajur dekat */
    var kunciPt = (f.tujuanLabel || '') + '|' + (f.totalKm || 0);
    if (!blk) putarHD = null;
    else if (!putarHD || putarHD.key !== kunciPt) {
      /* P493: tanpa animasi putar balik — kendaraan langsung melaju balik ke pangkalan */
      putarHD = { key: kunciPt, t0: nowP, fase: 'selesai', tFase: nowP, kmh0: anim.kmhHalus != null ? anim.kmhHalus : (f.kmh || 30), jauhTunggu: true };
      g.__putarBalik = { key: kunciPt, selesai: nowP }; /* P487: jarak balik baru berjalan setelah putar balik benar-benar selesai di layar */
    }
    var vehX = xJauh, vehY = yJauh, sxPt = 1, rotPt = 0, balik = false, seinKanan = false, seinKiri = false, kmhPutar = null, thPt = null, skMbl = skalaMobilPemain(s.mobil);
    if (putarHD) {
      var ph = putarHD, dP = nowP - ph.tFase;
      if (ph.fase === 'menepi') {
        var uM = Math.min(1, dP / (isCar ? 1100 : 900)), eM = uM * uM * (3 - 2 * uM);
        vehY = yJauh - 6 * eM; kmhPutar = ph.kmh0 * (1 - eM); seinKanan = true;
        if (uM >= 1) { ph.fase = 'tunggu'; ph.tFase = nowP; }
      } else if (ph.fase === 'tunggu') {
        vehY = yJauh - 6; kmhPutar = 0; seinKanan = true;
        /* aman putar bila selama putar mobil lajur dekat tidak masuk area putar; sesudahnya ia sudah lewat (di depan, menjauh) atau belum muncul */
        var xMin = xJauh - (isCar ? 250 : 170), xMax = xJauh + MAJU_PT + (isCar ? 300 : 240), amanPutar = true;
        for (var tau = 0; tau <= DUR_PT; tau += 100) {
          var xF = W + 110 - ((lajuLw + 0.30 * tau) % siklusLw);
          if (xF > xMin && xF < xMax) { amanPutar = false; break; }
        }
        var xAkhir = W + 110 - ((lajuLw + 0.30 * DUR_PT) % siklusLw);
        if (isCar) amanPutar = xLawan < xMin || xLawan > W + 40; /* P487: mobil memutar begitu mobil lawan sudah lewat; mobil berikutnya masih jauh (belum tampil) */
        else if (!(xAkhir > W + 40 || xAkhir < -120)) amanPutar = false;
        if (dP > (isCar ? 900 : 600) && amanPutar) { ph.fase = 'putar'; ph.tFase = nowP; ph.lawanDepan = isCar && xLawan < xMin && xLawan > -150; }
      } else if (ph.fase === 'putar') {
        var uT = Math.min(1, dP / DUR_PT), eT = uT * uT * (3 - 2 * uT);
        vehX = xJauh + (xDekat - xJauh) * eT + Math.sin(Math.PI * eT) * MAJU_PT;
        vehY = (yJauh - 6) + (yDekat - yJauh + 6) * eT;
        if (isCar) { thPt = Math.PI * eT; sxPt = Math.cos(thPt) >= 0 ? 1 : -1; rotPt = 0; kmhPutar = 8 * Math.sin(Math.PI * uT); }
        else {
          var cT = Math.cos(Math.PI * uT); sxPt = (cT >= 0 ? 1 : -1) * Math.max(0.86, Math.abs(cT)); /* P431: tidak gepeng — balik arah saat menghadap kamera */
          rotPt = Math.sin(Math.PI * uT) * 0.12; kmhPutar = 0;
        }
        seinKanan = uT < 0.5;
        if (uT >= 1) { ph.fase = 'selesai'; ph.tFase = nowP; ph.jauhTunggu = true; if (g.__putarBalik && g.__putarBalik.key === ph.key) g.__putarBalik.selesai = nowP; }
      }
      if (ph.fase === 'selesai') {
        vehX = xDekat; vehY = yDekat; sxPt = -1; balik = true;
        /* P487: mobil menepi ke bahu jalan tepat di samping warkop (posisi parkir sama dengan adegan pangkalan) */
        if (isCar && f.sisaKmTepat != null && f.sisaKmTepat < 0.8) {
          var uPk = Math.max(0, Math.min(1, 1 - f.sisaKmTepat / 0.8)), ePk = uPk * uPk * (3 - 2 * uPk);
          vehX = xDekat + (252 - xDekat) * ePk; vehY = yDekat + (jalan + 104 - yDekat) * ePk; skMbl = skalaMobilPemain(s.mobil);
          seinKiri = uPk > 0.05 && uPk < 0.97;
          if (f.sisaKmTepat < 0.03) g.__parkirMulus = nowP;
        }
      }
      else if (ph.fase === 'putar') balik = sxPt < 0;
    }
    if (kmhPutar != null) { kmh = kmhPutar; anim.kmhHalus = kmhPutar; }
    var tHD = hitungTitikHD(f, kmh);
    kmh = tHD.kmh;
    var tibaPkl = blk && f.sisaKmTepat != null && f.sisaKmTepat < 3.6 && f.warkopTujuan;
    if (!tHD.f && !tibaPkl) { /* kecepatan tampilan dihaluskan agar gerak tidak tersendat */
      anim.kmhHalus = anim.kmhHalus == null ? kmh : anim.kmhHalus + (kmh - anim.kmhHalus) * Math.min(1, (dt || 16) / 900);
      kmh = anim.kmhHalus;
    } else anim.kmhHalus = kmh;
    var st = gambarJalanHD(s, t, dt || 16, {
      balik: balik,
      kdSusp: (s.ojek && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap')) ? s.mobil : (s.motor || s.mobil),
      hor: hor, jalanTop: jalan, kmh: kmh,
      kondisi: f.kondisi || 'mulus', medan: f.medan || (f.lokSekarang && f.lokSekarang.medan) || 'kota',
      tier: s.tierWilayah || 'kota', isCar: isCar, vehX: vehX, vehY: vehY,
      frontTireX: isCar ? vehX + 26 : vehX + 41, rearTireX: isCar ? vehX - 26 : vehX - 41, tireY: vehY + 4
    });
    var gp = st.gp, goyang = st.goyang + (st.swerveY || 0);
    var antar = f.status === 'antar';
    var rupaJr = rupaPenumpang((f.x && f.x.nama) || f.nama, (f.x && f.x.gender) || f.gender, (f.x && f.x.anak) || f.anak); /* P425 */
    var lajuL0 = hdScroll * 2.2 + t * 0.30, sxL0 = -110 + (lajuL0 % (W + 260));
    if (putarHD && putarHD.jauhTunggu && sxL0 < 0) putarHD.jauhTunggu = false; /* mobil lajur jauh baru muncul dari tepi kiri, tidak tiba-tiba di tengah */
    if (balik && !(putarHD && (putarHD.fase !== 'selesai' || putarHD.jauhTunggu))) {
      /* lajur jauh: mobil lawan arah melaju ke kanan, digambar LEBIH DULU agar motor pemain (lajur dekat) tetap terlihat jelas */
      var siklusL0 = Math.floor(lajuL0 / (W + 260));
      var mvL0 = mobilLaluLintasRegional(s, siklusL0);
      var skL0 = skalaMobilPemain() * (mvL0.sk || 1);
      var ktL0 = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, siklusL0, infoSuasanaDunia(s).iklim);
      gambarEfekLalinNpc(sxL0, jalan + 26, 1, skL0, gp, bioCur.wet, bioCur.mud, _cahayaAdegan.hujan || 0, t);
      cx.save(); cx.translate(sxL0, jalan + 26); cx.scale(skL0, skL0); /* P541 + P664 + P680: lalu lintas regional + kotor realistis */
      gambarMobil(0, 0, mvL0.bentuk, mvL0.id, false, t * 0.024, gp, false, { warnaCat: mvL0.cat, kotor: ktL0.kotor, jenisKotor: ktL0.jenisKotor, lunturHujan: ktL0.lunturHujan, adaSupir: true, baju: '#334155' });
      cx.restore();
    }
    /* Gambar lajur jauh (pemain melaju ke kanan di jalan+32..42) LEBIH DULU agar tertutup alami oleh mobil lawan arah di lajur depan (jalan+96) */
    if (tHD.f) gambarTitikHD(s, t, tHD, jalan, hor, gp, vehX, isCar, goyang);
    if (tHD.berhenti) { /* kendaraan & orang sudah digambar oleh gambarTitikHD */ }
    else if (isCar) {
      var opsMbl = { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '', adaSupir: true, adaPenumpang: antar && f.jenis === 'penumpang', kernet: (f.mode === 'pikap' && f.kernetN) ? f.kernetN : 0, terpal: !!(f.x && f.x.lintasProvinsi), baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain };
      if (thPt != null) { /* P487: putar balik mobil — samping, muka menghadap kamera, lalu samping lain */
        cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(vehX, vehY + 8 + 7 * skMbl + goyang, 70 * skMbl * (Math.abs(Math.cos(thPt)) * 0.75 + 0.35), 5, 0, 0, Math.PI * 2); cx.fill();
        cx.save(); cx.translate(vehX, vehY + 8 + goyang); cx.scale(skMbl, skMbl);
        var hpPt = gambarMobilPutar(thPt, s.mobil.bentuk, s.mobil.id, st.wheel, gp, opsMbl);
        cx.restore();
        if (Math.abs(Math.cos(thPt)) > 0.35) pencahayaanLuar(m, t, jalan, vehX + hpPt.depan * skMbl, vehY - 24 + goyang, !!s.biled, Math.cos(thPt) < 0 ? -1 : undefined);
      } else {
        var lrM = lampuMobilLayar(s.mobil, vehX, vehY + 8 + goyang, skMbl, sxPt >= 0); gambarBloomLampuRem(lrM.x, lrM.y, gp);
        cx.save(); cx.translate(vehX, vehY + 8 + goyang); cx.rotate(rotPt); cx.scale(skMbl * Math.abs(sxPt), skMbl);
        var bawaKargoPk = !!(antar && f.mode === 'pikap');
        gambarMobil(0, 0, s.mobil.bentuk, s.mobil.id, sxPt < 0, st.wheel, gp, bawaKargoPk, opsMbl);
        cx.restore();
        var lpM = lampuMobilLayar(s.mobil, vehX, vehY + 8 + goyang, skMbl, sxPt < 0); pencahayaanLuar(m, t, jalan, lpM.x, lpM.y, !!s.biled, sxPt < 0 ? -1 : undefined);
      }
    } else {
      gambarBloomLampuRem(sxPt < 0 ? vehX + 44 : vehX - 44, vehY - 24 + goyang, gp);
      /* P522: asap knalpot tipis dari belakang motor saat melaju (makin cepat makin terlihat, memudar ke belakang) */
      if (kmh > 6) {
        var ksX = sxPt < 0 ? vehX + 44 : vehX - 44, ksY = vehY - 6 + goyang, ksA = Math.min(1, (kmh - 6) / 30);
        for (var ks = 0; ks < 3; ks++) {
          var ku = (t * 0.0035 + ks / 3) % 1, kr = 2.5 + ku * 7;
          cx.fillStyle = 'rgba(200,200,205,' + ((1 - ku) * 0.22 * ksA).toFixed(3) + ')';
          cx.beginPath(); cx.arc(ksX + (sxPt < 0 ? 1 : -1) * ku * 26, ksY - ku * 4, kr, 0, Math.PI * 2); cx.fill();
        }
      }
      var skMJr = skalaMotor(s.motorId);
      cx.save(); cx.translate(vehX, vehY + goyang); cx.rotate(rotPt); cx.scale(skMJr * sxPt, skMJr);
      gambarMotorKu(0, 0, s.motorId, { kiri: false, naik: true, jalan: kmh > 0.5, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, bonceng: antar && f.jenis === 'penumpang', bajuBonceng: rupaJr.baju, tampilanBonceng: rupaJr.tampilan, genderBonceng: rupaJr.gender, helmBonceng: rupaJr.helm, muatan: antar && f.jenis !== 'penumpang' ? (f.jenis === 'makanan' ? 'makanan' : 'paket') : null }, t);
      cx.restore();
      pencahayaanLuar(m, t, jalan, sxPt < 0 ? vehX - 68 : vehX + 68, vehY - 46 + goyang, !!s.biled, sxPt < 0 ? -1 : undefined);
    }
    if ((seinKanan || seinKiri) && thPt == null && !tHD.berhenti && Math.floor(Date.now() / 380) % 2 === 0) { /* P431: lampu sein berkedip sebelum putar balik / saat menepi parkir */
      var xSn = vehX + (isCar ? 36 * skMbl : 46) * (sxPt < 0 ? -1 : 1) * Math.abs(sxPt), ySn = vehY + (isCar ? -14 : -30) + goyang;
      var glSn = cx.createRadialGradient(xSn, ySn, 1, xSn, ySn, 14); glSn.addColorStop(0, 'rgba(251,191,36,.95)'); glSn.addColorStop(1, 'rgba(251,191,36,0)');
      cx.fillStyle = glSn; cx.beginPath(); cx.arc(xSn, ySn, 14, 0, Math.PI * 2); cx.fill(); bulat(xSn, ySn, 3, '#fde68a');
    }
    /* Lajur depan (lawan arah ke kiri di jalan+96): digambar SETELAH lajur jauh & solid (tidak transparan, tidak nembus motor) */
    var lawanDepanTampil = false, sembunyiLawan = false;
    if (isCar && putarHD && (putarHD.fase === 'putar' || putarHD.fase === 'selesai')) {
      /* P487: mobil lajur dekat yang sudah lewat tetap terlihat menjauh; mobil berikutnya ditahan di luar layar sampai putar selesai */
      if (putarHD.lawanDepan && xLawan < vehX - 120 && xLawan > -160) lawanDepanTampil = true; else { putarHD.lawanDepan = false; sembunyiLawan = true; }
    }
    if (!sembunyiLawan && (!balik || (putarHD && putarHD.fase === 'putar') || lawanDepanTampil)) {
      var lajuLawan1 = hdScroll * 2.2 + t * 0.30;
      var siklus1 = Math.floor(lajuLawan1 / (W + 260));
      var sx = W + 110 - (lajuLawan1 % (W + 260));
      var mvL1 = mobilLaluLintasRegional(s, siklus1);
      var skL1 = skalaMobilPemain() * (mvL1.sk || 1);
      var ktL1 = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, siklus1 + 31, infoSuasanaDunia(s).iklim);
      gambarEfekLalinNpc(sx, jalan + 82, -1, skL1, gp, bioCur.wet, bioCur.mud, _cahayaAdegan.hujan || 0, t);
      cx.save(); cx.translate(sx, jalan + 82); cx.scale(skL1, skL1); /* P541 + P664 + P680: lalu lintas regional + kotor realistis */
      gambarMobil(0, 0, mvL1.bentuk, mvL1.id, true, t * 0.024, gp, false, { warnaCat: mvL1.cat, kotor: ktL1.kotor, jenisKotor: ktL1.jenisKotor, lunturHujan: ktL1.lunturHujan, adaSupir: true, baju: '#334155' });
      cx.restore();
    }
    if (anim.lepasPkl && !blk) { /* P431: warkop pangkalan tertinggal di belakang saat berangkat (bergulir keluar sesuai jalan) */
      if (anim.lepasPkl.hs == null) anim.lepasPkl.hs = hdScroll;
      var xLp = W * 0.74 - (hdScroll - anim.lepasPkl.hs) * 2.2;
      if (xLp < -320) anim.lepasPkl = null;
      else { cx.save(); cx.translate(xLp, jalan + 118); cx.scale(1.25, 1.25); gambarStrukturTempat(anim.lepasPkl.tmpt, Date.now(), gp); cx.restore(); }
    }
    if (tibaPkl) { /* P430: warkop pangkalan di rumput sisi dekat bergulir masuk sesuai sisa jarak; berhenti tepat saat tiba */
      var wkT = f.warkopTujuan, tmT = { jenis: wkT.jenis || (wkT.kafe ? 'coffeeshop' : 'warkop'), nama: wkT.nama };
      var xWkT = W * 0.74 - f.sisaKmTepat * 352;
      if (xWkT > -60) { cx.save(); cx.translate(xWkT, jalan + 118); cx.scale(1.25, 1.25); gambarStrukturTempat(tmT, Date.now(), gp); cx.restore(); }
    }
    gambarCipratanHD(dt || 16);
    /* P519: vinyet lembut di tepi layar agar pusat adegan (motor & jalan) lebih fokus; gradien di-cache per ukuran layar */
    if (_vigKey !== W + 'x' + H) { _vigKey = W + 'x' + H; _vigG = cx.createRadialGradient(W / 2, H * 0.55, Math.min(W, H) * 0.42, W / 2, H * 0.55, Math.max(W, H) * 0.72); _vigG.addColorStop(0, 'rgba(8,16,28,0)'); _vigG.addColorStop(1, 'rgba(8,16,28,0.30)'); }
    cx.save(); cx.fillStyle = _vigG; cx.fillRect(0, 0, W, H); cx.restore();
    if (kmh > 58) {
      cx.strokeStyle = 'rgba(255,255,255,' + Math.min(0.42, (kmh - 58) / 140).toFixed(2) + ')'; cx.lineWidth = 1.4;
      for (var sl = 0; sl < 6; sl++) {
        var ly = jalan + 12 + acak(sl + 31) * 58, lx = ((t * (0.45 + kmh / 100) + sl * 97) % (W + 90));
        if (balik) { cx.beginPath(); cx.moveTo(lx, ly); cx.lineTo(lx - 24 - kmh / 4.5, ly); cx.stroke(); } else { cx.beginPath(); cx.moveTo(W - lx, ly); cx.lineTo(W - lx + 24 + kmh / 4.5, ly); cx.stroke(); }
      }
    }
    gambarHujanRealistis(s, t, jalan, 0);
    var yOj = yJudulLayar(vehY - 84);
    if (tHD.judul) teksTengah(tHD.judul, yOj, 15.5);
    else if (f.status === 'balik') teksTengah('↩️ Balik ke ' + (f.tujuanLabel || 'pangkalan'), yOj, 15.5); /* P422 */
    else if (f.status === 'jemput') teksTengah((f.jenis === 'penumpang' ? '📍 Menjemput ' + ((f.nama || 'penumpang').split(' ')[0]) + ' di ' : (f.asalIkon || '🛍️') + ' Menuju ') + (f.asalNama || 'titik jemput') + ' · ' + kmTeks(f.sisaKm), yOj, 15.5); /* P424 + P426 */
    else if (f.status === 'antar') teksTengah('🏁 Antar ke ' + (f.namaTujuan || 'tujuan') + ' · ' + kmTeks(f.sisaKm), yOj, 15.5);
  }
  /* adegan pindahan: pikap membawa kasur, kardus, dan barang */
  function gambarPindahan(s, t) {
    var m = s.menit % 1440, jalan = H * 0.5, dasarRuko = jalan - 60, u = Math.max(0, Math.min(1, s.pindah.u));
    gambarLangit(m, t, s); gambarRuko(m, dasarRuko);
    var gp = gelap(m); if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.38).toFixed(3) + ')'; cx.fillRect(0, 0, W, dasarRuko); }
    kotak(0, dasarRuko, W, jalan - dasarRuko, '#b9b2a6'); kotak(0, jalan, W, H - jalan, '#4a4d52');
    cx.fillStyle = '#e9e4d4'; for (var x1 = 8; x1 < W; x1 += 70) cx.fillRect(x1, jalan + 64, 34, 3);
    var x = -90 + u * (W + 180), y = jalan + 90;
    gambarMobil(x, y, 'pikap', s.pindah.pikap ? s.pindah.warna : 'granmax', false, t * 0.014, gp);
    /* muatan di bak */
    kotakBulat(x - 56, y - 60, 60, 14, 5, '#f3f1ea'); kotak(x - 30, y - 74, 18, 14, '#c8a06a'); kotak(x - 50, y - 72, 16, 12, '#c8a06a'); kotakBulat(x - 10, y - 66, 18, 20, 3, '#9aa3a6');
    cx.font = '800 20px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.lineWidth = 5; cx.strokeStyle = 'rgba(29,43,51,.6)'; cx.strokeText('Pindahan…', W / 2, H * 0.36); cx.fillStyle = '#fbfaf6'; cx.fillText('Pindahan…', W / 2, H * 0.36);
  }

  /* ---------- Travel antarkota: pemandangan tiap kota, jalan raya, kapal ---------- */
  var tJarak = 0, tRoda = 0;
  function poli(p, w) { cx.fillStyle = w; cx.beginPath(); cx.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) cx.lineTo(p[i], p[i + 1]); cx.closePath(); cx.fill(); }
  function bukitLatar(dasar, tinggi, warna, off, lebar, seed) {
    cx.fillStyle = warna; cx.beginPath(); cx.moveTo(0, dasar);
    for (var x = 0; x <= W; x += 6) cx.lineTo(x, dasar - tinggi * (0.55 + 0.45 * Math.sin((x + off) / lebar + seed) * Math.sin((x + off) / (lebar * 2.3) + seed * 2)));
    cx.lineTo(W, dasar); cx.closePath(); cx.fill();
  }
  function pohonSawit(x, d, s) {
    kotak(x - 2 * s, d - 36 * s, 4 * s, 36 * s, '#6b4a2e'); cx.strokeStyle = '#2f7a3a'; cx.lineWidth = 3 * s; cx.lineCap = 'round';
    for (var k = -3; k <= 3; k++) { cx.beginPath(); cx.moveTo(x, d - 36 * s); cx.quadraticCurveTo(x + k * 7 * s, d - 52 * s + Math.abs(k) * 3 * s, x + k * 12 * s, d - 36 * s + Math.abs(k) * 6 * s); cx.stroke(); }
  }
  /* P655 + P656 + P662: 26 Sprite PNG Transparan + Atmospheric Tinting, Jendela Malam, Ground Shadow & Paralaks 5 Lapis */
  var _sprLingImg = {}, _sprLingTinted = {}, _sprLingTintedKeys = [];
  var SPRITE_LING_GEDUNG = {
    gedung_kota: 1, gedung_kantor_kaca: 1, gedung_timteng_kaca: 1,
    ruko_indo: 1, ruko_indo_modern: 1, rumah_warga: 1,
    gedung_eropa: 1, gedung_eropa_hangat: 1, gedung_eropa_klasik: 1, desa_eropa: 1,
    gedung_asia_timur: 1, gedung_asia_timur_2: 1,
    gedung_timteng: 1, gedung_afrika: 1, gedung_afrika_koral: 1
  };
  var SPRITE_LING_SRC = {
    gedung_kota:         'img/lingkungan/gedung_kota.png?v=3',
    gedung_kantor_kaca:  'img/lingkungan/gedung_kantor_kaca.png?v=3',
    gedung_timteng_kaca: 'img/lingkungan/gedung_timteng_kaca.png?v=3',
    ruko_indo:           'img/lingkungan/ruko_indo.png?v=3',
    ruko_indo_modern:    'img/lingkungan/ruko_indo_modern.png?v=3',
    rumah_warga:         'img/lingkungan/rumah_warga.png?v=3',
    gedung_eropa:        'img/lingkungan/gedung_eropa.png?v=3',
    gedung_eropa_hangat: 'img/lingkungan/gedung_eropa_hangat.png?v=3',
    gedung_eropa_klasik: 'img/lingkungan/gedung_eropa_klasik.png?v=3',
    desa_eropa:          'img/lingkungan/desa_eropa.png?v=3',
    gedung_asia_timur:   'img/lingkungan/gedung_asia_timur.png?v=3',
    gedung_asia_timur_2: 'img/lingkungan/gedung_asia_timur_2.png?v=3',
    gedung_timteng:      'img/lingkungan/gedung_timteng.png?v=3',
    gedung_afrika:       'img/lingkungan/gedung_afrika.png?v=3',
    gedung_afrika_koral: 'img/lingkungan/gedung_afrika_koral.png?v=3',
    pohon_tropis:        'img/lingkungan/pohon_tropis.png?v=3',
    pohon_gugur:         'img/lingkungan/pohon_gugur.png?v=3',
    pohon_salju:         'img/lingkungan/pohon_salju.png?v=3',
    hutan_pinus:         'img/lingkungan/hutan_pinus.png?v=3',
    pohon_sakura:        'img/lingkungan/pohon_sakura.png?v=3',
    pohon_kurma:         'img/lingkungan/pohon_kurma.png?v=3',
    pohon_sabana:        'img/lingkungan/pohon_sabana.png?v=3',
    gunung_fuji:         'img/lingkungan/gunung_fuji.png?v=3',
    gunung_alpen:        'img/lingkungan/gunung_alpen.png?v=3',
    gunung_table:        'img/lingkungan/gunung_table.png?v=3',
    gunung_tropis:       'img/lingkungan/gunung_tropis.png?v=3'
  };
  function ambilSpriteLingkungan(id) {
    var src = SPRITE_LING_SRC[id];
    if (!src || typeof Image === 'undefined') return null;
    if (!_sprLingImg[id]) {
      var im = new Image();
      im.onload = function () {
        _cacheRukoHD = {};
        _sprLingTinted = {};
        _sprLingTintedKeys.length = 0;
      };
      im.src = src;
      _sprLingImg[id] = im;
    }
    var img = _sprLingImg[id];
    return (img && img.complete && img.naturalWidth > 0) ? img : null;
  }
  function ambilSpriteLingkunganTinted(id, im, mode, depth) {
    if (!im || typeof document === 'undefined' || !document.createElement) return im;
    var key = id + '|' + mode + '|' + depth;
    if (_sprLingTinted[key]) return _sprLingTinted[key];
    var sw = Math.max(48, Math.min(depth === 'far' ? 560 : 400, im.naturalWidth));
    var sh = Math.max(24, Math.round(sw * (im.naturalHeight / Math.max(1, im.naturalWidth))));
    var cv = document.createElement('canvas');
    cv.width = sw; cv.height = sh;
    var g = cv.getContext('2d');
    if (!g) return im;
    g.imageSmoothingEnabled = true;
    try { g.imageSmoothingQuality = 'high'; } catch (e) {}
    try {
      if (mode === 'malam') g.filter = depth === 'far' ? 'brightness(0.42) saturate(0.65)' : 'brightness(0.48) contrast(0.95) saturate(0.75)';
      else if (mode === 'senja') g.filter = depth === 'far' ? 'brightness(0.86) saturate(0.95)' : 'brightness(0.92) saturate(1.06)';
      else if (mode === 'mendung') g.filter = 'brightness(0.88) saturate(0.78) contrast(0.94)';
      else g.filter = depth === 'far' ? 'brightness(0.98) saturate(0.78) contrast(0.90)' : 'brightness(0.98) saturate(0.94)';
    } catch (e) {}
    g.drawImage(im, 0, 0, sw, sh);
    try { g.filter = 'none'; } catch (e) {}

    /* Lapisan penyatu atmosferik (source-atop) sesuai waktu & kedalaman 2.5D */
    g.globalCompositeOperation = 'source-atop';
    var gr = g.createLinearGradient(0, 0, 0, sh);
    if (mode === 'malam') {
      gr.addColorStop(0, depth === 'far' ? 'rgba(16,28,58,0.62)' : 'rgba(18,32,64,0.44)');
      gr.addColorStop(1, depth === 'far' ? 'rgba(10,18,38,0.72)' : 'rgba(10,18,36,0.52)');
    } else if (mode === 'senja') {
      gr.addColorStop(0, depth === 'far' ? 'rgba(255,172,110,0.36)' : 'rgba(255,184,118,0.22)');
      gr.addColorStop(1, depth === 'far' ? 'rgba(128,118,162,0.42)' : 'rgba(92,98,142,0.20)');
    } else if (mode === 'mendung') {
      gr.addColorStop(0, depth === 'far' ? 'rgba(176,192,210,0.44)' : 'rgba(162,178,196,0.22)');
      gr.addColorStop(1, depth === 'far' ? 'rgba(148,164,184,0.52)' : 'rgba(126,142,162,0.24)');
    } else {
      /* Siang: puncak hangat matahari + kabut cakrawala lembut di dasar (lebih kuat untuk objek jauh) */
      gr.addColorStop(0, depth === 'far' ? 'rgba(216,234,252,0.34)' : 'rgba(255,244,218,0.09)');
      gr.addColorStop(1, depth === 'far' ? 'rgba(202,224,248,0.54)' : 'rgba(178,204,228,0.16)');
    }
    g.fillStyle = gr;
    g.fillRect(0, 0, sw, sh);

    /* P701: Cahaya jendela malam REALISTIS — deteksi piksel kaca gelap asli pada foto gedung (bukan tempel kotak kuning di tembok!) */
    if (mode === 'malam' && SPRITE_LING_GEDUNG[id]) {
      var hSeed = hashTeksKota(id);
      try {
        var gSrc = document.createElement('canvas'); gSrc.width = sw; gSrc.height = sh;
        var gs = gSrc.getContext && gSrc.getContext('2d');
        if (gs) {
          gs.drawImage(im, 0, 0, sw, sh);
          var dP = gs.getImageData(0, 0, sw, sh).data;
          var cell = Math.max(5, Math.round(sw / 28));
          for (var wy = Math.round(sh * 0.14); wy < sh * 0.80; wy += cell) {
            for (var wx = Math.round(sw * 0.08); wx < sw * 0.92; wx += cell) {
              var iC = (wy * sw + wx) * 4;
              if (dP[iC + 3] < 200) continue;
              var rC = dP[iC], gC = dP[iC + 1], bC = dP[iC + 2];
              var lumC = 0.299 * rC + 0.587 * gC + 0.114 * bC;
              /* Deteksi kaca jendela gelap/biru-abu khas gedung asli */
              var isGlass = (lumC < 72 && Math.abs(rC - bC) < 42) || (lumC < 105 && bC >= rC + 8);
              if (!isGlass) continue;
              var roomKey = Math.floor(wx / (cell * 2.4)) * 31 + Math.floor(wy / (cell * 2.4)) * 17;
              var vRnd = acak(hSeed + roomKey);
              if (vRnd > 0.44) {
                var warm = vRnd > 0.78 ? 'rgba(255,238,176,0.72)' : vRnd > 0.60 ? 'rgba(254,214,126,0.56)' : 'rgba(204,232,255,0.34)';
                g.fillStyle = warm;
                g.fillRect(wx - cell * 0.45, wy - cell * 0.45, cell * 0.9, cell * 0.9);
              }
            }
          }
        }
      } catch (eWin) {}
      /* Pendar hangat lembut etalase lantai dasar & lampu fasad di malam hari */
      var gShop = g.createLinearGradient(0, sh * 0.76, 0, sh);
      gShop.addColorStop(0, 'rgba(255,214,128,0)');
      gShop.addColorStop(1, 'rgba(255,214,128,0.28)');
      g.fillStyle = gShop;
      g.fillRect(0, sh * 0.76, sw, sh * 0.24);
    }
    g.globalCompositeOperation = 'source-over';
    if (_sprLingTintedKeys.length >= 64) {
      var oldK = _sprLingTintedKeys.shift();
      delete _sprLingTinted[oldK];
    }
    _sprLingTinted[key] = cv;
    _sprLingTintedKeys.push(key);
    return cv;
  }
  function gambarSpriteLingkungan(id, x, yBawah, w, h, gp, opts) {
    var sprRaw = ambilSpriteLingkungan(id);
    if (!sprRaw) return false;
    opts = opts || {};
    var modeL = (gp && gp > 0.38) ? 'malam' : _cahayaAdegan.senja ? 'senja' : _cahayaAdegan.mendung ? 'mendung' : 'siang';
    var depthL = opts.depth || 'near';
    var spr = ambilSpriteLingkunganTinted(id, sprRaw, modeL, depthL);
    var dw = w, dh = h, dx = x;
    if (opts.fitAspect && sprRaw.naturalWidth > 0 && sprRaw.naturalHeight > 0) {
      var asp = sprRaw.naturalWidth / sprRaw.naturalHeight;
      dh = h;
      dw = dh * asp;
      if (dw > w * 1.38) { dw = w * 1.38; dh = dw / asp; }
      dx = x + (w - dw) * 0.5;
    }
    cx.save();
    if (opts.alpha != null) cx.globalAlpha *= opts.alpha;
    /* Bayangan kontak tanah (Ambient Occlusion) agar bangunan & pohon tertanam nyata di tanah */
    if (!opts.noShadow && depthL === 'near') {
      var shCx = dx + dw * 0.5, shRx = Math.max(12, dw * 0.46), shRy = Math.max(2.2, Math.min(5.5, dw * 0.06));
      var gSh = cx.createRadialGradient(shCx, yBawah, 1, shCx, yBawah, shRx);
      gSh.addColorStop(0, 'rgba(10,16,28,' + (modeL === 'malam' ? '0.46' : '0.32') + ')');
      gSh.addColorStop(1, 'rgba(10,16,28,0)');
      cx.save();
      cx.translate(shCx, yBawah); cx.scale(1, shRy / shRx); cx.translate(-shCx, -yBawah);
      cx.fillStyle = gSh; cx.beginPath(); cx.arc(shCx, yBawah, shRx, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }
    cx.imageSmoothingEnabled = true;
    try { cx.imageSmoothingQuality = 'high'; } catch (e) {}
    if (opts.flipX) {
      cx.translate(dx + dw * 0.5, 0);
      cx.scale(-1, 1);
      cx.drawImage(spr, -dw * 0.5, yBawah - dh, dw, dh);
    } else {
      cx.drawImage(spr, dx, yBawah - dh, dw, dh);
    }
    cx.restore();
    return true;
  }
  function gambarAwanParalaks25D(horY, gp, su, offX, mendung) {
    siapkanTeksturAwanHD();
    if (!texAwanCumulus.length) return;
    var spanC = Math.max(W + 320, 760);
    var nC = 4;
    var malam = gp > 0.45;
    var senja = !!_cahayaAdegan.senja;
    var cT = malam ? [46, 58, 86] : senja ? [255, 206, 166] : (mendung > 0.45 ? [168, 178, 192] : [250, 252, 255]);
    var cB = malam ? [26, 34, 58] : senja ? [196, 146, 138] : (mendung > 0.45 ? [116, 126, 142] : [192, 212, 232]);
    cx.save();
    for (var ci = 0; ci < nC; ci++) {
      var cxP = pmod(ci * (spanC / nC) + 45 - (offX || 0) * (0.014 + (ci % 2) * 0.008), spanC) - 160;
      var cyP = 24 + (ci % 3) * 18;
      var cwP = 175 + (ci % 3) * 46;
      var chP = cwP * 0.40;
      var spA = ambilAwanTint('cumulus', ci + 1, cT, cB);
      if (spA) {
        cx.globalAlpha = malam ? 0.18 : Math.min(0.56, 0.30 + (mendung || 0) * 0.24);
        cx.drawImage(spA, cxP - cwP * 0.5, cyP - chP * 0.5, cwP, chP);
      }
    }
    cx.restore();
  }
  function gambarPanoramaGunungRegional(horY, gp, su, offX) {
    var iklim = (su && su.iklim) || 'asean';
    var idG = (iklim === 'eropa' || iklim === 'amerika') ? 'gunung_alpen'
      : iklim === 'asia_timur' ? 'gunung_fuji'
      : iklim === 'afrika' ? 'gunung_table'
      : (iklim === 'asean' || iklim === 'india' || iklim === 'latam') ? 'gunung_tropis'
      : null;
    if (!idG) return false;
    var sprG = ambilSpriteLingkungan(idG);
    if (!sprG) return false;
    var ghG = idG === 'gunung_alpen' ? 168
      : idG === 'gunung_fuji' ? 156
      : idG === 'gunung_table' ? 136
      : 132;
    var gwG = ghG * (sprG.naturalWidth / Math.max(1, sprG.naturalHeight));
    var spanG = Math.max(W + gwG * 0.4, gwG + 120);
    var pxG = pmod(Math.round((W - gwG) * 0.5) - (offX || 0) * 0.032, spanG) - gwG * 0.2;
    gambarSpriteLingkungan(idG, pxG, horY + 10, gwG, ghG, gp, { depth: 'far', noShadow: true, alpha: gp > 0.4 ? 0.68 : 0.92 });
    return true;
  }
  var _visualLive = { terowongan: 0, jembatan: 0, strobo: 0 };
  var TRAFFIC_REGIONAL = {
    eropa: [
      /* P673 + P681 + P686: 100% Lalu lintas Eropa asli — keluarga, eksekutif & sultan Eropa */
      { id: 'vw_golf8', bentuk: 'hatch', asli: true }, { id: 'skoda_octavia', bentuk: 'sedan', asli: true },
      { id: 'vw_passat', bentuk: 'sedan', asli: true }, { id: 'vw_id4', bentuk: 'suv', asli: true },
      { id: 'peugeot_208', bentuk: 'hatch', asli: true }, { id: 'renault_clio', bentuk: 'hatch', asli: true },
      { id: 'tiguan19', bentuk: 'suv', asli: true }, { id: 'golfgti19', bentuk: 'hatch', asli: true },
      { id: 'fiat_500e', bentuk: 'hatch', asli: true }, { id: 'seat_leon', bentuk: 'hatch', asli: true },
      { id: 'merc_c200', bentuk: 'sedan', asli: true }, { id: 'merce300', bentuk: 'sedan', asli: true },
      { id: 'dacia_duster', bentuk: 'suv', asli: true }, { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 },
      { id: 'bmwx1_19', bentuk: 'suv', asli: true }, { id: 'audi_a4', bentuk: 'sedan', asli: true },
      { id: 'audiq5_19', bentuk: 'suv', asli: true }, { id: 'minicooper19', bentuk: 'hatch', asli: true },
      { id: 'bmw530i', bentuk: 'sedan', asli: true }, { id: 'alfa_giulia', bentuk: 'sedan', asli: true },
      { id: 'volvo_xc60', bentuk: 'suv', asli: true }, { id: 'macans19', bentuk: 'suv', asli: true },
      { id: 'mercs450', bentuk: 'sedan', asli: true }, { id: 'panamera19', bentuk: 'sedan', asli: true },
      { id: 'taycan20', bentuk: 'sport', asli: true }, { id: 'bmwm4_19', bentuk: 'sport', asli: true },
      { id: 'bmwz4_19', bentuk: 'sport', asli: true }, { id: 'cayman718', bentuk: 'sport', asli: true },
      { id: 'bmwi8_19', bentuk: 'sport', asli: true }, { id: 'rangerover19', bentuk: 'suv', asli: true },
      { id: 'bentleymul', bentuk: 'sport', asli: true }, { id: 'astonvantage', bentuk: 'sport', asli: true },
      { id: 'amggtr', bentuk: 'sport', asli: true }, { id: 'urus19', bentuk: 'suv', asli: true },
      { id: 'portofino19', bentuk: 'sport', asli: true }, { id: 'mclaren720s', bentuk: 'sport', asli: true },
      { id: 'cullinan19', bentuk: 'suv', asli: true }, { id: 'landrover_def', bentuk: 'suv', asli: true },
      { id: 'bmw330i', bentuk: 'sedan', asli: true }, { id: 'mercc300', bentuk: 'sedan', asli: true },
      { id: 'porsche911', bentuk: 'sport', asli: true }, { id: 'model3', bentuk: 'sedan', asli: true }
    ],
    gurun: [
      { id: 'landcruiser', bentuk: 'suv', asli: true }, { id: 'phantom19', bentuk: 'sedan', asli: true },
      { id: 'rangerover19', bentuk: 'suv', asli: true }, { id: 'bentleymul', bentuk: 'sport', asli: true },
      { id: 'cullinan19', bentuk: 'suv', asli: true }, { id: 'urus19', bentuk: 'suv', asli: true },
      { id: 'landrover_def', bentuk: 'suv', asli: true }, { id: 'mclaren720s', bentuk: 'sport', asli: true },
      { id: 'astonvantage', bentuk: 'sport', asli: true }, { id: 'amggtr', bentuk: 'sport', asli: true },
      { id: 'portofino19', bentuk: 'sport', asli: true },
      { id: 'mercs450', bentuk: 'sedan', asli: true }, { id: 'panamera19', bentuk: 'sedan', asli: true },
      { id: 'taycan20', bentuk: 'sport', asli: true }, { id: 'bmwi8_19', bentuk: 'sport', asli: true },
      { id: 'aventadorsvj', bentuk: 'sport', asli: true }, { id: 'ferrarif8', bentuk: 'sport', asli: true },
      { id: 'mercg63', bentuk: 'suv', asli: true }, { id: 'lexuslm', bentuk: 'mpv', asli: true },
      { id: 'camry', bentuk: 'sedan', asli: true }, { id: 'fortuner28', bentuk: 'suv', asli: true },
      { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 }
    ],
    asia_timur: [
      { id: 'alphard', bentuk: 'mpv', asli: true }, { id: 'vellfire', bentuk: 'mpv', asli: true },
      { id: 'toyota_crown', bentuk: 'sedan', asli: true }, { id: 'kia_carnival', bentuk: 'mpv', asli: true },
      { id: 'lexusux19', bentuk: 'suv', asli: true },
      { id: 'gr86', bentuk: 'sport', asli: true }, { id: 'mazda3', bentuk: 'hatch', asli: true },
      { id: 'cx5_19', bentuk: 'suv', asli: true }, { id: 'cx9_19', bentuk: 'suv', asli: true },
      { id: 'xtrail19', bentuk: 'suv', asli: true }, { id: 'forester19', bentuk: 'suv', asli: true },
      { id: 'eclipsecross', bentuk: 'suv', asli: true }, { id: 'sienta19', bentuk: 'mpv', asli: true },
      { id: 'mobilio19', bentuk: 'mpv', asli: true }, { id: 'yaris', bentuk: 'hatch', asli: true },
      { id: 'vios', bentuk: 'sedan', asli: true },
      { id: 'jp_carrytruck', bentuk: 'pikap', asli: true }, { id: 'jp_hijet', bentuk: 'pikap', asli: true },
      { id: 'jp_dyna', bentuk: 'pikap', asli: true }, { id: 'ignis', bentuk: 'hatch', asli: true },
      { id: 'wagonr', bentuk: 'hatch', asli: true }, { id: 'baleno20', bentuk: 'hatch', asli: true },
      { id: 'corollacross', bentuk: 'suv', asli: true }, { id: 'mazda2_19', bentuk: 'hatch', asli: true },
      { id: 'serena19', bentuk: 'mpv', asli: true }, { id: 'honda_nbox', bentuk: 'hatch', asli: true },
      { id: 'jp_hustler', bentuk: 'suv', asli: true }, { id: 'jp_spacia', bentuk: 'mpv', asli: true },
      { id: 'jp_solio', bentuk: 'mpv', asli: true }, { id: 'jp_every', bentuk: 'mpv', asli: true },
      { id: 'jp_alto', bentuk: 'hatch', asli: true }, { id: 'jp_wagonrsmile', bentuk: 'mpv', asli: true },
      { id: 'jp_xbee', bentuk: 'suv', asli: true }, { id: 'jp_swift24', bentuk: 'hatch', asli: true },
      { id: 'jp_fronx', bentuk: 'suv', asli: true }, { id: 'jp_tanto', bentuk: 'mpv', asli: true },
      { id: 'jp_taft', bentuk: 'suv', asli: true }, { id: 'jp_hijetcargo', bentuk: 'mpv', asli: true },
      { id: 'jp_roomy', bentuk: 'mpv', asli: true },
      { id: 'jp_dayz', bentuk: 'hatch', asli: true }, { id: 'jp_roox', bentuk: 'mpv', asli: true },
      { id: 'jp_ekx', bentuk: 'suv', asli: true }, { id: 'jp_nwgn', bentuk: 'hatch', asli: true },
      { id: 'jp_none', bentuk: 'hatch', asli: true }, { id: 'jp_nvan', bentuk: 'mpv', asli: true },
      { id: 'jp_nbox23', bentuk: 'mpv', asli: true }, { id: 'jp_yaris20', bentuk: 'hatch', asli: true },
      { id: 'jp_corolla', bentuk: 'sedan', asli: true },
      { id: 'ioniq5', bentuk: 'suv', asli: true }, { id: 'hiace', bentuk: 'mpv', asli: true },
      { id: 'bydseal', bentuk: 'sedan', asli: true }, { id: 'civicrs', bentuk: 'sedan', asli: true }
    ],
    afrika: [
      { id: 'hiluxdc', bentuk: 'pikap', asli: true }, { id: 'fortuner', bentuk: 'suv', asli: true },
      { id: 'landcruiser', bentuk: 'suv', asli: true }, { id: 'landrover_def', bentuk: 'suv', asli: true },
      { id: 'ranger_xl', bentuk: 'pikap', asli: true },
      { id: 'bmw330i', bentuk: 'sedan', asli: true }, { id: 'dacia_duster', bentuk: 'suv', asli: true },
      { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 }, { id: 'hiace', bentuk: 'mpv', asli: true }
    ],
    amerika: [
      { id: 'model3', bentuk: 'sedan', asli: true }, { id: 'ranger_xl', bentuk: 'pikap', asli: true },
      { id: 'camry', bentuk: 'sedan', asli: true }, { id: 'civicrs', bentuk: 'sedan', asli: true },
      { id: 'toyota_crown', bentuk: 'sedan', asli: true }, { id: 'kia_carnival', bentuk: 'mpv', asli: true },
      { id: 'lexusux19', bentuk: 'suv', asli: true }, { id: 'landrover_def', bentuk: 'suv', asli: true },
      { id: 'landcruiser', bentuk: 'suv', asli: true }, { id: 'tiguan19', bentuk: 'suv', asli: true },
      { id: 'bmw330i', bentuk: 'sedan', asli: true }, { id: 'merc_c200', bentuk: 'sedan', asli: true },
      { id: 'audiq5_19', bentuk: 'suv', asli: true }, { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 },
      { id: 'porsche911', bentuk: 'sport', asli: true }, { id: 'hiluxdc', bentuk: 'pikap', asli: true }
    ],
    latam: [
      { id: 'hiluxdc', bentuk: 'pikap', asli: true }, { id: 'ranger_xl', bentuk: 'pikap', asli: true },
      { id: 'civicrs', bentuk: 'sedan', asli: true }, { id: 'camry', bentuk: 'sedan', asli: true },
      { id: 'vw_golf8', bentuk: 'hatch', asli: true }, { id: 'renault_clio', bentuk: 'hatch', asli: true },
      { id: 'fiat_500e', bentuk: 'hatch', asli: true }, { id: 'dacia_duster', bentuk: 'suv', asli: true },
      { id: 'fortuner', bentuk: 'suv', asli: true }, { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 }
    ],
    asia_tengah: [
      { id: 'camry', bentuk: 'sedan', asli: true }, { id: 'landcruiser', bentuk: 'suv', asli: true },
      { id: 'skoda_octavia', bentuk: 'sedan', asli: true }, { id: 'dacia_duster', bentuk: 'suv', asli: true },
      { id: 'sprinter_van', bentuk: 'van', asli: true, sk: 1.05 }, { id: 'bmw330i', bentuk: 'sedan', asli: true },
      { id: 'vw_golf8', bentuk: 'hatch', asli: true }
    ],
    india: [
      { id: 'ertiga', bentuk: 'mpv', asli: true }, { id: 'creta', bentuk: 'suv', asli: true },
      { id: 'innova', bentuk: 'mpv', asli: true }, { id: 'fortuner', bentuk: 'suv', asli: true },
      { id: 'tatasuperace', bentuk: 'pikap', asli: true }, { id: 'civicrs', bentuk: 'sedan', asli: true },
      { id: 'renault_clio', bentuk: 'hatch', asli: true }
    ],
    asean: [
      { id: 'avanza', bentuk: 'mpv', asli: true }, { id: 'innova', bentuk: 'mpv', asli: true }, { id: 'brio', bentuk: 'hatch', asli: true },
      { id: 'fortuner', bentuk: 'suv', asli: true }, { id: 'pajerosport', bentuk: 'suv', asli: true }, { id: 'xpander', bentuk: 'mpv', asli: true },
      { id: 'hrv', bentuk: 'suv', asli: true }, { id: 'granmax', bentuk: 'pikap', asli: true }, { id: 'bus_damri', bentuk: 'bus', sk: 1.08, asli: true },
      { id: 'hino_idf', bentuk: 'truk', sk: 1.06, asli: true }
    ]
  };
  var TRAFFIC_CAT = ['#f8fafc', '#1e293b', '#94a3b8', '#b91c1c', '#1d4ed8', '#334155', '#0f766e', '#d97706', '#e2e8f0'];
  function mobilLaluLintasRegional(s, siklus) {
    var su = infoSuasanaDunia(s);
    var ik = (su && su.iklim) || 'asean';
    var daftar = TRAFFIC_REGIONAL[ik] || TRAFFIC_REGIONAL.asean;
    var idx = ((Math.floor(siklus || 0) % daftar.length) + daftar.length) % daftar.length;
    var item = daftar[idx];
    /* P702: Mobil NPC yang sudah punya sprite .webp TIDAK BOLEH diwarnai ulang acak (emas/merah/biru/hijau) agar foto sprite tetap tajam & asli! */
    var punyaSpr = !!(g.KK_MOBIL_DESAIN && g.KK_MOBIL_DESAIN.punyaSprite && g.KK_MOBIL_DESAIN.punyaSprite(item.id));
    var noTint = !!(item.asli || punyaSpr || item.bentuk === 'bus' || item.bentuk === 'truk');
    var cat = noTint ? null : TRAFFIC_CAT[(idx * 3 + (su ? su.seedKota : 0)) % TRAFFIC_CAT.length];
    return { id: item.id, bentuk: item.bentuk, sk: item.sk || 1, cat: cat };
  }
  function gambarRambuJalanRegional(offX, jt, hor, gp, su, s) {
    /* P664: Papan penunjuk jalan khas tiap negara (Autobahn biru Eropa, Tol hijau Jepang/Indo, E11 Dubai, N1 Afrika) */
    if (!su || Math.abs(offX || 0) < 2) return;
    var spanR = 1150;
    var posR = spanR - pmod(Math.abs(offX || 0) * 1.45, spanR);
    if (posR < -130 || posR > W + 120) return;
    var ik = su.iklim || 'asean';
    var malam = gp > 0.38;
    var nmKota = String((s && s.travel && (s.travel.judulB || s.travel.ke)) || (s && s.kota) || 'KOTA').replace(/\(.*?\)/g, '').trim().slice(0, 14).toUpperCase();
    var kode = ik === 'eropa' ? 'A9' : ik === 'amerika' ? ((su.neg === 'au') ? 'M1' : (su.neg === 'nz') ? 'SH1' : (su.neg === 'us' || su.neg === 'ca') ? 'I-95' : 'RN7') : ik === 'latam' ? 'PAN' : ik === 'gurun' ? 'E11' : ik === 'asia_timur' ? 'E1' : ik === 'afrika' ? 'N1' : 'TOL';
    var bgCol = ik === 'eropa' ? '#1d4ed8' : (ik === 'amerika' || ik === 'latam') ? '#065f46' : ik === 'gurun' ? '#0f766e' : ik === 'asia_timur' ? '#047857' : ik === 'afrika' ? '#15803d' : '#065f46';
    var badgeCol = ik === 'eropa' ? '#2563eb' : ik === 'amerika' ? '#1d4ed8' : ik === 'latam' ? '#16a34a' : ik === 'afrika' ? '#eab308' : '#0284c7';
    var sxR = posR, syR = jt - 56, swR = 112, shR = 24;
    cx.save();
    /* Tiang besi ganda */
    cx.fillStyle = malam ? '#334155' : '#94a3b8';
    cx.fillRect(sxR + 14, syR + shR, 3, jt - (syR + shR));
    cx.fillRect(sxR + swR - 17, syR + shR, 3, jt - (syR + shR));
    /* Papan reflektif */
    kotakBulat(sxR, syR, swR, shR, 4, bgCol);
    cx.strokeStyle = 'rgba(255,255,255,0.88)'; cx.lineWidth = 1.4;
    cx.strokeRect(sxR + 2, syR + 2, swR - 4, shR - 4);
    /* Shield kode rute di kiri */
    kotakBulat(sxR + 5, syR + 5, 24, 14, 3, badgeCol);
    cx.font = '900 8px system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillStyle = ik === 'afrika' ? '#0f172a' : '#ffffff';
    cx.fillText(kode, sxR + 17, syR + 12.2);
    /* Nama tujuan + panah */
    cx.font = '800 8.5px system-ui, sans-serif'; cx.textAlign = 'left'; cx.fillStyle = '#ffffff';
    cx.fillText(nmKota + ' ↗', sxR + 33, syR + 12.2);
    cx.restore();
  }
  function gambarAtmosferLanjut25D(m, gp, hor, jt, roadH, offX, su, bio, t) {
    /* P664 + P680: Golden Hour astronomis (bukan jam statis!) + Kabut Pagi Pegunungan + Salju Halus Musim Dingin */
    var jam = ((m || 600) % 1440) / 60;
    var tm = (t || 0) * 0.001;
    cx.save();
    /* 1. Golden Hour astronomis: kilau emas lembut di cakrawala & pantulan di aspal */
    var gh = (_atmSmooth.init ? _atmSmooth.senjaF : faktorSenjaAstronomi(m, null)) * (1 - (_atmSmooth.mendung || 0) * 0.65);
    if (gh > 0.03) {
      var gHrz = cx.createLinearGradient(0, hor - 68, 0, hor + 14);
      gHrz.addColorStop(0, 'rgba(251,146,60,0)');
      gHrz.addColorStop(0.62, 'rgba(251,146,60,' + (0.22 * gh).toFixed(3) + ')');
      gHrz.addColorStop(1, 'rgba(253,186,116,' + (0.16 * gh).toFixed(3) + ')');
      cx.fillStyle = gHrz; cx.fillRect(0, hor - 68, W, 82);
      var gAsp = cx.createLinearGradient(0, jt, 0, jt + 52);
      gAsp.addColorStop(0, 'rgba(253,186,116,' + ((0.16 + (bio ? bio.wet * 0.14 : 0)) * gh).toFixed(3) + ')');
      gAsp.addColorStop(1, 'rgba(251,146,60,0)');
      cx.fillStyle = gAsp; cx.fillRect(0, jt, W, 52);
    }
    /* 2. Kabut Pagi Pegunungan (05:20-09:00 di perbukitan atau cuaca sejuk <=20°C) */
    if (jam >= 5.3 && jam <= 9.0 && ((bio && bio.bukit > 0.25) || (su && su.suhuC != null && su.suhuC <= 20))) {
      var mistF = jam < 7.2 ? 1 : Math.max(0, (9.0 - jam) / 1.8);
      for (var mi = 0; mi < 3; mi++) {
        var mx = pmod(mi * 210 - (offX || 0) * (0.18 + mi * 0.06) + tm * 8, W + 240) - 120;
        var my = hor - 6 + mi * 7;
        var gMs = cx.createRadialGradient(mx, my, 8, mx, my, 120);
        gMs.addColorStop(0, 'rgba(241,245,249,' + (0.22 * mistF).toFixed(3) + ')');
        gMs.addColorStop(1, 'rgba(241,245,249,0)');
        cx.fillStyle = gMs;
        cx.beginPath(); cx.ellipse(mx, my, 120, 18, 0, 0, Math.PI * 2); cx.fill();
      }
    }
    /* 3. Salju Halus Musim Dingin (transisi alpha smooth mengikuti _atmSmooth.salju) */
    var saljVis = _atmSmooth.init ? _atmSmooth.salju : ((su && su.saljuLapis) ? 1 : 0);
    if (saljVis > 0.05 && su && su.iklim !== 'asean' && su.iklim !== 'gurun') {
      for (var sf = 0; sf < 26; sf++) {
        var fx = pmod(sf * 59 + Math.sin(tm * 1.4 + sf) * 14 - tm * (18 + (sf % 3) * 8), W + 20) - 10;
        var fy = pmod(sf * 37 + tm * (26 + (sf % 4) * 9), jt + roadH);
        cx.fillStyle = 'rgba(248,250,252,' + ((gp > 0.4 ? 0.62 : 0.80) * saljVis).toFixed(3) + ')';
        cx.beginPath(); cx.arc(fx, fy, 1.2 + (sf % 3) * 0.65, 0, Math.PI * 2); cx.fill();
      }
    }
    cx.restore();
  }
  function gambarLaluLintasDarurat25D(jt, roadH, gp, bio, t, kmh, offX, su) {
    /* P661 + P673: Kendaraan darurat (Ambulans/Polisi) 100% regional (Eropa = BMW/Octavia Polisi & Mercedes Sprinter Ambulans!) */
    _visualLive.strobo = 0;
    if (!bio || (bio.kota < 0.22 && bio.tol < 0.22)) return;
    var tm = t || 0;
    var cyc = 32000;
    var ph = (tm % cyc) / cyc;
    if (ph < 0.18) {
      _visualLive.strobo = 1;
      var u = ph / 0.18;
      var isPolisi = (Math.floor(tm / cyc) % 2 === 0);
      var ikD = (su && su.iklim) || 'asean';
      var idDarurat = isPolisi
        ? (ikD === 'eropa' ? 'bmw330i' : ikD === 'gurun' ? 'mercg63' : ikD === 'asia_timur' ? 'camry' : 'fortuner')
        : (ikD === 'eropa' || ikD === 'gurun' ? 'sprinter_van' : 'hiace');
      var btkDarurat = isPolisi
        ? (ikD === 'eropa' || ikD === 'asia_timur' ? 'sedan' : 'suv')
        : (ikD === 'eropa' || ikD === 'gurun' ? 'van' : 'mpv');
      var ex = W + 110 - u * (W + 260);
      var ey = jt + 14;
      var stroboMerah = (Math.floor(tm / 140) % 2 === 0);
      var colStr = (ikD === 'eropa' && isPolisi) ? '59,130,246' : (stroboMerah ? '239,68,68' : '59,130,246');
      var ktDar = kotorNpcUntukJalan(bio, _cahayaAdegan.hujan || 0, Math.floor(tm / cyc) + 7, ikD);
      cx.save();
      cx.translate(ex, ey);
      cx.scale(0.56, 0.56);
      var sprDar = !!(g.KK_MOBIL_DESAIN && g.KK_MOBIL_DESAIN.punyaSprite && g.KK_MOBIL_DESAIN.punyaSprite(idDarurat));
      gambarMobil(0, 0, btkDarurat, idDarurat, true, tm * 0.03, gp, false, {
        warnaCat: sprDar ? null : (isPolisi ? (ikD === 'eropa' ? '#1e3a8a' : '#1e293b') : '#f8fafc'), kotor: ktDar.kotor, jenisKotor: ktDar.jenisKotor, lunturHujan: ktDar.lunturHujan, adaSupir: true, baju: '#1e293b'
      });
      cx.restore();
      /* Strobo merah-biru di atas atap + pantulan di aspal basah */
      cx.save();
      cx.globalCompositeOperation = 'lighter';
      var gStr = cx.createRadialGradient(ex, ey - 24, 1, ex, ey - 24, 38);
      gStr.addColorStop(0, 'rgba(' + colStr + ',' + (0.62 + gp * 0.28).toFixed(2) + ')');
      gStr.addColorStop(1, 'rgba(' + colStr + ',0)');
      cx.fillStyle = gStr;
      cx.beginPath(); cx.arc(ex, ey - 24, 38, 0, Math.PI * 2); cx.fill();
      bulat(ex - 3, ey - 24, 2.2, stroboMerah ? '#ef4444' : '#3b82f6');
      bulat(ex + 3, ey - 24, 2.0, stroboMerah ? '#3b82f6' : '#ef4444');
      if (bio.wet > 0.12 || gp > 0.25) {
        var gRefS = cx.createRadialGradient(ex, ey + 14, 2, ex, ey + 14, 32);
        gRefS.addColorStop(0, 'rgba(' + colStr + ',' + (0.30 + (bio.wet || 0) * 0.24).toFixed(2) + ')');
        gRefS.addColorStop(1, 'rgba(' + colStr + ',0)');
        cx.fillStyle = gRefS;
        cx.beginPath(); cx.ellipse(ex, ey + 14, 32, 7, 0, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    }
  }
  function gambarKondisiBodiMobil25D(cfg, s, gp, t, bio) {
    /* P659 (Tahap 5): Kilau pantulan cahaya matahari pada mobil bersih vs kepulan debu/lumpur pada mobil kotor */
    if (!cfg || !cfg.isCar || cfg.vehX == null || cfg.vehY == null) return;
    var kotor = (s && s.mobil && s.mobil.kotor) || (s && s.kotorMobil) || 0;
    var tm = (t || 0) * 0.001;
    cx.save();
    if (kotor < 3 && gp < 0.35 && (!bio || bio.mud < 0.25)) {
      /* Kilau bersih bergerak lembut di atas atap/kap mobil */
      var gPos = ((tm * 0.35) % 1);
      if (gPos < 0.35) {
        var gx = cfg.vehX - 38 + (gPos / 0.35) * 76;
        var gy = cfg.vehY - 26;
        cx.globalCompositeOperation = 'lighter';
        var gGl = cx.createRadialGradient(gx, gy, 0.5, gx, gy, 16);
        gGl.addColorStop(0, 'rgba(255,255,255,0.42)'); gGl.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = gGl; cx.beginPath(); cx.arc(gx, gy, 16, 0, Math.PI * 2); cx.fill();
      }
    } else if ((kotor >= 3.5 || (bio && bio.mud > 0.35)) && (cfg.kmh || 0) > 15) {
      /* Kepulan debu/lumpur tipis di belakang ban belakang */
      var arah = cfg.balik ? -1 : 1;
      for (var mi = 0; mi < 3; mi++) {
        var pm = (tm * 2.4 + mi * 0.33) % 1;
        var mx = cfg.vehX - arah * (42 + pm * 28);
        var my = cfg.vehY + 4 - pm * 10;
        cx.fillStyle = 'rgba(120,88,56,' + ((1 - pm) * 0.30).toFixed(3) + ')';
        cx.beginPath(); cx.arc(mx, my, 4 + pm * 7, 0, Math.PI * 2); cx.fill();
      }
    }
    cx.restore();
  }
  function gambarKacaKabin25D(s, lvlHujan, su, gp, t, cfg) {
    /* P661: Efek embun halus tepi layar saat dingin/hujan dgn AC/Heater/Fan mati & kaca tertutup (tanpa garis wiper aneh di tampilan samping!) */
    if (!cfg || !cfg.isCar) return;
    var kb = (s && (s.kabin || s.kabinMobil)) || null;
    if (!kb) return;
    var kacaTutup = (kb.kaca == null || kb.kaca >= 85);
    var pengaturMati = !kb.ac && !kb.heater && !kb.fan;
    if (pengaturMati && kacaTutup && (lvlHujan >= 1 || (su && su.suhuC != null && su.suhuC <= 14))) {
      cx.save();
      var gEmb = cx.createRadialGradient(W * 0.5, H * 0.5, W * 0.30, W * 0.5, H * 0.5, W * 0.64);
      gEmb.addColorStop(0, 'rgba(226,240,252,0)');
      gEmb.addColorStop(1, 'rgba(226,240,252,0.22)');
      cx.fillStyle = gEmb;
      cx.fillRect(0, 0, W, H);
      cx.restore();
    }
  }
  function gambarTerowonganJembatan25D(offX, jt, roadH, hor, gp, bio, su, kmh) {
    /* P661: Hanya gambar Jembatan Kabel suspensi (HAPUS overlay terowongan hitam yang membuat langit siang berubah gelap tiap 1 jam!) */
    _visualLive.terowongan = 0;
    _visualLive.jembatan = 0;
    if (!bio || Math.abs(offX || 0) < 1) return;
    var spanSeg = 3400;
    var pos = pmod(Math.abs(offX || 0), spanSeg);
    if ((bio.laut > 0.25 || bio.bukit > 0.35) && pos >= 480 && pos <= 1040) {
      var aJ = pos < 560 ? (pos - 480) / 80 : pos > 960 ? (1040 - pos) / 80 : 1;
      aJ = Math.max(0, Math.min(1, aJ));
      _visualLive.jembatan = aJ;
      var malam = gp > 0.38;
      cx.save();
      cx.globalAlpha = aJ * 0.90;
      cx.fillStyle = malam ? '#334155' : '#94a3b8';
      cx.fillRect(0, jt - 12, W, 3.2);
      cx.fillRect(0, jt - 6, W, 2.2);
      var spPylon = 260, pOff = pmod((offX || 0) * 1.15, spPylon);
      for (var px = -spPylon; px < W + spPylon; px += spPylon) {
        var bx = px - pOff;
        cx.fillStyle = malam ? '#475569' : '#cbd5e1';
        cx.fillRect(bx - 5, hor - 98, 10, (jt - hor) + 98);
        cx.strokeStyle = malam ? 'rgba(203,213,225,0.42)' : 'rgba(226,232,240,0.68)';
        cx.lineWidth = 1.2;
        cx.beginPath();
        for (var cb = 1; cb <= 4; cb++) {
          cx.moveTo(bx, hor - 92 + cb * 11); cx.lineTo(bx - cb * 26, jt - 10);
          cx.moveTo(bx, hor - 92 + cb * 11); cx.lineTo(bx + cb * 26, jt - 10);
        }
        cx.stroke();
        if (malam) bulat(bx, hor - 100, 2.2, '#ef4444');
      }
      cx.restore();
    }
  }
  function gambarPartikelMusim25D(su, gp, jt, roadH, kmh, t, cfg, bio) {
    /* P658 (Tahap 4): 4 Musim Hidup — kelopak sakura, daun gugur, salju bahu jalan, asap knalpot dingin & fatamorgana gurun */
    if (!su) return;
    var tm = (t || 0) * 0.001;
    var arah = (cfg && cfg.balik) ? -1 : 1;
    var kecWind = 18 + Math.min(120, Math.max(0, kmh || 0)) * 1.4;
    cx.save();
    /* 1. Musim Semi (Sakura pink di Asia Timur, kelopak putih-pink lembut di Eropa) */
    if (su.musimKode === 'semi' && (su.iklim === 'asia_timur' || su.iklim === 'eropa')) {
      var nSak = su.iklim === 'asia_timur' ? 18 : 11;
      for (var si = 0; si < nSak; si++) {
        var sx = pmod((si * 73 + 20) - tm * kecWind * (0.7 + (si % 3) * 0.2) * arah, W + 40) - 20;
        var sy = pmod((si * 47 + 15) + tm * (22 + (si % 4) * 6) + Math.sin(tm * 2.2 + si) * 8, jt + 40);
        cx.save();
        cx.translate(sx, sy);
        cx.rotate(tm * 1.8 + si * 1.3);
        cx.fillStyle = su.iklim === 'asia_timur'
          ? (si % 2 === 0 ? 'rgba(251,182,206,0.86)' : 'rgba(253,213,229,0.82)')
          : 'rgba(255,245,248,0.75)';
        cx.beginPath(); cx.ellipse(0, 0, 3.2, 1.7, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
    }
    /* 2. Musim Gugur (Daun maple oranye, merah tua & emas beterbangan tersapu angin mobil) */
    if (su.musimKode === 'gugur') {
      var palDaun = ['#ea580c', '#dc2626', '#d97706', '#b45309', '#f59e0b'];
      for (var di = 0; di < 16; di++) {
        var dx = pmod((di * 67 + 12) - tm * kecWind * (0.85 + (di % 3) * 0.25) * arah, W + 40) - 20;
        var dy = pmod((di * 53 + 10) + tm * (26 + (di % 4) * 7) + Math.sin(tm * 2.6 + di) * 10, jt + 55);
        cx.save();
        cx.translate(dx, dy);
        cx.rotate(tm * 2.4 + di);
        cx.fillStyle = palDaun[di % palDaun.length];
        cx.globalAlpha = gp > 0.45 ? 0.55 : 0.85;
        cx.beginPath(); cx.ellipse(0, 0, 3.8, 2.0, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
    }
    /* 3. Musim Dingin (Lapisan salju di bahu jalan + asap knalpot putih mengembun saat suhu <= 8°C) */
    if (su.saljuLapis || su.musimKode === 'dingin') {
      if (su.saljuLapis) {
        var gSnw = cx.createLinearGradient(0, jt - 5, 0, jt + 7);
        gSnw.addColorStop(0, gp > 0.4 ? 'rgba(148,163,184,0.75)' : 'rgba(241,245,249,0.88)');
        gSnw.addColorStop(1, 'rgba(241,245,249,0)');
        cx.fillStyle = gSnw;
        cx.fillRect(0, jt - 5, W, 12);
      }
      if ((su.suhuC == null || su.suhuC <= 8) && cfg && cfg.vehX != null && cfg.vehY != null) {
        var exX = cfg.vehX - arah * (cfg.isCar ? 50 : 28);
        var exY = cfg.vehY + 2;
        for (var ei = 0; ei < 4; ei++) {
          var ph = (tm * 1.9 + ei * 0.25) % 1;
          var pxE = exX - arah * ph * (28 + Math.min(36, (kmh || 0) * 0.4));
          var pyE = exY - ph * 11 + Math.sin(tm * 5 + ei) * 2;
          cx.fillStyle = 'rgba(241,245,249,' + ((1 - ph) * 0.34).toFixed(3) + ')';
          cx.beginPath(); cx.arc(pxE, pyE, 3.5 + ph * 6.5, 0, Math.PI * 2); cx.fill();
        }
      }
    }
    /* 4. Fatamorgana / Uap Panas Aspal (Heat Shimmer) di Gurun & Suhu Panas Ekstrem (>= 35°C) saat siang */
    if ((su.iklim === 'gurun' || (su.suhuC != null && su.suhuC >= 35)) && gp < 0.25 && (!bio || bio.wet < 0.1)) {
      cx.globalAlpha = 0.22 * (1 - gp * 3.5);
      for (var hi = 0; hi < 5; hi++) {
        var hx = pmod(hi * 110 + Math.sin(tm * 3 + hi) * 14, W);
        var hy = jt + 14 + (hi % 3) * 12;
        var gHt = cx.createLinearGradient(hx, hy, hx + 68, hy);
        gHt.addColorStop(0, 'rgba(255,251,235,0)');
        gHt.addColorStop(0.5, 'rgba(255,251,235,0.75)');
        gHt.addColorStop(1, 'rgba(255,251,235,0)');
        cx.fillStyle = gHt;
        cx.fillRect(hx, hy + Math.sin(tm * 7 + hi * 2) * 1.4, 68, 2.2);
      }
    }
    cx.restore();
  }
  function gambarEfekKecepatan25D(kmh, jt, roadH, t, lvlHujan, cfg) {
    /* P658 (Tahap 4): Garis angin Speed Feel saat ngebut (>=85 km/j) + Vignette kecepatan + Tetesan hujan tipis di sudut layar */
    var spd = Math.max(0, kmh || 0);
    var tm = (t || 0) * 0.001;
    var arah = (cfg && cfg.balik) ? -1 : 1;
    cx.save();
    if (spd >= 85) {
      var intens = Math.min(1, (spd - 85) / 75);
      cx.strokeStyle = 'rgba(255,255,255,' + (0.14 + intens * 0.18).toFixed(3) + ')';
      cx.lineWidth = 1.15;
      for (var li = 0; li < 8; li++) {
        var lx = pmod((li * 97) - tm * (360 + spd * 3.2) * arah, W + 90) - 45;
        var ly = li < 4 ? (14 + li * 16) : (jt + 16 + (li - 4) * 18);
        var lLen = 22 + intens * 44;
        cx.beginPath(); cx.moveTo(lx, ly); cx.lineTo(lx + lLen, ly); cx.stroke();
      }
      if (spd >= 110) {
        var gVig = cx.createRadialGradient(W * 0.5, H * 0.5, W * 0.34, W * 0.5, H * 0.5, W * 0.68);
        gVig.addColorStop(0, 'rgba(0,0,0,0)');
        gVig.addColorStop(1, 'rgba(15,23,42,' + (Math.min(0.24, (spd - 110) * 0.004)).toFixed(3) + ')');
        cx.fillStyle = gVig; cx.fillRect(0, 0, W, H);
      }
    }
    /* Tetesan air tipis di tepi kaca layar saat hujan deras (lvlHujan >= 2) */
    if (lvlHujan >= 2) {
      for (var di = 0; di < 10; di++) {
        var rxD = (di < 5 ? (12 + di * 22) : (W - 18 - (di - 5) * 22));
        var ryD = pmod(di * 39 + tm * (14 + (di % 3) * 6), H * 0.65);
        cx.fillStyle = 'rgba(224,242,254,0.34)';
        cx.beginPath(); cx.ellipse(rxD, ryD, 2.2, 3.4, 0, 0, Math.PI * 2); cx.fill();
        cx.fillStyle = 'rgba(255,255,255,0.52)';
        cx.beginPath(); cx.arc(rxD - 0.6, ryD - 1.1, 0.7, 0, Math.PI * 2); cx.fill();
      }
    }
    cx.restore();
  }
  function gambarPencahayaanAspal25D(m, gp, jt, roadH, offX, bio, cfg, s, t) {
    /* P657 (Tahap 3): Pencahayaan & Refleksi 2.5D — bayangan matahari sesuai jam, sorot lampu mobil di aspal, & pantulan aspal basah */
    var jam = ((m || 600) % 1440) / 60;
    var arahKend = (cfg && cfg.balik) ? -1 : 1;
    /* 1. Bayangan matahari dinamis di bawah kendaraan saat siang/pagi/sore (memanjang di pagi/sore, pendek di tengah hari) */
    if (gp < 0.38 && cfg && cfg.vehX != null && cfg.vehY != null) {
      var sunShift = Math.max(-1, Math.min(1, (jam - 12.2) / 5.5)); /* pagi: negatif (kiri), sore: positif (kanan) */
      var stretch = 1 + Math.abs(sunShift) * 0.65;
      var shOffX = sunShift * (cfg.isCar ? 24 : 14);
      var shAlpha = Math.max(0.08, (0.34 - gp * 0.72) * (1 - (bio.wet || 0) * 0.35));
      cx.save();
      var gSunSh = cx.createRadialGradient(cfg.vehX + shOffX, cfg.vehY + 11, 2, cfg.vehX + shOffX, cfg.vehY + 11, (cfg.isCar ? 54 : 30) * stretch);
      gSunSh.addColorStop(0, 'rgba(15,23,42,' + shAlpha.toFixed(3) + ')');
      gSunSh.addColorStop(1, 'rgba(15,23,42,0)');
      cx.translate(cfg.vehX + shOffX, cfg.vehY + 11);
      cx.scale(1, 0.22);
      cx.translate(-(cfg.vehX + shOffX), -(cfg.vehY + 11));
      cx.fillStyle = gSunSh;
      cx.beginPath(); cx.arc(cfg.vehX + shOffX, cfg.vehY + 11, (cfg.isCar ? 54 : 30) * stretch, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }

    /* 2. Pantulan lampu gedung & neon kota di aspal basah saat hujan */
    if (bio && bio.wet > 0.12 && bio.kota > 0.20 && bio.mud < 0.65) {
      var spanRef = Math.ceil((W + 160) / 76) * 76;
      var nRef = Math.round(spanRef / 76);
      var palNeon = ['#fde68a', '#38bdf8', '#f87171', '#fbbf24', '#a78bfa', '#34d399', '#fb923c'];
      cx.save();
      cx.globalCompositeOperation = 'screen';
      for (var ri = 0; ri < nRef; ri++) {
        var rxR = pmod(ri * 76 - (offX || 0) * 0.48, spanRef) - 76;
        var colR = palNeon[ri % palNeon.length];
        var aRef = Math.min(0.28, bio.wet * bio.kota * (gp > 0.35 ? 0.26 : 0.11));
        var gRefB = cx.createLinearGradient(rxR + 36, jt + 2, rxR + 36, jt + 46);
        gRefB.addColorStop(0, colR);
        gRefB.addColorStop(1, 'rgba(0,0,0,0)');
        cx.globalAlpha = aRef;
        cx.fillStyle = gRefB;
        /* Efek riak air hujan memotong pantulan jadi beberapa pita berkilau */
        var rip = Math.sin((t || 0) * 0.008 + ri * 1.7) * 2.5;
        cx.fillRect(rxR + 14 + rip, jt + 3, 44, 14);
        cx.fillRect(rxR + 20 - rip * 0.8, jt + 20, 32, 12);
        cx.fillRect(rxR + 26 + rip * 0.5, jt + 35, 20, 10);
      }
      cx.restore();
    }

    /* 3. Sorot lampu depan kendaraan yang benar-benar menerangi aspal di depan + lampu rem & pantulan basah */
    if (cfg && cfg.vehX != null && cfg.vehY != null) {
      var lampuAkt = gp > 0.22 || (bio && bio.wet > 0.35) || !!(s && s.biled);
      var hx = cfg.vehX + arahKend * (cfg.isCar ? 50 : 28);
      var hy = cfg.vehY - 4;
      var tx = cfg.vehX - arahKend * (cfg.isCar ? 48 : 26);
      if (lampuAkt) {
        var reach = (cfg.isCar ? 155 : 105) * (s && s.biled ? 1.25 : 1);
        var beamAlpha = Math.min(0.46, Math.max(0.14, gp * 0.48 + (bio.wet || 0) * 0.14));
        var isLed = !!(s && s.biled);
        cx.save();
        cx.globalCompositeOperation = 'lighter';
        var gBeam = cx.createLinearGradient(hx, hy, hx + arahKend * reach, hy + 14);
        gBeam.addColorStop(0, isLed ? ('rgba(186,230,253,' + beamAlpha.toFixed(3) + ')') : ('rgba(254,240,168,' + beamAlpha.toFixed(3) + ')'));
        gBeam.addColorStop(0.55, isLed ? ('rgba(125,211,252,' + (beamAlpha * 0.42).toFixed(3) + ')') : ('rgba(253,224,132,' + (beamAlpha * 0.42).toFixed(3) + ')'));
        gBeam.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = gBeam;
        cx.beginPath();
        cx.moveTo(hx, hy - 4);
        cx.lineTo(hx + arahKend * reach, hy - 22);
        cx.lineTo(hx + arahKend * reach, hy + 28);
        cx.lineTo(hx, hy + 10);
        cx.closePath();
        cx.fill();
        /* Pendar lampu rem merah di belakang mobil */
        var gTail = cx.createRadialGradient(tx, hy + 4, 1, tx, hy + 4, 24);
        gTail.addColorStop(0, 'rgba(239,68,68,' + (0.45 + gp * 0.35).toFixed(3) + ')');
        gTail.addColorStop(1, 'rgba(239,68,68,0)');
        cx.fillStyle = gTail;
        cx.beginPath(); cx.arc(tx, hy + 4, 24, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
      /* Pantulan bodi, lampu depan & lampu rem pada aspal basah */
      if (bio && bio.wet > 0.12) {
        cx.save();
        cx.globalCompositeOperation = 'screen';
        cx.globalAlpha = Math.min(0.38, bio.wet * 0.34);
        cx.fillStyle = '#cbd5e1';
        cx.beginPath(); cx.ellipse(cfg.vehX, cfg.vehY + 13, cfg.isCar ? 44 : 24, 6.5, 0, 0, Math.PI * 2); cx.fill();
        if (lampuAkt) {
          cx.fillStyle = (s && s.biled) ? '#38bdf8' : '#fde68a';
          cx.beginPath(); cx.ellipse(hx + arahKend * 22, cfg.vehY + 12, 34, 5.2, 0, 0, Math.PI * 2); cx.fill();
        }
        cx.fillStyle = '#ef4444';
        cx.beginPath(); cx.ellipse(tx - arahKend * 6, cfg.vehY + 11, 18, 4.4, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      }
    }
  }
  function gambarLapisanDepan25D(yBawah, gp, su, offX, bio) {
    /* Lapis 5 Foreground 2.5D: patok reflektor tepi jalan / siluet rumput bawah melintas cepat (HS * 2.15) tanpa menghalangi mobil */
    if (!bio) return;
    var malam = gp > 0.36;
    var spanF = Math.max(W + 220, 620);
    var isTolKota = (bio.tol > 0.25 || bio.kota > 0.45);
    var jarakF = isTolKota ? 165 : 135;
    var nF = Math.ceil(spanF / jarakF) + 1;
    var offF = pmod((offX || 0) * 2.15, spanF);
    cx.save();
    for (var fi = 0; fi < nF; fi++) {
      var fx = pmod(fi * jarakF - offF, spanF) - 60;
      if (isTolKota) {
        /* Patok reflektor tepi jalan / guardrail depan halus */
        cx.globalAlpha = malam ? 0.56 : 0.34;
        cx.fillStyle = malam ? '#1e293b' : '#334155';
        cx.fillRect(fx, yBawah - 17, 4.5, 17);
        cx.fillStyle = malam ? '#fde047' : '#f97316';
        cx.fillRect(fx + 0.5, yBawah - 14, 3.5, 4);
        if (malam) {
          var gRef = cx.createRadialGradient(fx + 2.2, yBawah - 12, 0.5, fx + 2.2, yBawah - 12, 10);
          gRef.addColorStop(0, 'rgba(253,224,71,0.45)'); gRef.addColorStop(1, 'rgba(253,224,71,0)');
          cx.fillStyle = gRef; cx.beginPath(); cx.arc(fx + 2.2, yBawah - 12, 10, 0, Math.PI * 2); cx.fill();
        }
      } else {
        /* Siluet rumput & patok kayu pedesaan di tepi bawah layar */
        cx.globalAlpha = malam ? 0.40 : 0.30;
        var colRum = (su && su.saljuLapis) ? '#cbd5e1' : (su && su.iklim === 'gurun') ? '#a16207' : '#14532d';
        cx.fillStyle = colRum;
        cx.beginPath();
        cx.moveTo(fx, yBawah); cx.lineTo(fx + 5, yBawah - 13); cx.lineTo(fx + 10, yBawah);
        cx.moveTo(fx + 7, yBawah); cx.lineTo(fx + 13, yBawah - 16); cx.lineTo(fx + 18, yBawah);
        cx.moveTo(fx + 15, yBawah); cx.lineTo(fx + 20, yBawah - 11); cx.lineTo(fx + 25, yBawah);
        cx.fill();
      }
    }
    cx.restore();
  }
  function pohonBulat(x, d, s, w) {
    var idP = (s >= 1.25 || (w && /1b43|2d5|1e3a|0f3/.test(w))) ? 'hutan_pinus' : 'pohon_tropis';
    var pw = 38 * s, ph = 46 * s;
    if (gambarSpriteLingkungan(idP, x - pw * 0.5, d + 2, pw, ph, 0, { fitAspect: true })) return;
    kotak(x - 2 * s, d - 18 * s, 4 * s, 18 * s, '#6b4a2e'); bulat(x, d - 26 * s, 13 * s, w || '#3f8a46'); bulat(x - 7 * s, d - 20 * s, 9 * s, w || '#4c9a52');
  }
  function gedung(x, d, w, h, warna, lampu) {
    if (gambarSpriteLingkungan('gedung_kota', x, d, w, h, lampu ? 0.65 : 0)) return;
    kotak(x, d - h, w, h, warna);
    for (var yy = d - h + 8; yy < d - 10; yy += 14) for (var xx = x + 5; xx < x + w - 6; xx += 11) { cx.fillStyle = lampu ? 'rgba(255,226,140,.9)' : 'rgba(190,215,235,.6)'; cx.fillRect(xx, yy, 5, 7); }
  }
  function kubah(x, d, r, w) { cx.fillStyle = w; cx.beginPath(); cx.arc(x, d, r, Math.PI, 0); cx.fill(); kotak(x - 1.5, d - r - 9, 3, 9, '#c9a24a'); bulat(x, d - r - 10, 3, '#c9a24a'); }
  function atapMinang(x, d, w, h, warna) { poli([x, d, x + w * 0.1, d - h * 0.55, x + w * 0.04, d - h, x + w * 0.3, d - h * 0.55, x + w * 0.5, d - h * 0.7, x + w * 0.7, d - h * 0.55, x + w * 0.96, d - h, x + w * 0.9, d - h * 0.55, x + w, d], warna); }
  /* penanda khas tiap kota; (x, d) = tengah dan dasar, s = skala */
  function ikonKota(id, x, d, s, gp) {
    var lampu = gp > 0.4;
    if (id === 'jakarta') { kotak(x - 40 * s, d - 10 * s, 80 * s, 10 * s, '#d9d4c8'); kotak(x - 5 * s, d - 130 * s, 10 * s, 120 * s, '#f1eee6'); kotak(x - 12 * s, d - 112 * s, 24 * s, 6 * s, '#d9d4c8'); bulat(x, d - 140 * s, 8 * s, '#f2b630'); poli([x - 4 * s, d - 142 * s, x, d - 160 * s, x + 4 * s, d - 142 * s], '#f28a1e'); }
    else if (id === 'medan' || id === 'pekanbaru') { var wk = id === 'medan' ? '#2b2b30' : '#2f8f7a'; kotak(x - 55 * s, d - 40 * s, 110 * s, 40 * s, '#e8e0cc'); kubah(x, d - 40 * s, 26 * s, wk); kubah(x - 40 * s, d - 40 * s, 12 * s, wk); kubah(x + 40 * s, d - 40 * s, 12 * s, wk); kotak(x - 66 * s, d - 90 * s, 7 * s, 90 * s, '#efe8d6'); kotak(x + 59 * s, d - 90 * s, 7 * s, 90 * s, '#efe8d6'); kubah(x - 62.5 * s, d - 90 * s, 6 * s, wk); kubah(x + 62.5 * s, d - 90 * s, 6 * s, wk); }
    else if (id === 'bandung') { kotak(x - 55 * s, d - 36 * s, 110 * s, 36 * s, '#e6d9bf'); kotak(x - 12 * s, d - 56 * s, 24 * s, 20 * s, '#d8c9a6'); kotak(x - 2 * s, d - 96 * s, 4 * s, 40 * s, '#b8a98a'); for (var q = 0; q < 6; q++) bulat(x, d - (70 + q * 5) * s, 3 * s, '#c25a3a'); }
    else if (id === 'cirebon') { kotak(x - 50 * s, d - 40 * s, 40 * s, 40 * s, '#b4543a'); kotak(x + 10 * s, d - 40 * s, 40 * s, 40 * s, '#b4543a'); poli([x - 56 * s, d - 40 * s, x - 30 * s, d - 62 * s, x - 4 * s, d - 40 * s], '#8a3b28'); poli([x + 4 * s, d - 40 * s, x + 30 * s, d - 62 * s, x + 56 * s, d - 40 * s], '#8a3b28'); }
    else if (id === 'semarang') { kotak(x - 50 * s, d - 44 * s, 100 * s, 44 * s, '#f2eee2'); [-1, 1].forEach(function (k) { kotak(x + k * 38 * s - 9 * s, d - 74 * s, 18 * s, 34 * s, '#f2eee2'); poli([x + k * 38 * s - 12 * s, d - 74 * s, x + k * 38 * s, d - 96 * s, x + k * 38 * s + 12 * s, d - 74 * s], '#8d5d3b'); }); for (var w3 = -40; w3 < 40; w3 += 12) kotak(x + w3 * s, d - 30 * s, 5 * s, 14 * s, '#5b7a8a'); }
    else if (id === 'yogyakarta') { kotak(x - 24 * s, d - 12 * s, 48 * s, 12 * s, '#e6e0d0'); kotak(x - 14 * s, d - 28 * s, 28 * s, 16 * s, '#f2eee2'); kotak(x - 6 * s, d - 82 * s, 12 * s, 54 * s, '#f6f3ea'); poli([x - 8 * s, d - 82 * s, x, d - 112 * s, x + 8 * s, d - 82 * s], '#d9a63a'); }
    else if (id === 'surabaya') { poli([x - 14 * s, d, x - 7 * s, d - 120 * s, x + 7 * s, d - 120 * s, x + 14 * s, d], '#e9e3d3'); for (var r2 = 1; r2 < 6; r2++) kotak(x - 12 * s + r2 * 0.3 * s, d - r2 * 20 * s, 24 * s - r2 * 0.7 * s, 2 * s, '#bdb6a4'); poli([x - 8 * s, d - 120 * s, x, d - 140 * s, x + 8 * s, d - 120 * s], '#c9a24a'); }
    else if (id === 'palembang') { cx.strokeStyle = '#d34c2b'; cx.lineWidth = 2 * s; kotak(x - 90 * s, d - 22 * s, 180 * s, 6 * s, '#c8442a'); [-1, 1].forEach(function (k) { kotak(x + k * 30 * s - 5 * s, d - 90 * s, 10 * s, 70 * s, '#d9553a'); cx.beginPath(); cx.moveTo(x + k * 30 * s, d - 88 * s); cx.lineTo(x + k * 88 * s, d - 22 * s); cx.moveTo(x + k * 30 * s, d - 88 * s); cx.lineTo(x + k * 4 * s, d - 22 * s); cx.stroke(); }); }
    else if (id === 'jambi') { kotak(x - 8 * s, d - 90 * s, 16 * s, 90 * s, '#e8dcc2'); poli([x - 40 * s, d - 40 * s, x, d - 110 * s, x + 40 * s, d - 40 * s], 'rgba(214,170,70,.92)'); kotak(x - 44 * s, d - 6 * s, 88 * s, 6 * s, '#cdbf9e'); }
    else if (id === 'bukittinggi') { kotak(x - 17 * s, d - 80 * s, 34 * s, 80 * s, '#efe6d0'); bulat(x, d - 62 * s, 10 * s, '#fffdf2'); cx.strokeStyle = '#33414d'; cx.lineWidth = 1.4 * s; cx.beginPath(); cx.moveTo(x, d - 62 * s); cx.lineTo(x, d - 69 * s); cx.moveTo(x, d - 62 * s); cx.lineTo(x + 5 * s, d - 62 * s); cx.stroke(); atapMinang(x - 24 * s, d - 80 * s, 48 * s, 30 * s, '#9a3a2a'); }
    else if (id === 'padang') { kotak(x - 50 * s, d - 22 * s, 100 * s, 22 * s, '#8a5a3a'); atapMinang(x - 56 * s, d - 22 * s, 112 * s, 52 * s, '#6e2f22'); }
    else if (id === 'parapat') { cx.fillStyle = '#4aa3c8'; cx.fillRect(0, d - 12 * s, W, 12 * s); kotak(x - 34 * s, d - 22 * s, 68 * s, 22 * s, '#7a4a2e'); cx.fillStyle = '#4a2a1a'; cx.beginPath(); cx.moveTo(x - 50 * s, d - 22 * s); cx.quadraticCurveTo(x, d - 46 * s, x + 50 * s, d - 22 * s); cx.lineTo(x + 56 * s, d - 54 * s); cx.lineTo(x + 46 * s, d - 44 * s); cx.quadraticCurveTo(x, d - 66 * s, x - 46 * s, d - 44 * s); cx.lineTo(x - 56 * s, d - 54 * s); cx.closePath(); cx.fill(); }
    else if (id === 'berastagi') { poli([x - 120 * s, d, x - 20 * s, d - 120 * s, x - 6 * s, d - 126 * s, x + 12 * s, d - 120 * s, x + 110 * s, d], '#5a6a62'); bulat(x - 8 * s, d - 136 * s, 9 * s, 'rgba(235,235,235,.8)'); bulat(x + 4 * s, d - 148 * s, 12 * s, 'rgba(235,235,235,.55)'); kotak(x + 55 * s - 4 * s, d - 40 * s, 8 * s, 40 * s, '#e8e2cf'); bulat(x + 55 * s, d - 48 * s, 12 * s, '#f28a1e'); }
    else if (id === 'lampung' || id === 'bakauheni') { kotak(x - 14 * s, d - 56 * s, 28 * s, 56 * s, '#f6f3ea'); poli([x - 30 * s, d - 56 * s, x - 20 * s, d - 94 * s, x - 10 * s, d - 72 * s, x, d - 100 * s, x + 10 * s, d - 72 * s, x + 20 * s, d - 94 * s, x + 30 * s, d - 56 * s], '#e0b23a'); }
    else if (id === 'merak') { kotak(x - 4 * s, d - 80 * s, 8 * s, 80 * s, '#d9553a'); kotak(x - 4 * s, d - 80 * s, 56 * s, 7 * s, '#d9553a'); kotak(x + 46 * s, d - 80 * s, 4 * s, 30 * s, '#444'); kotak(x - 70 * s, d - 28 * s, 50 * s, 28 * s, '#3b6fa0'); kotak(x - 66 * s, d - 40 * s, 22 * s, 12 * s, '#d9553a'); }
    else if (id === 'binjai') { for (var b2 = -2; b2 <= 2; b2++) { bulat(x + b2 * 14 * s, d - 12 * s, 7 * s, '#d9302c'); kotak(x + b2 * 14 * s - 1, d - 32 * s, 2, 20 * s, '#6b4a2e'); } gedung(x - 40 * s, d, 30 * s, 50 * s, '#d9cfb8', lampu); gedung(x + 12 * s, d, 34 * s, 40 * s, '#cdbf9e', lampu); }
    else { gedung(x - 45 * s, d, 28 * s, 56 * s, '#cfc7b4', lampu); gedung(x - 12 * s, d, 30 * s, 72 * s, '#b9c3c9', lampu); gedung(x + 22 * s, d, 26 * s, 48 * s, '#d9cfb8', lampu); }
  }
  /* pemandangan umum per tema (100% vektor), bergeser mengikuti jarak tempuh */
  function latarTema(tema, dasar, geser, gp, m) {
    var lampu = gp > 0.4, off = geser;
    if (tema === 'gunung') { bukitLatar(dasar - 12, 110, '#6d8f8a', off * 0.2, 90, 1); bukitLatar(dasar - 4, 70, '#4f8a55', off * 0.45, 60, 3); for (var r = 0; r < 4; r++) { cx.fillStyle = 'rgba(90,160,80,' + (0.5 - r * 0.08) + ')'; cx.fillRect(0, dasar - 8 - r * 7, W, 3); } }
    else if (tema === 'danau') { bukitLatar(dasar - 18, 90, '#5d7f8a', off * 0.15, 110, 5); cx.fillStyle = 'rgba(90,170,205,.85)'; cx.fillRect(0, dasar - 18, W, 18); bukitLatar(dasar, 36, '#3f7a4a', off * 0.4, 70, 2); }
    else if (tema === 'pantai') { cx.fillStyle = 'rgba(70,160,205,.9)'; cx.fillRect(0, dasar - 30, W, 24); cx.fillStyle = 'rgba(255,255,255,.55)'; for (var w2 = 0; w2 < 7; w2++) cx.fillRect(((w2 * 70 - off * 0.3) % (W + 70) + W + 70) % (W + 70) - 35, dasar - 24 + (w2 % 3) * 6, 26, 2); kotak(0, dasar - 8, W, 8, '#e8d6a0'); for (var k = 0; k < 6; k++) pohonSawit(((k * 80 - off * 0.8) % (W + 80) + W + 80) % (W + 80) - 20, dasar, 0.8); }
    else if (tema === 'sungai') { bukitLatar(dasar - 10, 26, '#5f8f6a', off * 0.2, 80, 4); cx.fillStyle = 'rgba(150,120,80,.9)'; cx.fillRect(0, dasar - 10, W, 12); for (var t3 = 0; t3 < 4; t3++) { var bx = ((t3 * 120 - off * 0.35) % (W + 120) + W + 120) % (W + 120) - 30; kotak(bx, dasar - 8, 34, 5, '#8a5a3a'); kotak(bx + 20, dasar - 18, 10, 10, '#f1eee6'); } }
    else if (tema === 'sawit') { bukitLatar(dasar - 6, 30, '#5f8f55', off * 0.2, 100, 6); for (var s2 = 0; s2 < 9; s2++) pohonSawit(((s2 * 52 - off * 0.7) % (W + 52) + W + 52) % (W + 52) - 10, dasar + (s2 % 2) * 4, 0.9 + (s2 % 3) * 0.12); }
    else if (tema === 'pelabuhan') { cx.fillStyle = 'rgba(60,130,175,.9)'; cx.fillRect(0, dasar - 22, W, 22); for (var c2 = 0; c2 < 5; c2++) { var cxk = ((c2 * 90 - off * 0.5) % (W + 90) + W + 90) % (W + 90) - 20; kotak(cxk, dasar - 18, 34, 18, ['#d9553a', '#3b6fa0', '#e0b23a', '#4a9a5a', '#8a5aa0'][c2]); kotak(cxk + 2, dasar - 32, 30, 14, ['#3b6fa0', '#d9553a', '#4a9a5a', '#e0b23a', '#d9553a'][c2]); } }
    else if (tema === 'budaya') { bukitLatar(dasar - 8, 40, '#7b9f7a', off * 0.2, 90, 2); for (var j2 = 0; j2 < 4; j2++) { var jx = ((j2 * 110 - off * 0.55) % (W + 110) + W + 110) % (W + 110) - 40; kotak(jx, dasar - 14, 46, 14, '#8a5a3a'); poli([jx - 8, dasar - 14, jx + 23, dasar - 40, jx + 54, dasar - 14], '#6e3a24'); } pohonBulat(((50 - off * 0.8) % W + W) % W, dasar, 1.1); }
    else { /* kota */
      for (var g2 = 0; g2 < 8; g2++) { var gx = ((g2 * 62 - off * 0.35) % (W + 62) + W + 62) % (W + 62) - 30, th = 40 + ((g2 * 37) % 70) * (tema === 'metropolis' ? 1.6 : tema === 'kotaBesar' ? 1.2 : 0.8); gedung(gx, dasar, 36, th, ['#aab5bd', '#c3c7c9', '#9aa7b0', '#b7bfc4'][g2 % 4], lampu); }
    }
  }
  function orangAntre(x, y, s, warna, koper) {
    var seedA = Math.round(x * 3 + y);
    var gA = (seedA % 2 === 0) ? 'cewek' : 'cowok';
    kotakBulat(x - 5 * s, y - 24 * s, 10 * s, 18 * s, 4 * s, warna);
    gambarKepalaPotret(x, y - 30 * s, 7.2 * s, gA, tampilanDariNama('antre_' + seedA, gA, false), { tanpaLeher: true, baju: warna });
    kotak(x - 4 * s, y - 6 * s, 3 * s, 8 * s, '#33414d'); kotak(x + 1 * s, y - 6 * s, 3 * s, 8 * s, '#33414d');
    if (koper) kotakBulat(x + 7 * s, y - 10 * s, 9 * s, 10 * s, 2, koper);
  }
  function selimutMalam(gp, a) { if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * a).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); } }
  function hujanTravel(s, t) {
    gambarHujanRealistis(s, t, H * 0.65, 0);
  }
  function teksTengah(teks, y, ukuran) {
    cx.font = '800 ' + (ukuran || 18) + 'px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.lineJoin = 'round'; cx.miterLimit = 2; cx.lineWidth = 5; cx.strokeStyle = 'rgba(29,43,51,.65)'; cx.strokeText(teks, W / 2, y); cx.fillStyle = '#fbfaf6'; cx.fillText(teks, W / 2, y);
  }
  /* Posisikan judul kota/rute di langit bersih: di bawah HUD atas, tidak pernah menutupi atap mobil/pikap/motor */
  function yJudulLayar(roofY, adaSub) {
    var adaKap = !!(_sAdgTamu && _sAdgTamu.punyaKapsulHud);
    if (W > H) {
      var minL = adaKap ? 124 : 88;
      var maksL = adaSub ? (adaKap ? 126 : 96) : (adaKap ? 136 : 110);
      return (roofY != null) ? Math.max(minL, Math.min(maksL, roofY - (adaSub ? 44 : 26))) : maksL;
    }
    var minP = adaKap ? 172 : 128;
    var maksP = adaSub ? (adaKap ? 176 : 158) : (adaKap ? 192 : 176);
    return (roofY != null) ? Math.max(minP, Math.min(maksP, roofY - (adaSub ? 44 : 26))) : maksP;
  }
  /* geometri adegan travel: mobil selalu terlihat tepat di atas panel bawah; kota tumbuh ke atas */
  function geomTravel(s) {
    var skala = (cv.clientWidth || cv.getBoundingClientRect().width) / W || 1, bawah = Math.min(H * 0.84, H - (s.ruangBawah || 0) / skala);
    var jalanTop = bawah - 64, hor = jalanTop - 14;
    return { bawah: bawah, jalanTop: jalanTop, hor: hor, carY: bawah - 6, sk: Math.max(0.42, Math.min(1.5, (hor - 170) / 150)) };
  }
  /* P285 (Tahap 3): Animasi Eksterior Kapal Express Aluminium Proporsional + Asap Knalpot Realistis + Radar Maritim Live */
  /* P316: Desain Kabin Nahkoda di Dalam Kapal (khusus saat transit Jakarta/Surabaya/Makassar — bukan kamar rumahan!)
     Lengkap dengan kasur kapten, jendela bulat (porthole) menghadap dermaga/laut, panel aluminium-kayu maritim, + tap karakter/simpanan! */
  function gambarKamarMess(s, t) {
    var m = (s.menit || 480) % 1440, gp = gelap(m), malam = gp > 0.35;
    var info = s.diMessKapal || { nama: 'Kabin Nahkoda Kapal', kota: 'Pelabuhan Transit', kapalNama: 'KM. Express Poly Nusantara 3' };
    /* 1. Dinding panel kabin kapal (aluminium-navy & kayu mahoni maritim) + langit-langit pipa kapal */
    var grD = cx.createLinearGradient(0, 0, 0, H * 0.62);
    grD.addColorStop(0, malam ? '#0f172a' : '#1e3a5f');
    grD.addColorStop(0.55, malam ? '#1e293b' : '#334155');
    grD.addColorStop(1, malam ? '#271e16' : '#5c3d24');
    cx.fillStyle = grD; cx.fillRect(0, 0, W, H * 0.62);
    /* Panel sambungan dinding kabin + paku keling maritim */
    cx.strokeStyle = 'rgba(255,255,255,0.12)'; cx.lineWidth = 1.2;
    for (var pxK = 60; pxK < W; pxK += 60) { cx.beginPath(); cx.moveTo(pxK, 0); cx.lineTo(pxK, H * 0.62); cx.stroke(); }
    kotak(0, H * 0.62 - 64, W, 64, malam ? '#2b1d12' : '#6d472a');
    kotak(0, H * 0.62 - 67, W, 4, '#d97706'); /* lis kuningan kabin kapal */
    /* Dek lantai kayu jati kapal (teak deck planks) */
    kotak(0, H * 0.62, W, H * 0.38, malam ? '#291c12' : '#7c5230');
    cx.strokeStyle = 'rgba(15,23,42,0.38)'; cx.lineWidth = 1.2;
    for (var ly = Math.round(H * 0.62) + 14; ly < H; ly += 16) { cx.beginPath(); cx.moveTo(0, ly); cx.lineTo(W, ly); cx.stroke(); }
    /* 2. Dua Jendela Bulat Kapal (Porthole Kuningan) menghadap laut & dermaga kota transit! */
    [76, W - 76].forEach(function (cxP) {
      var cyP = 212, rP = 30;
      bulat(cxP, cyP, rP + 6, '#92400e');
      bulat(cxP, cyP, rP + 3, '#d97706');
      cx.save();
      cx.beginPath(); cx.arc(cxP, cyP, rP, 0, Math.PI * 2); cx.clip();
      var grSky = cx.createLinearGradient(0, cyP - rP, 0, cyP + rP);
      grSky.addColorStop(0, malam ? '#020617' : '#38bdf8');
      grSky.addColorStop(0.55, malam ? '#1e293b' : '#bae6fd');
      grSky.addColorStop(1, malam ? '#0c4a6e' : '#0284c7');
      cx.fillStyle = grSky; cx.fillRect(cxP - rP, cyP - rP, rP * 2, rP * 2);
      kotak(cxP - rP, cyP + 6, rP * 2, rP, malam ? '#082f49' : '#0369a1'); /* air laut dermaga */
      if (malam) { bulat(cxP - 10, cyP - 8, 2, '#fef08a'); bulat(cxP + 12, cyP - 2, 1.5, '#fde047'); }
      cx.restore();
      /* Baut kuningan di sekeliling porthole */
      for (var ba = 0; ba < 6; ba++) {
        var angB = (ba * Math.PI) / 3;
        bulat(cxP + Math.cos(angB) * (rP + 3), cyP + Math.sin(angB) * (rP + 3), 2, '#fef08a');
      }
    });
    /* 3. Papan Nama Kabin Kapten + Radio VHF & Radar Mini Dinding */
    kotakBulat(W / 2 - 96, 174, 192, 22, 6, '#0c4a6e');
    cx.strokeStyle = '#38bdf8'; cx.lineWidth = 1.2; cx.strokeRect(W / 2 - 95, 175, 190, 20);
    cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#e0f2fe'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText('⚓ KABIN NAHKODA · ' + String(info.kota || 'TRANSIT').toUpperCase(), W / 2, 185);
    /* Layar Radar / Peta Laut kecil di dinding tengah */
    kotakBulat(W / 2 - 42, 204, 84, 44, 4, '#0f172a');
    cx.strokeStyle = '#10b981'; cx.lineWidth = 1.2;
    cx.beginPath(); cx.arc(W / 2 - 14, 226, 14, 0, Math.PI * 2); cx.stroke();
    cx.fillStyle = '#34d399'; cx.font = '700 7px system-ui, sans-serif';
    cx.fillText('VHF CH.16', W / 2 + 18, 220);
    cx.fillStyle = '#38bdf8'; cx.fillText('TRANSIT', W / 2 + 18, 234);
    /* 4. Kasur Kapten (Bunk Bed Maritim menempel lambung kiri) */
    var bx = 18, by = H * 0.62 + 8, bw = 152, bh = 52;
    kotakBulat(bx, by - 18, bw + 6, 70, 5, '#451a03'); /* rangka kayu kabin */
    kotakBulat(bx + 6, by, bw - 4, bh - 4, 5, '#1e3a8a'); /* kasur kapten */
    kotakBulat(bx + 10, by + 5, 34, 20, 4, '#f8fafc'); /* bantal putih */
    kotakBulat(bx + 48, by + 4, bw - 50, bh - 12, 4, '#0284c7'); /* selimut biru laut */
    /* Meja Peta Navigasi & Lemari Pelampung di kanan */
    kotakBulat(W - 134, H * 0.62 + 14, 114, 34, 4, '#5c3d24');
    kotakBulat(W - 122, H * 0.62 + 6, 38, 12, 2, '#fef3c7'); /* gulungan peta laut */
    kotakBulat(W - 72, H * 0.62 + 4, 26, 14, 2, '#0f172a'); /* konsol radio */
    /* 5. Karakter Pemain + Penghuni/Simpanan/Tamu di Kabin (BISA DI-TAP LANGSUNG!) */
    var yOrg = Math.round(H * 0.62 + 52);
    var penghuniKabin = (s.keluargaRumah || []).slice(0, 3);
    var xPemK = penghuniKabin.length ? W * 0.40 : W * 0.54;
    gambarKarakterRumah(xPemK, yOrg, s.gender || 'cowok', t, { diRumah: true, namaAsli: s.namaPemain || 'Kamu', baju: s.warnaBaju || '#0284c7', tampilan: s.tampilan, usia: s.usiaPemain, hamil: !!s.hamilPemain, label: s.namaPemain || 'Kamu' });
    kotakPemainRumah = { x: xPemK - 26, y: yOrg - 118, w: 52, h: 124 };
    kotakPenghuniRumah = [];
    kotakPasanganRumah = null;
    kotakTamuRumah = null;
    penghuniKabin.forEach(function (pk, idxK) {
      var xPk = W * 0.64 + idxK * 44;
      gambarKarakterRumah(xPk, yOrg + 2, pk.gender || 'cewek', t + 400 + idxK * 220, { diRumah: true, namaAsli: pk.nama, baju: pk.baju || (pk.gender === 'cewek' ? '#ec4899' : '#0f766e'), tampilan: pk.tampilan || null, usia: pk.usia || 24, label: pk.nama });
      if (pk.id) kotakPenghuniRumah.push({ id: pk.id, x: xPk - 26, y: yOrg - 116, w: 52, h: 124 });
    });
    if (s.tamuRumah) {
      var xTmK = W * 0.78;
      gambarKarakterRumah(xTmK, yOrg + 4, s.tamuRumah.gender || 'cewek', t + 650, { diRumah: true, namaAsli: s.tamuRumah.nama, baju: s.tamuRumah.gender === 'cewek' ? '#ec4899' : '#0f766e', tampilan: s.tamuRumah.tampilan || null, usia: s.tamuRumah.usia || 24, label: s.tamuRumah.nama });
      kotakTamuRumah = { x: xTmK - 26, y: yOrg - 114, w: 52, h: 124 };
    }
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.28).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
  }

  /* P597: Kamar Hotel & Penginapan Mewah Interaktif (mirip rumah tapi jauh lebih mewah, beda dekorasi per kelas 1-5) */
  function gambarKamarHotel(s, t) {
    var Hh = s.hotelAktif || { id: 'hotel3', nama: 'Hotel Bintang 3', kelas: 3, kotaNama: '' };
    var kls = Hh.kelas || 3;
    var m = (s.menit || 480) % 1440, gp = gelap(m), malam = gp > 0.35;
    var yFloor = Math.round(H * 0.56);

    /* 1. Palet dinding & lantai mewah berbeda tiap kelas hotel */
    var pal = kls >= 5
      ? { w1: malam ? '#1c1512' : '#3a2c24', w2: malam ? '#2c2018' : '#564133', fl1: malam ? '#251a14' : '#785a42', fl2: malam ? '#18110d' : '#4a3525', trim: '#f59e0b', bed: '#7f1d1d', runner: '#d97706', sofa: '#581c87' }
      : kls === 4
        ? { w1: malam ? '#0f1f26' : '#1e3a44', w2: malam ? '#182f39' : '#2e5563', fl1: malam ? '#1f1c18' : '#6b533b', fl2: malam ? '#14120f' : '#453423', trim: '#e2b857', bed: '#1e3a8a', runner: '#eab308', sofa: '#0f766e' }
        : kls === 3
          ? { w1: malam ? '#1e2230' : '#3b4259', w2: malam ? '#2a3044' : '#535c7a', fl1: malam ? '#2b241d' : '#856548', fl2: malam ? '#1d1813' : '#5c432d', trim: '#cbd5e1', bed: '#334155', runner: '#38bdf8', sofa: '#475569' }
          : kls === 2
            ? { w1: malam ? '#24292e' : '#e7e5e4', w2: malam ? '#2f353b' : '#d6d3d1', fl1: malam ? '#26211c' : '#a88868', fl2: malam ? '#1c1814' : '#7c6248', trim: '#94a3b8', bed: '#0369a1', runner: '#7dd3fc', sofa: '#64748b' }
            : { w1: malam ? '#26221e' : '#f5f0e6', w2: malam ? '#332d27' : '#e5dccb', fl1: malam ? '#241f1a' : '#9ca3af', fl2: malam ? '#1a1612' : '#6b7280', trim: '#a8a29e', bed: '#047857', runner: '#6ee7b7', sofa: '#78716c' };

    var grD = cx.createLinearGradient(0, 0, 0, yFloor);
    grD.addColorStop(0, pal.w1); grD.addColorStop(1, pal.w2);
    cx.fillStyle = grD; cx.fillRect(0, 0, W, yFloor);

    /* Panel wainscoting & lis emas/marmer untuk hotel kelas 3-5 */
    if (kls >= 3) {
      cx.strokeStyle = kls >= 5 ? 'rgba(245,158,11,0.28)' : 'rgba(226,232,240,0.18)';
      cx.lineWidth = 1.5;
      for (var pxH = 48; pxH < W; pxH += 72) {
        cx.strokeRect(pxH, 68, 56, yFloor - 92);
      }
      kotak(0, yFloor - 6, W, 6, pal.trim);
      /* Warm ambient ceiling cove LED strip */
      var grLed = cx.createLinearGradient(0, 42, 0, 96);
      grLed.addColorStop(0, kls >= 4 ? 'rgba(251,191,36,0.30)' : 'rgba(255,255,255,0.16)');
      grLed.addColorStop(1, 'rgba(251,191,36,0)');
      cx.fillStyle = grLed; cx.fillRect(0, 42, W, 54);
    }

    /* Lantai parket kayu / marmer + karpet permadani mewah */
    var grFl = cx.createLinearGradient(0, yFloor, 0, H);
    grFl.addColorStop(0, pal.fl1); grFl.addColorStop(1, pal.fl2);
    cx.fillStyle = grFl; cx.fillRect(0, yFloor, W, H - yFloor);
    cx.strokeStyle = 'rgba(0,0,0,0.16)'; cx.lineWidth = 1;
    for (var lyH = yFloor + 16; lyH < H; lyH += 18) { cx.beginPath(); cx.moveTo(0, lyH); cx.lineTo(W, lyH); cx.stroke(); }
    if (kls >= 3) {
      kotakBulat(W * 0.24, yFloor + 16, W * 0.52, H - yFloor - 26, 10, kls >= 5 ? '#4c0519' : (kls === 4 ? '#134e4a' : '#1e293b'));
      cx.strokeStyle = pal.trim; cx.lineWidth = 2;
      cx.strokeRect(W * 0.24 + 5, yFloor + 21, W * 0.52 - 10, H - yFloor - 36);
    }

    /* 2. Jendela Panoramik City View (kelas 3-5) atau Jendela Kamar (kelas 1-2) */
    var winX = Math.round(W * 0.34), winW = kls >= 4 ? Math.round(W * 0.32) : Math.round(W * 0.24);
    var winY = 82, winH = kls >= 4 ? (yFloor - 110) : 96;
    cx.save();
    cx.beginPath(); cx.rect(winX, winY, winW, winH); cx.clip();
    var grSkyH = cx.createLinearGradient(0, winY, 0, winY + winH);
    if (malam) { grSkyH.addColorStop(0, '#020617'); grSkyH.addColorStop(1, '#1e1b4b'); }
    else if (m > 990 || m < 390) { grSkyH.addColorStop(0, '#312e81'); grSkyH.addColorStop(1, '#fb923c'); }
    else { grSkyH.addColorStop(0, '#0284c7'); grSkyH.addColorStop(1, '#bae6fd'); }
    cx.fillStyle = grSkyH; cx.fillRect(winX, winY, winW, winH);
    /* Siluet gedung pencakar langit + lampu malam berkelip */
    for (var bi = 0; bi < 8; bi++) {
      var bxH = winX + bi * (winW / 7.5), bwH = 22 + (bi % 3) * 12, bhH = 34 + ((bi * 29) % 58);
      kotak(bxH, winY + winH - bhH, bwH, bhH, malam ? '#0f172a' : '#475569');
      if (malam) {
        cx.fillStyle = '#fde047';
        for (var wy = winY + winH - bhH + 6; wy < winY + winH - 6; wy += 9) {
          for (var wx = bxH + 4; wx < bxH + bwH - 6; wx += 7) {
            if (((wx + wy + bi) % 3) !== 0) cx.fillRect(wx, wy, 3, 4);
          }
        }
      }
    }
    cx.restore();
    cx.strokeStyle = pal.trim; cx.lineWidth = 3; cx.strokeRect(winX, winY, winW, winH);
    /* Tirai beludru mewah di kiri-kanan jendela */
    var drapeW = kls >= 4 ? 22 : 14;
    kotak(winX - 4, winY - 4, drapeW, winH + 10, kls >= 5 ? '#7f1d1d' : (kls === 4 ? '#1e3a8a' : '#334155'));
    kotak(winX + winW - drapeW + 4, winY - 4, drapeW, winH + 10, kls >= 5 ? '#7f1d1d' : (kls === 4 ? '#1e3a8a' : '#334155'));

    /* 3. Lampu Gantung Kristal (Chandelier) untuk Bintang 4-5 */
    if (kls >= 4) {
      var chX = W / 2, chY = 58;
      kotak(chX - 2, 0, 4, chY, '#d97706');
      var grCh = cx.createRadialGradient(chX, chY + 12, 4, chX, chY + 12, 75);
      grCh.addColorStop(0, 'rgba(254,240,138,0.55)'); grCh.addColorStop(1, 'rgba(254,240,138,0)');
      cx.fillStyle = grCh; bulat(chX, chY + 12, 75, grCh);
      kotakBulat(chX - 30, chY, 60, 8, 4, '#f59e0b');
      for (var ci = -24; ci <= 24; ci += 12) {
        bulat(chX + ci, chY + 12, 4, '#fef9c3');
        bulat(chX + ci * 0.65, chY + 20, 3, '#fde047');
      }
    } else {
      kotak(W / 2 - 28, 36, 56, 8, '#f8fafc');
    }

    /* 4. Papan Nama Suite Hotel di atas */
    var bdgW = Math.min(280, W * 0.6);
    kotakBulat(W / 2 - bdgW / 2, 16, bdgW, 24, 8, 'rgba(15,23,42,0.82)');
    cx.strokeStyle = pal.trim; cx.lineWidth = 1.2; cx.strokeRect(W / 2 - bdgW / 2 + 1, 17, bdgW - 2, 22);
    cx.font = '800 9.5px system-ui, sans-serif'; cx.fillStyle = '#fef3c7'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText('🏨 ' + String(Hh.nama || 'HOTEL').toUpperCase() + (Hh.kotaNama ? ' · ' + String(Hh.kotaNama).toUpperCase() : ''), W / 2, 28);

    /* 5. Ranjang King-Size Mewah di sisi kiri */
    var bedX = 18, bedY = yFloor - 2, bedW = kls >= 4 ? 196 : 168, bedH = 62;
    /* Headboard empuk berlapis kulit/emas */
    kotakBulat(bedX - 4, bedY - 46, bedW + 8, 52, 8, kls >= 5 ? '#451a03' : '#1e293b');
    if (kls >= 4) { cx.strokeStyle = pal.trim; cx.lineWidth = 2; cx.strokeRect(bedX, bedY - 42, bedW, 44); }
    /* Kasur putih hotel + bantal empuk + bed runner */
    kotakBulat(bedX, bedY - 6, bedW, bedH, 7, '#f8fafc');
    kotakBulat(bedX + 10, bedY - 2, 42, 20, 6, '#e2e8f0');
    kotakBulat(bedX + 58, bedY - 2, 42, 20, 6, '#e2e8f0');
    kotakBulat(bedX + 4, bedY + 20, bedW - 8, 32, 5, pal.bed);
    kotak(bedX + 4, bedY + 34, bedW - 8, 12, pal.runner);
    /* Lampu meja tidur hangat di samping ranjang */
    kotak(bedX + bedW + 10, bedY - 24, 24, 28, '#3f2e21');
    kotakBulat(bedX + bedW + 14, bedY - 44, 16, 16, 4, '#fef08a');

    /* 6. Smart TV Besar + Minibar + Jacuzzi Mewah di sisi kanan */
    var tvX = W - 156, tvY = yFloor - 96;
    kotakBulat(tvX, tvY, 124, 68, 5, '#0f172a');
    var grTv = cx.createLinearGradient(tvX, tvY, tvX + 124, tvY + 68);
    grTv.addColorStop(0, '#1e3a8a'); grTv.addColorStop(1, '#701a75');
    kotak(tvX + 4, tvY + 4, 116, 60, grTv);
    cx.font = '800 8px system-ui, sans-serif'; cx.fillStyle = '#e0f2fe'; cx.textAlign = 'center';
    cx.fillText(kls >= 4 ? 'SMART TV · NETFLIX 4K' : 'CABLE TV', tvX + 62, tvY + 36);
    /* Kabinet minibar & mesin kopi */
    kotakBulat(tvX - 4, yFloor - 12, 134, 32, 4, '#292524');
    kotak(tvX + 8, yFloor - 26, 22, 14, '#0f172a'); /* mesin espresso */
    kotak(tvX + 36, yFloor - 22, 10, 10, '#f8fafc'); /* cangkir */
    /* Jacuzzi / Bathtub mewah kaca di pojok kanan bawah untuk bintang 4-5 */
    if (kls >= 4) {
      var jx = W - 134, jy = yFloor + 34;
      kotakBulat(jx, jy, 114, 42, 14, '#e2e8f0');
      kotakBulat(jx + 7, jy + 6, 100, 30, 10, '#38bdf8');
      cx.fillStyle = 'rgba(255,255,255,0.55)';
      var sw = Math.sin((t || 0) / 420) * 4;
      bulat(jx + 32 + sw, jy + 18, 6, 'rgba(255,255,255,0.45)');
      bulat(jx + 68 - sw, jy + 22, 7, 'rgba(255,255,255,0.4)');
      bulat(jx + 86 + sw * 0.5, jy + 15, 5, 'rgba(255,255,255,0.4)');
    }

    /* 7. Karakter Pemain & Istri/Pasangan di Kamar Hotel (bisa di-tap seperti di rumah!) */
    var yOrgH = Math.round(yFloor + 34);
    var pasH = Hh.pasangan || null;
    var xPemH = pasH ? W * 0.43 : W * 0.52;
    gambarKarakterRumah(xPemH, yOrgH, s.gender || 'cowok', t, {
      diRumah: true, namaAsli: s.namaPemain || 'Kamu',
      baju: s.warnaBaju || '#0284c7', tampilan: s.tampilan,
      usia: s.usiaPemain, hamil: !!s.hamilPemain, label: s.namaPemain || 'Kamu'
    });
    kotakPemainRumah = { x: xPemH - 26, y: yOrgH - 118, w: 52, h: 124 };
    kotakPenghuniRumah = [];
    kotakPasanganRumah = null;
    kotakTamuRumah = null;
    if (pasH) {
      var xPasH = W * 0.59;
      gambarKarakterRumah(xPasH, yOrgH + 2, pasH.gender || 'cewek', t + 420, {
        diRumah: true, namaAsli: pasH.nama,
        baju: pasH.gender === 'cewek' ? '#db2777' : '#0f766e',
        tampilan: pasH.tampilan || null, usia: pasH.usia || 24,
        hamil: !!pasH.hamil, label: pasH.nama + ' (Istri)'
      });
      kotakPasanganRumah = { x: xPasH - 26, y: yOrgH - 116, w: 52, h: 124 };
    }
    if (gp > 0) { cx.fillStyle = 'rgba(12,10,24,' + (gp * 0.22).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
  }

  /* P288: Animasi Perjalanan Naik Motor Utama / Gojek menuju Pelabuhan + Boarding Penumpang di Pintu Bawah (Antara Ekonomi & VIP) */
  function gambarBoardingKapal(s, t) {
    var st = s.boardingKapal || {};
    var m = (s.menit || 480) % 1440, gp = gelap(m), malam = gp > 0.35;
    var yAir = Math.round(H * 0.46);
    gambarLangit(m, t, s);
    bukitLatar(yAir - 4, 22, malam ? '#183024' : '#4b7c54', 0, 80, 3);
    /* Air sungai tenang di dermaga */
    var grA = cx.createLinearGradient(0, yAir, 0, H);
    grA.addColorStop(0, malam ? '#152528' : '#3d6b5e'); grA.addColorStop(1, malam ? '#0b1518' : '#1e3a34');
    cx.fillStyle = grA; cx.fillRect(0, yAir, W, H - yAir);
    /* Kapal Express bersandar di samping dermaga (P317: Seri 3 lebih besar, panjang, 3 tingkat & livery biru-emas samudra!) */
    var isS3B = st.kapalSeri === 3;
    var cxK = W * 0.50, cyK = yAir + 38;
    cx.save(); cx.translate(cxK, cyK);
    if (isS3B) {
      /* KM. Express Poly Nusantara 3 (54m · 448 Kursi · 3 Tingkat: Dek Bawah + Dek Atas Full + Bridge Komando) */
      /* Knalpot kembar besar di buritan */
      kotakBulat(-154, -44, 14, 24, 3, '#1e293b'); kotakBulat(-136, -40, 12, 20, 3, '#334155');
      kotak(-154, -44, 14, 4, '#d97706'); kotak(-136, -40, 12, 3.5, '#d97706');
      /* Dek 3: Bridge / Anjungan Komando Tinggi + Kubah Radar Satelit */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3;
      cx.beginPath(); cx.moveTo(42, -38); cx.lineTo(42, -56); cx.lineTo(106, -56); cx.lineTo(126, -38); cx.closePath(); cx.fill(); cx.stroke();
      kotak(42, -58, 64, 3, '#d97706');
      bulat(64, -63, 5.5, '#f8fafc'); kotak(82, -66, 2.5, 10, '#334155');
      poli([92, -53, 104, -53, 118, -41, 92, -41], '#0f172a');
      /* Dek 2: Kabin Atas Full-Length (VVIP + VIP Atas) */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3;
      cx.beginPath(); cx.moveTo(-124, -18); cx.lineTo(-124, -38); cx.lineTo(128, -38); cx.lineTo(148, -18); cx.closePath(); cx.fill(); cx.stroke();
      kotak(-124, -39.5, 252, 2.5, '#0f172a');
      for (var j2b = 0; j2b < 16; j2b++) kotakBulat(-116 + j2b * 14.5, -33.5, 11.2, 9.5, 2.2, '#0f172a');
      /* Dek 1: Lambung Samudra Besar (putih-navy-emas) */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.5;
      cx.beginPath(); cx.moveTo(-162, -18); cx.lineTo(140, -18); cx.lineTo(172, -11); cx.quadraticCurveTo(164, 9, 144, 17); cx.lineTo(-158, 17); cx.closePath(); cx.fill(); cx.stroke();
      kotak(-160, 4, 316, 6, '#0f172a'); kotak(-159, 10, 308, 3, '#d97706'); kotak(-158, 13, 302, 4, '#0369a1');
      for (var je3 = 0; je3 < 15; je3++) kotakBulat(-136 + je3 * 8.4, -13, 6.4, 8.8, 1.8, '#0f172a');
      for (var jp3 = 0; jp3 < 11; jp3++) kotakBulat(20 + jp3 * 10.2, -13, 8.0, 8.8, 2.0, '#0f172a');
      kotakBulat(-4, -15, 18, 27, 2, '#1e293b'); kotak(-2, -13, 14, 23, '#fde68a');
      cx.font = '800 6.5px system-ui, sans-serif'; cx.fillStyle = '#fef08a'; cx.textAlign = 'center';
      cx.fillText('KM. EXPRESS POLY NUSANTARA 3', -2, 8.5);
    } else {
      /* Dek atas VVIP + pagar bagasi (Seri 02 · 224 Kursi) */
      cx.strokeStyle = '#94a3b8'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.moveTo(-112, -26); cx.lineTo(10, -26); cx.stroke();
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#334155'; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(10, -15); cx.lineTo(10, -35); cx.lineTo(84, -35); cx.lineTo(108, -15); cx.closePath(); cx.fill(); cx.stroke();
      kotak(10, -36.5, 74, 2.5, '#0284c7');
      for (var jv = 0; jv < 5; jv++) kotakBulat(15 + jv * 11.5, -31, 9.2, 8.5, 2.4, '#0f172a');
      /* Lambung aluminium */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#334155'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.moveTo(-138, -15); cx.lineTo(116, -15); cx.lineTo(146, -10); cx.quadraticCurveTo(140, 6, 122, 14); cx.lineTo(-134, 14); cx.closePath(); cx.fill(); cx.stroke();
      kotak(-136, 4, 266, 4.5, '#0284c7'); kotak(-135, 8.5, 258, 2.2, '#dc2626');
      /* Jendela Ekonomi (kiri) & VIP (kanan) */
      for (var je = 0; je < 12; je++) kotakBulat(-116 + je * 8.4, -10.5, 6.8, 8.2, 2.0, '#0f172a');
      for (var jp = 0; jp < 7; jp++) kotakBulat(22 + jp * 10.2, -10.5, 8.2, 8.2, 2.2, '#0f172a');
      /* PINTU MASUK PENUMPANG BAWAH (terbuka tepat di antara Ruang Ekonomi & VIP!) */
      kotakBulat(-4, -13, 18, 24, 2, '#1e293b');
      kotak(-2, -11, 14, 20, '#fde68a'); /* cahaya hangat pintu kabin terbuka */
      cx.font = '800 6.5px system-ui, sans-serif'; cx.fillStyle = '#0f172a'; cx.textAlign = 'center';
      cx.fillText('EKO', -62, -17); cx.fillText('PINTU', 5, -17); cx.fillText('VIP', 54, -17);
    }
    cx.restore();
    /* Dermaga Beton & Gangway (Jembatan Masuk ke Pintu Tengah Bawah Kapal!) */
    var yDerm = yAir + 66;
    kotak(0, yDerm, W, H - yDerm, malam ? '#334155' : '#94a3b8');
    kotak(0, yDerm, W, 6, '#e2e8f0');
    /* Papan gangway miring menuju pintu antara Ekonomi dan VIP */
    cx.strokeStyle = '#78350f'; cx.lineWidth = 10;
    cx.beginPath(); cx.moveTo(cxK - 18, yDerm + 8); cx.lineTo(cxK + 4, cyK + 8); cx.stroke();
    cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(cxK - 24, yDerm - 6); cx.lineTo(cxK - 2, cyK - 6); cx.stroke();
    /* Tali tambat dermaga */
    cx.strokeStyle = '#fef08a'; cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(cxK - 110, cyK + 6); cx.lineTo(cxK - 125, yDerm + 4); cx.moveTo(cxK + 115, cyK + 4); cx.lineTo(cxK + 132, yDerm + 4); cx.stroke();
    /* Animasi penumpang berjalan antre masuk lewat pintu bawah (P293: memakai avatar potret terkini + Nahkoda mengawasi!) */
    var warnaB = ['#ef4444', '#0284c7', '#16a34a', '#d97706', '#7c3aed', '#0f766e'];
    for (var ip = 0; ip < 6; ip++) {
      var ph = (((t || 0) / 3600 + ip / 6) % 1);
      var px, py;
      if (ph < 0.65) {
        var u1 = ph / 0.65;
        px = 24 + u1 * (cxK - 42);
        py = yDerm + 22 + Math.sin(u1 * 18) * 1.2;
      } else {
        var u2 = (ph - 0.65) / 0.35;
        px = (cxK - 18) + u2 * 22;
        py = (yDerm + 14) + u2 * ((cyK + 10) - (yDerm + 14));
      }
      var alpP = ph > 0.92 ? Math.max(0, (1 - ph) / 0.08) : 1;
      var gPn = (ip % 2 === 0) ? 'cewek' : 'cowok';
      cx.save(); cx.globalAlpha = alpP;
      kotakBulat(px - 4.5, py - 10, 9, 11, 2.5, warnaB[ip % warnaB.length]);
      kotak(px - 3.5, py + 1, 3, 7, '#1e293b'); kotak(px + 0.5, py + 1, 3, 7, '#1e293b');
      gambarKepalaPotret(px, py - 15.5, 6.2, gPn, tampilanDariNama('board_' + ip, gPn, ip === 2), { tanpaLeher: true, baju: warnaB[ip % warnaB.length] });
      cx.restore();
    }
    /* Nahkoda (avatar terkini pemain) berdiri di tepi dermaga memantau boarding */
    gambarKarakterRumah(W - 56, yDerm + 52, s.gender || 'cowok', t, { skala: 0.60, baju: '#f8fafc', celana: '#0f172a', tampilan: s.tampilan, usia: s.usiaPemain, label: '⚓ ' + (s.namaPemain || 'Nahkoda') });
    teksTengah('🎫 BOARDING DERMAGA · ' + String(st.pelabuhanNama || 'PELABUHAN').toUpperCase(), Math.max(188, yAir - 68), 13);
    teksTengah('Penumpang masuk lewat pintu bawah (antara Ekonomi & VIP) · ' + (st.jmlTotal || 192) + '/' + (st.totalKursi || 224) + ' Kursi', Math.max(206, yAir - 50), 10.5);
  }

  /* P288: Animasi Intro Kabin (Ekonomi 5s -> VIP 5s -> VVIP 5s) sebelum pelayaran utama dimulai */
  function gambarKabinKapal(s, t, tr, kelas) {
    var isVvip = kelas === 'kabin_vvip', isVip = kelas === 'kabin_vip';
    var bgAtas = isVvip ? '#451a03' : isVip ? '#134e4a' : '#0c4a6e';
    var bgDind = isVvip ? '#fef3c7' : isVip ? '#ccfbf1' : '#e0f2fe';
    var wKursi = isVvip ? '#b45309' : isVip ? '#0f766e' : '#0284c7';
    var isS3K = tr.kapalSeri === 3;
    var jmlK = tr.jmlKelas ? (isVvip ? (tr.jmlKelas.vvip + '/' + (isS3K ? 80 : 40)) : isVip ? (tr.jmlKelas.vip + '/' + (isS3K ? 128 : 64)) : (tr.jmlKelas.ekonomi + '/' + (isS3K ? 240 : 120))) : '';
    var judulK = isVvip ? '👑 KABIN VVIP (DEK ATAS)' : isVip ? '⭐ KABIN VIP (DEK BAWAH DEPAN)' : '💺 KABIN EKONOMI (DEK BAWAH BELAKANG)';
    /* Dinding kabin, plafon AC & lantai lorong perspektif */
    kotak(0, 0, W, H, bgDind);
    kotak(0, 0, W, 210, bgAtas);
    /* Lampu plafon LED & kisi AC */
    for (var lp = 0; lp < 4; lp++) {
      var yl = 160 + lp * 12;
      kotakBulat(W / 2 - (44 + lp * 16), yl, (44 + lp * 16) * 2, 4, 2, 'rgba(255,255,255,0.75)');
    }
    /* Jendela samping kanan-kiri menampilkan air & langit luar */
    for (var jw = 0; jw < 4; jw++) {
      var yw = 222 + jw * 36;
      kotakBulat(8, yw, 34, 24, 4, '#0284c7');
      kotakBulat(W - 42, yw, 34, 24, 4, '#0284c7');
      kotak(10, yw + 13, 30, 9, '#0369a1'); kotak(W - 40, yw + 13, 30, 9, '#0369a1');
    }
    /* Lantai lorong tengah */
    poli([W / 2 - 22, 220, W / 2 + 22, 220, W / 2 + 48, H, W / 2 - 48, H], '#94a3b8');
    /* Barisan kursi 4 kiri + 4 kanan terisi penumpang duduk tenang */
    var warnaBajuP = ['#ef4444', '#2563eb', '#16a34a', '#9333ea', '#ea580c', '#0d9488', '#334155', '#db2777'];
    var nBaris = isVvip ? 4 : isVip ? 5 : 6;
    for (var b = 0; b < nBaris; b++) {
      var u = b / Math.max(1, nBaris - 1);
      var yb = 236 + u * (H - 360);
      var sc = 0.62 + u * 0.52;
      var lorHalf = 22 + u * 24;
      var seatW = Math.round(18 * sc), seatH = Math.round(24 * sc);
      for (var k = 0; k < 4; k++) {
        var xL = W / 2 - lorHalf - (k + 1) * (seatW + 3);
        var xR = W / 2 + lorHalf + k * (seatW + 3);
        var swB = Math.sin((t || 0) / 900 + b + k) * 0.6;
        /* Kursi & penumpang kiri (P293: memakai avatar potret terkini) */
        kotakBulat(xL, yb, seatW, seatH, 4, wKursi);
        if ((b * 7 + k * 3) % 9 !== 0) {
          var gPL = ((b + k) % 2 === 0) ? 'cewek' : 'cowok';
          var bjPL = warnaBajuP[(b + k) % warnaBajuP.length];
          kotakBulat(xL + 2, yb + 8 * sc, seatW - 4, 12 * sc, 3, bjPL);
          gambarKepalaPotret(xL + seatW / 2, yb + 2 + swB, 6.2 * sc, gPL, tampilanDariNama('kabL_' + b + '_' + k, gPL, (b + k) % 4 === 0), { tanpaLeher: true, baju: bjPL });
        }
        /* Kursi & penumpang kanan */
        kotakBulat(xR, yb, seatW, seatH, 4, wKursi);
        if ((b * 5 + k * 2) % 11 !== 0) {
          var gPR = ((b + k + 1) % 2 === 0) ? 'cewek' : 'cowok';
          var bjPR = warnaBajuP[(b + k + 3) % warnaBajuP.length];
          kotakBulat(xR + 2, yb + 8 * sc, seatW - 4, 12 * sc, 3, bjPR);
          gambarKepalaPotret(xR + seatW / 2, yb + 2 - swB, 6.2 * sc, gPR, tampilanDariNama('kabR_' + b + '_' + k, gPR, (b + k) % 3 === 0), { tanpaLeher: true, baju: bjPR });
        }
      }
    }
    /* Nahkoda (avatar terkini pemain) berjalan mengecek kenyamanan penumpang di lorong kabin */
    var yCekK = H - 72 + Math.sin((t || 0) / 520) * 6;
    gambarKarakterRumah(W / 2, yCekK, s.gender || 'cowok', t, { skala: 0.62, jalan: true, baju: '#f8fafc', celana: '#0f172a', tampilan: s.tampilan, usia: s.usiaPemain, label: '⚓ ' + (s.namaPemain || 'Nahkoda') });
    var sisaS = Math.ceil(tr.faseDetik || 0);
    kotakBulat(18, 178, W - 36, 36, 9, 'rgba(15,23,42,0.82)');
    cx.font = '800 11px system-ui, sans-serif'; cx.fillStyle = '#f8fafc'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText(judulK + (jmlK ? (' · ' + jmlK + ' Terisi') : ''), W / 2, 190);
    cx.font = '700 9.5px system-ui, sans-serif'; cx.fillStyle = '#38bdf8';
    cx.fillText('Pengecekan penumpang kabin · lanjut dalam ' + sisaS + ' detik...', W / 2, 205);
  }

  function gambarKapalExpress(s, t) {
    var tr = s.kapalExpress || {};
    /* P288: Urutan Intro: Lepas Tali (4s) -> Kabin Ekonomi (5s) -> Kabin VIP (5s) -> Kabin VVIP (5s) -> Berlayar Utama */
    if (tr.fase === 'kabin_ekonomi' || tr.fase === 'kabin_vip' || tr.fase === 'kabin_vvip') {
      return gambarKabinKapal(s, t, tr, tr.fase);
    }
    var m = (s.menit || 540) % 1440, gp = gelap(m);
    var malam = gp > 0.35;
    var isLepasTali = tr.fase === 'lepas_tali';
    var sog = isLepasTali ? 4.5 : (tr.sog || 0);
    var isSungai = isLepasTali || tr.zona === 'sungai';
    var jarakSg = tr.jarakKeSungaiKm != null ? tr.jarakKeSungaiKm : (isSungai ? 0 : 50);
    var gelM = (tr.cuaca && tr.cuaca.gelombangM) || 0.8;
    var offPantai = tr.offsetPantaiKm != null ? tr.offsetPantaiKm : 7.0;
    var yAir = Math.round(H * 0.45);

    /* 1. Langit Dinamis */
    gambarLangit(m, t, s);

    /* 2. Garis Pantai / Tepian Sungai:
       - Di sungai: pepohonan & rumah lanting tepi sungai
       - Di laut lepas (jarakKeSungaiKm > 12 km): MURNI LAUT LEPAS 360°, TIDAK ADA DARATAN!
       - Saat mendekati muara/sungai (<= 12 km): garis pantai muncul pelan dari kejauhan! */
    var geserLatar = ((t || 0) * Math.max(0.012, sog * 0.0018)) % (W + 120);
    if (isSungai) {
      bukitLatar(yAir - 4, 24, malam ? '#183024' : '#3d7a4a', geserLatar * 0.35, 70, 3);
      for (var rh = 0; rh < 5; rh++) {
        var rx = (((rh * 98 - geserLatar) % (W + 110)) + W + 110) % (W + 110) - 40;
        kotak(rx, yAir - 22, 34, 20, malam ? '#3e2d24' : '#a1734d');
        poli([rx - 4, yAir - 22, rx + 17, yAir - 34, rx + 38, yAir - 22], malam ? '#2b1e19' : '#7c3f2c');
        kotak(rx + 6, yAir - 14, 7, 7, malam ? '#fde047' : '#334155');
        kotak(rx + 20, yAir - 14, 7, 7, malam ? '#fde047' : '#334155');
        pohonSawit(rx + 46, yAir, 0.72);
      }
    } else if (jarakSg <= 12) {
      /* Mendekati muara sungai: siluet pantai perlahan muncul di cakrawala */
      var frPantai = Math.max(0.12, Math.min(1, (12 - jarakSg) / 12));
      bukitLatar(yAir - 1, Math.round(20 * frPantai), malam ? '#1d2f3e' : '#6f9c88', geserLatar * 0.12, 95, 2);
    }

    /* 3. Permukaan Air Sungai (cokelat-kehijauan) vs Laut Lepas (biru dalam) + Ombak Tenang Realistis */
    var grAir = cx.createLinearGradient(0, yAir, 0, H);
    if (isSungai) {
      grAir.addColorStop(0, malam ? '#152528' : '#3d6b5e');
      grAir.addColorStop(1, malam ? '#0b1518' : '#23423b');
    } else {
      grAir.addColorStop(0, malam ? '#0b1e38' : '#0369a1');
      grAir.addColorStop(0.55, malam ? '#081529' : '#075985');
      grAir.addColorStop(1, malam ? '#050d1a' : '#0c4a6e');
    }
    cx.fillStyle = grAir; cx.fillRect(0, yAir, W, H - yAir);

    /* Garis gelombang bergerak halus */
    var ampGel = isSungai ? 0.9 : Math.min(2.6, 1.0 + gelM * 0.7);
    var gOmbak = ((t || 0) * Math.max(0.025, sog * 0.0038)) % 68;
    cx.strokeStyle = malam ? 'rgba(148,163,184,0.18)' : 'rgba(224,242,254,0.34)';
    cx.lineWidth = 1.4;
    for (var wRow = 0; wRow < 5; wRow++) {
      var wy = yAir + 16 + wRow * 24;
      for (var wx = -68; wx < W + 68; wx += 68) {
        var xx = wx - gOmbak + (wRow % 2) * 34;
        cx.beginPath(); cx.moveTo(xx, wy); cx.quadraticCurveTo(xx + 16, wy - ampGel * 0.65, xx + 32, wy); cx.stroke();
      }
    }

    /* 4. EKSTERIOR KAPAL EXPRESS ALUMINIUM STABIL (Tidak melompat-lompat / terombang-ambing liar!) */
    var uLepas = isLepasTali ? Math.max(0, Math.min(1, 1 - (tr.faseDetik || 0) / Math.max(1, tr.faseDurasi || 4))) : 0;
    var bobY = isLepasTali ? 0 : Math.sin((t || 0) / (isSungai ? 1100 : 820)) * (isSungai ? 0.55 : Math.min(1.4, 0.7 + gelM * 0.35));
    var pitchR = isLepasTali ? 0 : (Math.cos((t || 0) / (isSungai ? 1300 : 960)) * (isSungai ? 0.002 : 0.0045) - (sog > 40 ? 0.006 : 0));
    var cxK = W * 0.5 + (isLepasTali ? uLepas * 28 : 0);
    var cyK = yAir + 52 + bobY;

    /* Jika fase lepas tali: gambar dermaga & tali tambat yang dilepas */
    if (isLepasTali) {
      var xDerm = -uLepas * 45;
      kotak(xDerm, yAir + 74, W * 0.72, 22, '#64748b');
      kotak(xDerm, yAir + 74, W * 0.72, 4, '#e2e8f0');
      if (uLepas < 0.55) {
        cx.strokeStyle = '#fef08a'; cx.lineWidth = 2;
        cx.beginPath(); cx.moveTo(cxK - 115, cyK + 8); cx.lineTo(xDerm + 75, yAir + 78); cx.stroke();
      }
    }

    /* Riak air buritan (Wake) di belakang lambung */
    if (sog > 1.5) {
      var pWake = Math.min(1, sog / 52);
      cx.fillStyle = 'rgba(240,249,255,' + (0.30 + pWake * 0.45).toFixed(2) + ')';
      for (var wk = 0; wk < 9; wk++) {
        var wxK = cxK - 140 - wk * 14 - (((t || 0) * 0.075 * (1 + pWake)) % 14);
        var wyK = cyK + 9 + Math.sin((t || 0) / 220 + wk) * 1.4;
        cx.beginPath(); cx.ellipse(wxK, wyK, 10 + wk * 2.3, 2.4 + pWake * 2.6, 0, 0, Math.PI * 2); cx.fill();
      }
      /* Semburan buritan sisi jauh di belakang haluan */
      var bowFarH = 6 + pWake * 18;
      var bowFarLen = 20 + pWake * 34;
      var grBowF = cx.createLinearGradient(cxK + 148, cyK + 10, cxK + 146 - bowFarLen, cyK + 8 - bowFarH);
      grBowF.addColorStop(0, 'rgba(255,255,255,' + (0.55 + pWake * 0.30).toFixed(2) + ')');
      grBowF.addColorStop(1, 'rgba(224,242,254,0)');
      cx.fillStyle = grBowF;
      cx.beginPath();
      cx.moveTo(cxK + 148, cyK + 9);
      cx.quadraticCurveTo(cxK + 154 + pWake * 10, cyK + 2 - bowFarH * 0.7, cxK + 138 - bowFarLen * 0.55, cyK + 6 - bowFarH);
      cx.lineTo(cxK + 126, cyK + 13);
      cx.closePath(); cx.fill();
    }

    cx.save();
    cx.translate(cxK, cyK);
    cx.rotate(pitchR);

    /* A) Cerobong Knalpot di atas Ruang Mesin (belakang kiri) + ASAP REALISTIS! */
    /* 1 mesin sungai -> asap transparan tipis; 2 mesin utama -> asap hitam tebal; 3-4 mesin -> asap hitam sangat pekat! */
    var mUt = tr.mesinUtama || 0;
    var mSg = tr.mesinSungaiKmh || 0;
    var adaAsap = mUt > 0 || mSg > 0.5;
    if (adaAsap) {
      var nPuff = mUt >= 3 ? 11 : mUt >= 2 ? 8 : mUt === 1 ? 6 : 5;
      var spdAsap = 0.06 + (mUt * 0.03) + (mSg * 0.002);
      for (var ap = 0; ap < nPuff; ap++) {
        var phA = (((t || 0) * spdAsap / 140 + ap / nPuff) % 1);
        var ax = -124 - phA * (42 + mUt * 22);
        var ay = -26 - phA * (18 + mUt * 8) + Math.sin(phA * 6 + ap) * 3;
        var ar = 4 + phA * (mUt >= 3 ? 16 : mUt >= 2 ? 12 : 7);
        var colAsap = mUt >= 3
          ? 'rgba(15,23,42,' + ((1 - phA) * 0.86).toFixed(2) + ')'
          : mUt >= 2
            ? 'rgba(30,41,59,' + ((1 - phA) * 0.72).toFixed(2) + ')'
            : mUt === 1
              ? 'rgba(71,85,105,' + ((1 - phA) * 0.48).toFixed(2) + ')'
              : 'rgba(226,232,240,' + ((1 - phA) * 0.24).toFixed(2) + ')'; /* asap transparan tipis mesin sungai! */
        bulat(ax, ay, ar, colAsap);
      }
    }
    var isS3E = (tr.kapalSeri === 3);
    if (isS3E) {
      cx.scale(0.92, 0.92);
      /* === DESAIN KHUSUS KM. EXPRESS POLY NUSANTARA 3 (54m · 448 KURSI · 3 TINGKAT · LIVERY NAVY-EMAS SAMUDRA) === */
      /* Cerobong Knalpot Kembar Besar */
      kotakBulat(-154, -44, 15, 26, 3, '#1e293b'); kotak(-154, -44, 15, 4, '#d97706');
      kotakBulat(-136, -40, 13, 22, 3, '#334155'); kotak(-136, -40, 13, 3.5, '#d97706');
      /* Dek 3: Bridge / Anjungan Komando Tinggi + Kubah Radar Satelit + Tiang Radar Berputar */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3;
      cx.beginPath(); cx.moveTo(42, -38); cx.lineTo(42, -56); cx.lineTo(108, -56); cx.lineTo(128, -38); cx.closePath(); cx.fill(); cx.stroke();
      kotak(42, -58, 66, 3, '#d97706');
      bulat(62, -63, 5.5, '#f8fafc'); cx.strokeStyle = '#94a3b8'; cx.lineWidth = 1; cx.beginPath(); cx.arc(62, -63, 5.5, 0, Math.PI * 2); cx.stroke();
      kotak(82, -66, 3, 10, '#334155');
      var wRad3 = 16 * Math.abs(Math.cos((t || 0) / 240));
      kotak(83.5 - wRad3 / 2, -67.5, Math.max(3, wRad3), 2.6, '#f8fafc');
      poli([92, -53, 106, -53, 120, -40, 92, -40], '#0f172a');
      if (tr.sorot) {
        var grSor3 = cx.createLinearGradient(122, -42, 245, 16);
        grSor3.addColorStop(0, 'rgba(254,249,195,0.75)'); grSor3.addColorStop(1, 'rgba(254,249,195,0)');
        cx.fillStyle = grSor3;
        cx.beginPath(); cx.moveTo(120, -44); cx.lineTo(248, -54); cx.lineTo(248, 36); cx.lineTo(120, -38); cx.closePath(); cx.fill();
      }
      /* Dek 2: Kabin Atas Full-Length (VVIP 80 kursi + Dek Bagasi Tertutup/Berpagar Modern) */
      cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.3;
      cx.beginPath(); cx.moveTo(-124, -18); cx.lineTo(-124, -38); cx.lineTo(128, -38); cx.lineTo(148, -18); cx.closePath(); cx.fill(); cx.stroke();
      kotak(-124, -39.5, 252, 2.5, '#0f172a');
      for (var jv3 = 0; jv3 < 16; jv3++) {
        kotakBulat(-116 + jv3 * 14.5, -33.5, 11.2, 9.5, 2.2, malam ? '#1e3a5f' : '#0f172a');
      }
      /* Dek 1: Lambung Utama Besar (54m · 2× kapasitas · Livery Navy-Emas-Biru Samudra) */
      var grHull3 = cx.createLinearGradient(0, -18, 0, 18);
      grHull3.addColorStop(0, '#ffffff'); grHull3.addColorStop(0.55, '#e2e8f0'); grHull3.addColorStop(1, '#94a3b8');
      cx.fillStyle = grHull3; cx.strokeStyle = '#1e293b'; cx.lineWidth = 1.5;
      cx.beginPath(); cx.moveTo(-162, -18); cx.lineTo(140, -18); cx.lineTo(172, -11); cx.quadraticCurveTo(164, 9, 144, 17); cx.lineTo(-158, 17); cx.closePath(); cx.fill(); cx.stroke();
      kotak(-160, 4, 316, 6, '#0f172a');
      kotak(-159, 10, 308, 3, '#d97706');
      kotak(-158, 13, 302, 4, '#0369a1');
      for (var je3e = 0; je3e < 15; je3e++) kotakBulat(-136 + je3e * 8.4, -13, 6.4, 8.8, 1.8, malam ? '#1e3a5f' : '#0f172a');
      kotakBulat(-4, -14, 12, 16, 1.8, '#cbd5e1'); cx.strokeStyle = '#475569'; cx.lineWidth = 1; cx.strokeRect(-4, -14, 12, 16);
      for (var jp3e = 0; jp3e < 11; jp3e++) kotakBulat(16 + jp3e * 10.6, -13, 8.2, 8.8, 2.0, malam ? '#1e3a5f' : '#0f172a');
      kotakBulat(-156, -11, 16, 8, 1.5, '#334155');
      cx.font = '800 6.5px system-ui, sans-serif'; cx.fillStyle = '#fef08a'; cx.textAlign = 'center';
      cx.fillText('KM. EXPRESS POLY NUSANTARA 3', -2, 8.5);
    } else {
    kotakBulat(-132, -28, 12, 14, 2, '#475569');
    kotak(-132, -28, 12, 3, '#0f172a');

    /* B) Dek Atas Belakang: BAGASI TERBUKA BERPAGAR (tanpa atap, tepat di atas Ekonomi) */
    cx.strokeStyle = '#94a3b8'; cx.lineWidth = 1.4;
    cx.beginPath(); cx.moveTo(-112, -26); cx.lineTo(10, -26); cx.stroke();
    for (var pgX = -110; pgX <= 10; pgX += 15) {
      cx.beginPath(); cx.moveTo(pgX, -26); cx.lineTo(pgX, -15); cx.stroke();
    }
    kotakBulat(-96, -24, 18, 9, 2, '#b45309');
    kotakBulat(-74, -23, 14, 8, 2, '#0284c7');
    kotakBulat(-54, -25, 22, 10, 2, '#475569');
    kotakBulat(-26, -23, 16, 8, 2, '#0f766e');

    /* C) Dek Atas Depan: KABIN VVIP (5 baris jendela rounded gelap, di atas VIP) + RUANG KEMUDI (Wheelhouse) */
    cx.fillStyle = '#f8fafc'; cx.strokeStyle = '#334155'; cx.lineWidth = 1.2;
    cx.beginPath();
    cx.moveTo(10, -15);
    cx.lineTo(10, -35);
    cx.lineTo(84, -35);
    cx.lineTo(108, -15);
    cx.closePath(); cx.fill(); cx.stroke();
    kotak(10, -36.5, 74, 2.5, '#0284c7');
    kotak(66, -42, 3, 6, '#475569');
    var wRad = 12 * Math.abs(Math.cos((t || 0) / 260));
    kotak(67.5 - wRad / 2, -43.5, Math.max(2, wRad), 2.2, '#f8fafc');
    for (var jv = 0; jv < 5; jv++) {
      kotakBulat(15 + jv * 11.5, -31, 9.2, 8.5, 2.4, malam ? '#1e3a5f' : '#0f172a');
    }
    poli([76, -32, 86, -32, 100, -19, 76, -19], '#0f172a');

    /* Lampu Sorot Haluan (Searchlight) saat diaktifkan! */
    if (tr.sorot) {
      var grSor = cx.createLinearGradient(104, -22, 230, 12);
      grSor.addColorStop(0, 'rgba(254,249,195,0.72)');
      grSor.addColorStop(1, 'rgba(254,249,195,0)');
      cx.fillStyle = grSor;
      cx.beginPath(); cx.moveTo(102, -24); cx.lineTo(235, -34); cx.lineTo(235, 36); cx.lineTo(102, -18); cx.closePath(); cx.fill();
    }

    /* D) Lambung Utama Aluminium (Dek Bawah: Ruang Mesin + Toilet + Ekonomi + Pintu Tengah + VIP + Haluan Runcing) */
    var grHull = cx.createLinearGradient(0, -16, 0, 16);
    grHull.addColorStop(0, '#ffffff');
    grHull.addColorStop(0.58, '#e2e8f0');
    grHull.addColorStop(1, '#94a3b8');
    cx.fillStyle = grHull; cx.strokeStyle = '#334155'; cx.lineWidth = 1.4;
    cx.beginPath();
    cx.moveTo(-138, -15);
    cx.lineTo(116, -15);
    cx.lineTo(148, -10);
    cx.quadraticCurveTo(142, 6, 124, 14);
    cx.lineTo(-134, 14);
    cx.lineTo(-138, -15);
    cx.closePath(); cx.fill(); cx.stroke();

    /* Strip livery khas Express Bahari / Poly Nusantara */
    kotak(-136, 4, 268, 4.5, '#0284c7');
    kotak(-135, 8.5, 260, 2.2, '#dc2626');
    kotak(-134, 11, 256, 3, '#1e3a8a');

    /* Jendela Dek Bawah: Ekonomi (kiri) + Pintu Bawah (tengah) + VIP (kanan) */
    for (var je = 0; je < 13; je++) {
      kotakBulat(-108 + je * 7.8, -10.5, 6.2, 8.2, 2.0, malam ? '#1e3a5f' : '#0f172a');
    }
    kotakBulat(-2, -11.5, 11, 14, 1.8, '#cbd5e1'); /* pintu penumpang tertutup antara Ekonomi & VIP */
    cx.strokeStyle = '#475569'; cx.lineWidth = 1; cx.strokeRect(-2, -11.5, 11, 14);
    for (var jp = 0; jp < 8; jp++) {
      kotakBulat(15 + jp * 9.8, -10.5, 8.0, 8.2, 2.2, malam ? '#1e3a5f' : '#0f172a');
    }
    /* Ventilasi Ruang Mesin di buritan */
    kotakBulat(-132, -9, 16, 7, 1.5, '#334155');
    }

    /* E) P288: 4 SELANG / PIPA PEMBUANGAN AIR BILGE (Bilge Pump Outlets) sepanjang lambung kapal! */
    var bilgeX = [-94, -36, 26, 82];
    for (var bxI = 0; bxI < bilgeX.length; bxI++) {
      var bx0 = bilgeX[bxI];
      /* Lubang pipa pembuangan aluminium */
      bulat(bx0, 1.5, 2.0, '#334155');
      /* Aliran air melengkung memancar ke bawah permukaan air */
      var swayB = Math.sin((t || 0) / 140 + bxI * 1.3) * 1.1;
      cx.strokeStyle = 'rgba(224,242,254,0.85)'; cx.lineWidth = 1.7;
      cx.beginPath();
      cx.moveTo(bx0, 2);
      cx.quadraticCurveTo(bx0 - 4 - Math.min(8, sog * 0.14), 7, bx0 - 7 - Math.min(12, sog * 0.20) + swayB, 14.5);
      cx.stroke();
      /* Percikan kecil saat air pembuangan menyentuh permukaan laut */
      var dropPh = (((t || 0) / 240 + bxI * 0.25) % 1);
      bulat(bx0 - 7 - Math.min(12, sog * 0.20), 14.5 - dropPh * 2, 1.5 + (1 - dropPh) * 1.2, 'rgba(255,255,255,' + ((1 - dropPh) * 0.7).toFixed(2) + ')');
    }

    /* F) P293: PERCIKAN & GELOMBANG BELAH HALUAN DEPAN REALISTIS (di depan & menyapu garis air haluan!) */
    if (sog > 1.2) {
      var pBow = Math.min(1, sog / 48);
      var bH = 8 + pBow * 24;
      var bLen = 28 + pBow * 52;
      /* 1. Garis buih putih menyapu sepanjang garis air lambung dari haluan ke buritan */
      cx.strokeStyle = 'rgba(240,249,255,' + (0.45 + pBow * 0.42).toFixed(2) + ')';
      cx.lineWidth = 2.2 + pBow * 2.2;
      cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(146, 11);
      cx.quadraticCurveTo(86, 14.5 + Math.sin((t || 0) / 170) * 1.2, -134, 14.5);
      cx.stroke();
      /* 2. Gelombang belah air (Curled Bow Wave Crest) naik melengkung di pipi haluan */
      var grCrest = cx.createLinearGradient(148, 12, 126 - bLen * 0.75, 10 - bH);
      grCrest.addColorStop(0, 'rgba(255,255,255,' + (0.85 + pBow * 0.14).toFixed(2) + ')');
      grCrest.addColorStop(0.5, 'rgba(224,242,254,' + (0.58 + pBow * 0.30).toFixed(2) + ')');
      grCrest.addColorStop(1, 'rgba(186,230,253,0)');
      cx.fillStyle = grCrest;
      cx.beginPath();
      cx.moveTo(149, 10);
      cx.quadraticCurveTo(144 - bLen * 0.18, 5 - bH * 1.12, 124 - bLen * 0.92, 11 - bH * 0.22);
      cx.quadraticCurveTo(118 - bLen * 0.4, 15.5, 102, 15);
      cx.lineTo(144, 14);
      cx.closePath(); cx.fill();
      /* 3. Tirai semburan kipas depan yang menerjang maju ke depan ujung haluan */
      var grSpray = cx.createLinearGradient(144, 10, 162 + pBow * 18, 4 - bH * 0.85);
      grSpray.addColorStop(0, 'rgba(255,255,255,' + (0.72 + pBow * 0.22).toFixed(2) + ')');
      grSpray.addColorStop(1, 'rgba(240,249,255,0)');
      cx.fillStyle = grSpray;
      cx.beginPath();
      cx.moveTo(143, 12);
      cx.quadraticCurveTo(156 + pBow * 14, 7 - bH * 0.6, 150 + pBow * 16, 4 - bH * 0.85);
      cx.quadraticCurveTo(142, 3 - bH * 0.35, 134, 12);
      cx.closePath(); cx.fill();
      /* 4. 20 butiran & percikan air balistik membelah ombak dengan lintasan gravitasi */
      var nDrop = Math.round(10 + pBow * 12);
      for (var dp = 0; dp < nDrop; dp++) {
        var phD = (((t || 0) / (190 + (dp % 4) * 35) + dp / nDrop) % 1);
        var forwardD = (dp % 3 === 0); /* sebagian percikan menyembur ke depan haluan, sisanya melengkung ke samping-belakang */
        var vxD = forwardD ? (10 + pBow * 24 + (dp % 5) * 2.5) : -(18 + pBow * 58 + (dp % 7) * 5);
        var vyD = (10 + pBow * 26) * (0.65 + (dp % 4) * 0.18);
        var dxP = 144 + vxD * phD;
        var dyP = 10 - vyD * phD + (14 + pBow * 24) * phD * phD;
        var radD = (1.3 + (1 - phD) * (1.6 + pBow * 1.9)) * (forwardD ? 0.9 : 1.05);
        var alpD = Math.max(0, (1 - phD) * (0.78 + pBow * 0.2));
        bulat(dxP, dyP, radD, dp % 2 === 0 ? ('rgba(255,255,255,' + alpD.toFixed(2) + ')') : ('rgba(224,242,254,' + alpD.toFixed(2) + ')'));
      }
      /* 5. Riak buih membuih tepat di garis potong air di bawah haluan */
      for (var fm = 0; fm < 6; fm++) {
        var fPh = (((t || 0) / 160 + fm / 6) % 1);
        cx.fillStyle = 'rgba(255,255,255,' + ((1 - fPh) * 0.65).toFixed(2) + ')';
        cx.beginPath();
        cx.ellipse(144 - fPh * (24 + pBow * 46), 14 + Math.sin(fPh * 6 + fm) * 1.5, 4 + fPh * 7, 1.5 + pBow * 1.4, 0, 0, Math.PI * 2);
        cx.fill();
      }
    }
    cx.restore();

    /* 5. Gelap malam lembut & Hujan */
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.34).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
    gambarHujanRealistis(s, t, yAir + 70, 0);

    if (isLepasTali) {
      kotakBulat(18, 178, W - 36, 36, 9, 'rgba(15,23,42,0.82)');
      cx.font = '800 11px system-ui, sans-serif'; cx.fillStyle = '#f8fafc'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText('⚓ MELEPAS TALI TAMBAT · ' + String(tr.asalNama || 'DERMAGA').toUpperCase(), W / 2, 190);
      cx.font = '700 9.5px system-ui, sans-serif'; cx.fillStyle = '#38bdf8';
      cx.fillText('Kapal bergerak perlahan meninggalkan dermaga (' + Math.ceil(tr.faseDetik || 0) + ' dtk)...', W / 2, 205);
      return;
    }

    /* 6. MINI-RADAR MARITIM LIVE (P322: ramping di pojok kanan atas langit, tidak pernah menabrak kapal) */
    var radR = 24, rxR = W - 34, ryR = Math.max(198, Math.min(yAir - 34, cyK - 82));
    cx.save();
    cx.fillStyle = 'rgba(6,28,22,0.84)';
    cx.strokeStyle = '#10b981'; cx.lineWidth = 1.4;
    cx.beginPath(); cx.arc(rxR, ryR, radR, 0, Math.PI * 2); cx.fill(); cx.stroke();
    cx.strokeStyle = 'rgba(16,185,129,0.28)'; cx.lineWidth = 0.8;
    cx.beginPath(); cx.arc(rxR, ryR, radR * 0.5, 0, Math.PI * 2); cx.stroke();
    cx.beginPath(); cx.moveTo(rxR - radR, ryR); cx.lineTo(rxR + radR, ryR); cx.moveTo(rxR, ryR - radR); cx.lineTo(rxR, ryR + radR); cx.stroke();
    /* Garis sapuan sweep berputar */
    var angSw = ((t || 0) / 700) % (Math.PI * 2);
    cx.strokeStyle = 'rgba(52,211,153,0.85)'; cx.lineWidth = 1.3;
    cx.beginPath(); cx.moveTo(rxR, ryR); cx.lineTo(rxR + Math.cos(angSw) * radR, ryR + Math.sin(angSw) * radR); cx.stroke();
    /* Garis pantai di sisi kanan radar */
    var xCoast = rxR + Math.min(radR - 4, Math.max(8, offPantai * 2.0));
    cx.strokeStyle = 'rgba(250,204,21,0.52)'; cx.lineWidth = 1.6;
    cx.beginPath(); cx.moveTo(xCoast, ryR - 14); cx.lineTo(xCoast, ryR + 14); cx.stroke();
    /* Titik kapal kita di tengah + arah haluan lurus jalur aman */
    bulat(rxR, ryR, 2.4, '#38bdf8');
    cx.strokeStyle = '#38bdf8'; cx.lineWidth = 1.6;
    cx.beginPath(); cx.moveTo(rxR, ryR); cx.lineTo(rxR, ryR - 10); cx.stroke();
    cx.font = '800 7px system-ui, sans-serif'; cx.fillStyle = '#6ee7b7'; cx.textAlign = 'center';
    cx.fillText(isSungai ? 'SUNGAI' : (offPantai.toFixed(1) + 'km'), rxR, ryR + radR + 8);
    cx.restore();
  }
  /* pool: mobil menunggu penumpang di depan warkop (ASEAN) atau Café & Lounge (Luar Negeri) */
  function gambarPoolTravel(s, t) {
    var f = s.travel, m = s.menit % 1440, gp = gelap(m), G = geomTravel(s), hor = G.hor;
    var suPool = infoSuasanaDunia(s);
    var isLuarNegeri = suPool && suPool.iklim !== 'asean';
    gambarLangit(m, t, s);
    gambarLatarWilayah(s.tierWilayah || 'kota', m, hor + 2, s, t);
    var jalanTop = G.jalanTop;
    var colVerge = (suPool && suPool.saljuLapis) ? '#cbd5e1' : (suPool && suPool.iklim === 'gurun') ? '#d4b483' : isLuarNegeri ? '#64748b' : '#4d7c41';
    kotak(0, hor, W, Math.max(10, jalanTop - hor - 8), colVerge); /* tepi trotoar/rumput adaptif kawasan */
    kotak(0, jalanTop - 8, W, 14, '#8d877a'); /* bahu jalan depan pool */
    var grPl = cx.createLinearGradient(0, jalanTop + 6, 0, H);
    grPl.addColorStop(0, '#444952'); grPl.addColorStop(1, '#262b32');
    cx.fillStyle = grPl; cx.fillRect(0, jalanTop + 6, W, H - jalanTop);
    if (texAspalHD) { for (var gxP = 0; gxP < W; gxP += 160) cx.drawImage(texAspalHD, gxP, jalanTop + 6, 160, Math.min(200, H - jalanTop)); }
    cx.fillStyle = '#e9e4d4'; for (var x1 = 8; x1 < W; x1 += 60) cx.fillRect(x1, jalanTop + 44, 30, 3);
    selimutMalam(gp, 0.34);

    /* Warkop pangkalan (ASEAN) atau Café & Lounge (Luar Negeri) di bahu jalan kanan-tengah */
    var nowWkT = Date.now(), kWkT = Math.min(1.22, Math.max(0.88, W / 640));
    var xWkT = Math.min(W - 12, Math.max(255, W * 0.80)), yWkT = jalanTop + 14;
    cx.save(); cx.translate(xWkT, yWkT); cx.scale(kWkT, kWkT);
    var tpPool = (s.tempatMakan && s.tempatMakan.jenis)
      ? { jenis: s.tempatMakan.jenis, nama: s.tempatMakan.nama || 'Tempat Makan' }
      : isLuarNegeri
        ? { jenis: 'coffeeshop', nama: 'Café & Travel Lounge' }
        : { jenis: 'warkop', nama: 'Warkop Pangkalan' };
    if (!GAYA_TEMPAT[tpPool.jenis]) tpPool.jenis = isLuarNegeri ? 'coffeeshop' : 'warkop';
    gambarStrukturTempat(tpPool, nowWkT, gp);
    gambarWarkopSopir(-100, 0, nowWkT, s);
    if (s.casHp) {
      kotak(-64, -34, 4, 5, '#f8fafc');
      cx.strokeStyle = '#38bdf8'; cx.lineWidth = 0.9;
      cx.beginPath(); cx.moveTo(-90, -28); cx.quadraticCurveTo(-78, -8, -62, -31); cx.stroke();
    }
    cx.restore();

    var labelPool = tpPool.jenis === 'warkop' ? '☕ WARKOP · TRAVEL'
      : tpPool.jenis === 'coffeeshop' ? '☕ CAFÉ · TRAVEL'
      : ((GAYA_TEMPAT[tpPool.jenis].label || 'REST AREA') + ' · TRAVEL');
    kotak(14, jalanTop - 28, 3, 30, '#59656d'); kotakBulat(6, jalanTop - 48, 132, 22, 6, isLuarNegeri ? '#134e4a' : '#1e3a8a');
    cx.font = '800 10.5px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#fef3c7';
    cx.fillText(labelPool, 72, jalanTop - 37);

    var mob = s.mobil || { bentuk: 'mpv', id: 'avanza' };
    var carX = Math.max(108, Math.min(W * 0.30, xWkT - 235));
    var skPool = skalaMobilPemain(mob) * 0.78;
    /* Bayangan kontak aspal di bawah mobil parkir */
    cx.save();
    var gShP = cx.createRadialGradient(carX, G.carY + 12, 4, carX, G.carY + 12, 62 * skPool);
    gShP.addColorStop(0, 'rgba(10,15,26,0.42)'); gShP.addColorStop(1, 'rgba(10,15,26,0)');
    cx.translate(carX, G.carY + 12); cx.scale(1, 0.22); cx.translate(-carX, -(G.carY + 12));
    cx.fillStyle = gShP; cx.beginPath(); cx.arc(carX, G.carY + 12, 62 * skPool, 0, Math.PI * 2); cx.fill();
    cx.restore();
    cx.save(); cx.translate(carX, G.carY + 6); cx.scale(skPool, skPool);
    gambarMobil(0, 0, mob.bentuk, mob.id, false, 0, gp, false, { warnaCat: mob.warnaCat, kotor: mob.kotor || 0, jenisKotor: mob.jenisKotor || '', adaSupir: false, mangkal: true, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain, kabin: s.kabin, hujanKabin: !!s.hujan, waktuKabin: t });
    cx.restore();
    var warna = ['#d9553a', '#3b6fa0', '#4a9a5a', '#8a5aa0', '#e0b23a', '#2b8a8a'];
    for (var i = 0; i < f.penumpang; i++) orangAntre(carX + 68 + i * 14, G.carY - 4 + (i % 2) * 3, 1.05, warna[i % warna.length], i % 2 ? '#7a4a2e' : null);
    teksTengah(RUTE_NAMA(f.kota) + (f.tujuan ? ' → ' + RUTE_NAMA(f.tujuan) : ''), yJudulLayar(G.carY - 82), 17);
    hujanTravel(s, t);
  }
  function RUTE_NAMA(id) { return String((g.KK_RUTE && g.KK_RUTE.nama ? g.KK_RUTE.nama(id) : id) || ''); }
  /* jalan raya antarkota (Continuous Biome Morphing + GTA V HD + Puddles & Splash) */
  function gambarJalanTravel(s, t, dt) {
    var f = s.travel, m = s.menit % 1440, G = geomTravel(s), hor = G.hor, jt = G.jalanTop, u = f.u;
    var knd = f.kondisi || (f.tol ? 'tol' : 'mulus');
    var temaAkt = u < 0.48 ? f.temaA : f.temaB;
    var txR = null, tekR = '';
    if (u < 0.2) { txR = 230 - u / 0.2 * 300; tekR = 'Keluar ' + (f.namaAwal || RUTE_NAMA(f.dari)).slice(0, 18); }
    else if (u > 0.82) { txR = 240 - (u - 0.82) / 0.18 * 280; tekR = 'Menuju ' + (f.namaAkhir || RUTE_NAMA(f.ke)).slice(0, 18); }
    /* P546: mobil kita di lajur kiri (lajur atas, arah kanan); lawan arah di lajur kanan (lajur bawah) */
    var carX = W * 0.46, carY = jt + 30;
    var st = gambarJalanHD(s, t, dt || 16, {
      kdSusp: s.mobil,
      hor: hor, jalanTop: jt, kmh: f.kmh || 40, u: u, sk: G.sk,
      kondisi: knd, medan: (f.lokSekarang && f.lokSekarang.medan) || '', tema: temaAkt,
      ikonAsal: f.dari, ikonTujuan: f.ke, rambuX: txR, rambuTeks: tekR,
      isCar: true, vehX: carX, vehY: carY, frontTireX: carX + 26, rearTireX: carX - 26, tireY: carY + 2
    });
    var gp = st.gp, goyang = st.goyang + (st.swerveY || 0), mob = s.mobil || { bentuk: 'mpv', id: 'avanza' };
    var skTrv = skalaMobilPemain(mob);
    var lajuLawanTrv = hdScroll * 2.2 + t * 0.30;
    var siklusTrv = Math.floor(lajuLawanTrv / (W + 280));
    var mvTrv = mobilLaluLintasRegional(s, siklusTrv);
    var sx = W + 110 - (lajuLawanTrv % (W + 280));
    var lrTrv = lampuMobilLayar(mob, carX, carY + 8 + goyang, skTrv, true);
    /* P671: Kerucut proyek macet & strobo razia digambar di belakang mobil (tepi atas jalan) agar tidak menutupi bodi mobil */
    var evVis = f && f.eventAktif;
    if ((f && f.macetAktif) || (evVis && evVis.jenis === 'macet')) {
      var cOff = pmod(hdScroll * 1.75, 72);
      for (var cxC = -72; cxC < W + 72; cxC += 72) {
        var xcn = cxC - cOff, ycn = jt + 3;
        poli([xcn, ycn, xcn + 8, ycn, xcn + 5.5, ycn - 11, xcn + 2.5, ycn - 11], '#f97316');
        kotak(xcn + 2, ycn - 6.5, 4, 2, '#f8fafc');
      }
    }
    if (evVis && evVis.jenis === 'razia') {
      var kedip = Math.floor(t / 180) % 2 === 0;
      var bxP = carX + 150, byP = jt + 6;
      kotak(bxP - 2, byP - 18, 4, 18, '#334155');
      var grPol = cx.createRadialGradient(bxP, byP - 18, 2, bxP, byP - 18, 34);
      grPol.addColorStop(0, kedip ? 'rgba(59,130,246,0.85)' : 'rgba(239,68,68,0.85)');
      grPol.addColorStop(1, 'rgba(59,130,246,0)');
      cx.fillStyle = grPol; cx.beginPath(); cx.arc(bxP, byP - 18, 34, 0, Math.PI * 2); cx.fill();
    }
    if (gp > 0.22 || (s.cuacaInfo && s.cuacaInfo.hujan > 0)) gambarBloomLampuRem(lrTrv.x, lrTrv.y, gp);
    cx.save(); cx.translate(carX, carY + 8 + goyang); cx.scale(skTrv, skTrv);
    gambarMobil(0, 0, mob.bentuk, mob.id, false, st.wheel, gp, false, { warnaCat: mob.warnaCat, kotor: mob.kotor || 0, jenisKotor: mob.jenisKotor || '', adaSupir: true, adaPenumpang: (f.penumpang || 0) > 0, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain, kabin: s.kabin, hujanKabin: !!s.hujan, waktuKabin: t });
    cx.restore();
    var lpC = lampuMobilLayar(mob, carX, carY + 8 + goyang, skTrv, false); pencahayaanLuar(m, t, jt, lpC.x, lpC.y, !!s.biled);
    /* P546 + P664 + P680: lawan arah sesuai negara di lajur bawah + ikut kotor/berlumpur & cipratan sesuai kondisi jalan */
    var skLawanTrv = skTrv * (mvTrv.sk || 1);
    var ktTrvL = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, siklusTrv + 53, infoSuasanaDunia(s).iklim);
    gambarEfekLalinNpc(sx, jt + 80, -1, skLawanTrv, gp, bioCur.wet, bioCur.mud, _cahayaAdegan.hujan || 0, t);
    cx.save(); cx.translate(sx, jt + 80); cx.scale(skLawanTrv, skLawanTrv);
    gambarMobil(0, 0, mvTrv.bentuk, mvTrv.id, true, t * 0.024, gp, false, { warnaCat: mvTrv.cat, kotor: ktTrvL.kotor, jenisKotor: ktTrvL.jenisKotor, lunturHujan: ktTrvL.lunturHujan, adaSupir: true, baju: '#334155' });
    cx.restore();
    gambarCipratanHD(dt || 16);
    if ((f.kmh || 0) > 58) {
      cx.strokeStyle = 'rgba(255,255,255,' + Math.min(0.45, ((f.kmh || 0) - 58) / 145).toFixed(2) + ')'; cx.lineWidth = 1.5;
      for (var sl = 0; sl < 7; sl++) {
        var ly = jt + 12 + acak(sl + 31) * 50, lx = ((t * (0.5 + (f.kmh || 40) / 100) + sl * 97) % (W + 100));
        cx.beginPath(); cx.moveTo(W - lx, ly); cx.lineTo(W - lx + 28 + (f.kmh || 40) / 4, ly); cx.stroke();
      }
    }
    gambarHujanRealistis(s, t, jt, 0);
    if ((f && f.hatiHatiAktif) || (evVis && evVis.jenis === 'cuaca')) {
      var fgEv = cx.createLinearGradient(0, jt - 65, 0, jt + 85);
      fgEv.addColorStop(0, 'rgba(226,238,248,0)');
      fgEv.addColorStop(0.5, 'rgba(226,238,248,0.34)');
      fgEv.addColorStop(1, 'rgba(226,238,248,0)');
      cx.fillStyle = fgEv; cx.fillRect(0, jt - 65, W, 150);
    }
    teksTengah(String(f.judulA || RUTE_NAMA(f.dari) || '').slice(0, 22) + ' → ' + String(f.judulB || RUTE_NAMA(f.ke) || '').slice(0, 22), yJudulLayar(jt - 24), 15.5);
  }
  function gambarKapalTravel(s, t) {
    var f = s.travel, m = s.menit % 1440, gp = gelap(m), G = geomTravel(s), hor = Math.min(G.hor - 40, H * 0.5);
    gambarLangit(m, t, s);
    var gr = cx.createLinearGradient(0, hor, 0, H); gr.addColorStop(0, 'rgba(120,190,225,1)'); gr.addColorStop(1, 'rgba(30,90,140,1)'); cx.fillStyle = gr; cx.fillRect(0, hor, W, H - hor);
    ikonKota(f.dari === 'bakauheni' ? 'bakauheni' : 'merak', 60 - f.u * 200, hor + 2, G.sk, gp); ikonKota(f.ke === 'merak' ? 'merak' : 'bakauheni', 330 + (1 - f.u) * 260, hor + 2, G.sk, gp);
    var gl = Math.sin(t / 700) * 3, y0 = G.bawah - 40 + gl;
    poli([40, y0, 320, y0, 296, y0 + 30, 64, y0 + 30], '#e8e4da'); poli([40, y0, 320, y0, 316, y0 - 8, 44, y0 - 8], '#d9553a'); kotak(226, y0 - 46, 64, 38, '#f6f3ea'); kotak(232, y0 - 38, 50, 9, '#5b7a8a'); kotak(250, y0 - 62, 14, 18, '#d9553a');
    var mob = s.mobil || { bentuk: 'mpv', id: 'avanza' }; gambarMobil(130, y0 - 6, mob.bentuk, mob.id, false, 0, gp, false, { warnaCat: mob.warnaCat, kotor: mob.kotor || 0, jenisKotor: mob.jenisKotor || '', adaSupir: true, adaPenumpang: (f.penumpang || 0) > 0, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
    cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 2; for (var w4 = 0; w4 < 9; w4++) { var wx = ((w4 * 52 - t * 0.05) % (W + 60) + W + 60) % (W + 60) - 30, wy = y0 + 36 + (w4 % 4) * 12; cx.beginPath(); cx.moveTo(wx, wy); cx.quadraticCurveTo(wx + 8, wy - 4, wx + 16, wy); cx.stroke(); }
    selimutMalam(gp, 0.36); hujanTravel(s, t);
    teksTengah('Kapal ' + RUTE_NAMA(f.dari) + ' → ' + RUTE_NAMA(f.ke), yJudulLayar(y0 - 70), 16);
  }

  /* perjalanan pulang atau berangkat antar tempat (Peta, Pulang, Kantor, Pindah Domisili): GTA V HD + genangan & cipratan + kecepatan dinamis */
  function gambarPerjalanan(s, t, dt) {
    var f = s.transit, m = s.menit % 1440, jalan = W > H ? Math.round(H * 0.45) : (H - 345), hor = jalan - 32;
    if (f && f.kend === 'kapal') {
      var gpK = gelap(m), horK = Math.min(hor - 20, H * 0.44);
      gambarLangit(m, t, s);
      var grK = cx.createLinearGradient(0, horK, 0, H); grK.addColorStop(0, '#38bdf8'); grK.addColorStop(0.35, '#0284c7'); grK.addColorStop(1, '#0c4a6e');
      cx.fillStyle = grK; cx.fillRect(0, horK, W, H - horK);
      var glK = Math.sin(t / 700) * 3.5, y0K = horK + 110 + glK;
      /* Lambung kapal feri Ro-Ro & anjungan */
      poli([26, y0K, W - 26, y0K, W - 52, y0K + 38, 52, y0K + 38], '#e8e4da');
      poli([26, y0K, W - 26, y0K, W - 30, y0K - 10, 30, y0K - 10], '#d9553a');
      kotak(W - 128, y0K - 56, 76, 46, '#f6f3ea');
      kotak(W - 120, y0K - 46, 58, 11, '#5b7a8a');
      kotak(W - 96, y0K - 74, 16, 20, '#d9553a');
      /* Kendaraan yang dibawa naik ke dek kapal feri */
      var adaMobK = (f.bawaMobil !== false) && !!s.mobil;
      var adaMotK = (f.bawaMotor !== false) && !!s.motorId;
      if (adaMobK) {
        var mobK = s.mobil || { bentuk: 'mpv', id: 'avanza' };
        gambarMobil(adaMotK ? W * 0.34 : W * 0.43, y0K - 8, mobK.bentuk, mobK.id, false, 0, gpK, false, { warnaCat: mobK.warnaCat, kotor: mobK.kotor || 0, jenisKotor: mobK.jenisKotor || '', adaSupir: true, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
      }
      if (adaMotK) {
        cx.save(); cx.translate(adaMobK ? W * 0.56 : W * 0.43, y0K - 10); cx.scale(0.68, 0.68);
        gambarMotorKu(0, 0, s.motorId || 'beat', { naik: !adaMobK, jalan: false, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender }, t);
        cx.restore();
      }
      cx.strokeStyle = 'rgba(255,255,255,0.55)'; cx.lineWidth = 2;
      for (var wK = 0; wK < 10; wK++) {
        var wxK = ((wK * 52 - t * 0.055) % (W + 60) + W + 60) % (W + 60) - 30;
        var wyK = y0K + 44 + (wK % 4) * 14;
        cx.beginPath(); cx.moveTo(wxK, wyK); cx.quadraticCurveTo(wxK + 9, wyK - 4, wxK + 18, wyK); cx.stroke();
      }
      selimutMalam(gpK, 0.36);
      gambarHujanRealistis(s, t, 0.4, 0);
      teksTengah('⛴️ Kapal Feri · ' + (f.judulA || 'Asal') + ' → ' + (f.judulB || 'Tujuan'), yJudulLayar(y0K - 80), 15.5);
      return;
    }
    if (f && f.kend === 'pesawat') {
      var gpP = gelap(m), pyP = H * 0.40 + Math.sin(t / 900) * 6, pxP = W * 0.50;
      gambarLangit(m, t, s);
      /* Awan bergerak di bawah pesawat */
      for (var aP = 0; aP < 7; aP++) {
        var axP = ((W + 120) - ((t * (0.045 + (aP % 3) * 0.015) + aP * 95) % (W + 180)));
        var ayP = H * 0.52 + (aP % 3) * 42;
        cx.fillStyle = gpP > 0.5 ? 'rgba(148,163,184,0.35)' : 'rgba(255,255,255,0.82)';
        cx.beginPath(); cx.ellipse(axP, ayP, 48 + (aP % 2) * 18, 16, 0, 0, Math.PI * 2); cx.fill();
      }
      /* Jejak asap & siluet pesawat komersial */
      cx.strokeStyle = 'rgba(255,255,255,0.45)'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(pxP - 170, pyP + 3); cx.lineTo(pxP - 45, pyP + 3); cx.stroke();
      cx.save(); cx.translate(pxP, pyP); cx.rotate(-0.04);
      poli([-48, -4, 34, -4, 54, 4, 38, 10, -42, 10], '#f8fafc');
      poli([-48, -4, -56, -24, -40, -24, -30, -4], '#ef4444');
      poli([-12, 4, 14, 4, -4, 24, -20, 24], '#cbd5e1');
      poli([-8, -4, 10, -4, -6, -18, -18, -18], '#e2e8f0');
      cx.fillStyle = '#0284c7'; cx.fillRect(26, -1, 14, 5);
      cx.fillStyle = '#38bdf8';
      for (var jP = -24; jP <= 16; jP += 8) cx.fillRect(jP, 0, 4, 3);
      cx.restore();
      selimutMalam(gpP, 0.3);
      teksTengah('✈️ Pesawat · ' + (f.judulA || 'Asal') + ' → ' + (f.judulB || 'Tujuan'), yJudulLayar(pyP - 42), 15.5);
      return;
    }
    var kaki = f.kend === 'kaki', isCar = f.kend === 'mobil';
    var kmh = f.kmh != null ? f.kmh : (kaki ? 4.5 : (isCar ? 48 : 38));
    anim.kmhTr = anim.kmhTr == null ? kmh : anim.kmhTr + (kmh - anim.kmhTr) * Math.min(1, (dt || 16) / 900); kmh = anim.kmhTr; /* P430: gerak halus */
    var vehX = isCar ? W * 0.46 : (kaki ? W * 0.45 : W * 0.42);
    var vehY = isCar ? jalan + 42 : (kaki ? jalan + 4 : jalan + 32);
    var st = gambarJalanHD(s, t, dt || 16, {
      kdSusp: (s.ojek && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap')) ? s.mobil : (s.motor || s.mobil),
      hor: hor, jalanTop: jalan, kmh: kmh,
      kondisi: f.kondisi || 'mulus', medan: f.medan || (f.lokSekarang && f.lokSekarang.medan) || '', tema: f.tema || '',
      tier: f.tier || s.tierWilayah || 'kota', isCar: isCar, vehX: kaki ? null : vehX, vehY: kaki ? null : vehY,
      frontTireX: kaki ? null : (isCar ? vehX + 26 : vehX + 16),
      rearTireX: kaki ? null : (isCar ? vehX - 26 : vehX - 16),
      tireY: vehY + 4
    });
    var gp = st.gp, goyang = st.goyang + (st.swerveY || 0);
    if (kaki) anim.pejalan.forEach(function (pj) { gambarPejalanKaki(pj, jalan - 14, t, s.hujan); });
    if (isCar) {
      var mob = s.mobil || { bentuk: 'mpv', id: 'avanza' };
      var skP3 = skalaMobilPemain(mob);
      var lrT = lampuMobilLayar(mob, vehX, vehY + 8 + goyang, skP3, true); gambarBloomLampuRem(lrT.x, lrT.y, gp);
      cx.save(); cx.translate(vehX, vehY + 8 + goyang); cx.scale(skP3, skP3);
      gambarMobil(0, 0, mob.bentuk, mob.id, false, st.wheel, gp, !!f.bawaDus, { warnaCat: mob.warnaCat, kotor: mob.kotor || 0, jenisKotor: mob.jenisKotor || '', adaSupir: true, adaPenumpang: (f.kernetN || 0) > 0 || !!f.penumpangPasangan, kernet: f.kernetN || 0, muatJenis: f.muatJenis || '', terpal: f.terpal != null ? !!f.terpal : undefined, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
      cx.restore();
      if (f.penumpangPasangan && f.penumpangPasangan.nama) {
        kotakBulat(vehX - 60, vehY - 82 + goyang, 120, 17, 6, 'rgba(190,24,93,0.88)');
        cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillText('❤️ Bersama ' + String(f.penumpangPasangan.nama).slice(0, 14), vehX, vehY - 73.5 + goyang);
      }
    } else if (kaki) {
      gambarKarakterRumah(vehX, vehY, s.gender === 'cowok' ? 'cowok' : 'cewek', t, { skala: 0.62, jalan: true, baju: s.warnaBaju || '#2b6cb0', tampilan: s.tampilan, label: s.namaPemain || 'Kamu' });
    } else {
      gambarBloomLampuRem(vehX - 44, vehY - 24 + goyang, gp);
      var idMTr = f.kend === 'motor' ? s.motorId : 'beat', skMTr = skalaMotor(idMTr);
      cx.save(); cx.translate(vehX, vehY + 2 + goyang); cx.scale(skMTr, skMTr);
      gambarMotorKu(0, 0, idMTr, {
        naik: true, jalan: true,
        warnaCat: f.kend === 'motor' ? s.motorWarna : null,
        kotor: f.kend === 'motor' ? (s.motorKotor || 0) : 0,
        jenisKotor: f.kend === 'motor' ? (s.motorJenisKotor || '') : '',
        /* P497: naik ojek (bensin habis) = tukang ojek di depan, pemain duduk membonceng; bukan pemain menyetir motor kampung dengan penumpang acak */
        baju: f.kend === 'ojek' ? '#15803d' : s.warnaBaju, helm: f.kend === 'ojek' ? '#15803d' : undefined, tampilan: f.kend === 'ojek' ? null : s.tampilan, gender: f.kend === 'ojek' ? 'cowok' : s.gender, bawaDus: !!f.bawaDus,
        bonceng: ((f.kend === 'ojek' || f.kend === 'teman') || !!f.penumpangPasangan) && !f.bawaDus,
        bajuBonceng: f.penumpangPasangan ? '#ec4899' : (f.kend === 'ojek' ? (s.warnaBaju || '#2b6cb0') : '#5f7f9a'),
        tampilanBonceng: f.penumpangPasangan ? (f.penumpangPasangan.tampilan || null) : (f.kend === 'ojek' ? (s.tampilan || null) : null),
        genderBonceng: f.penumpangPasangan ? (f.penumpangPasangan.gender || 'cewek') : (f.kend === 'ojek' ? (s.gender || null) : null)
      }, t);
      cx.restore();
      if (f.kend === 'ojek' && !f.penumpangPasangan) {
        kotakBulat(vehX - 44, vehY - 88 + goyang, 88, 17, 6, 'rgba(21,128,61,0.88)');
        cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillText('🛵 Naik ojek', vehX, vehY - 79.5 + goyang);
      }
      if (f.penumpangPasangan && f.penumpangPasangan.nama) {
        kotakBulat(vehX - 62, vehY - 88 + goyang, 124, 17, 6, 'rgba(190,24,93,0.88)');
        cx.font = '800 8.5px system-ui, sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillText('❤️ Bonceng ' + String(f.penumpangPasangan.nama).slice(0, 14), vehX, vehY - 79.5 + goyang);
      }
    }
    var lpT = isCar ? lampuMobilLayar(mob, vehX, vehY + 8 + goyang, skalaMobilPemain(mob), false) : null; pencahayaanLuar(m, t, jalan, kaki ? null : (isCar ? lpT.x : vehX + 28), kaki ? null : (isCar ? lpT.y : vehY - 26 + goyang), !!s.biled);
    /* Lajur depan (lawan arah ke kiri di jalan+96): digambar SETELAH lajur jauh & solid */
    if (!kaki) {
      var lajuLawan2 = hdScroll * 2.2 + t * 0.30;
      var siklus2 = Math.floor(lajuLawan2 / (W + 260));
      var mvL2 = mobilLaluLintasRegional(s, siklus2);
      var sx = W + 110 - (lajuLawan2 % (W + 260));
      var skL2 = skalaMobilPemain() * (mvL2.sk || 1);
      var ktL2 = kotorNpcUntukJalan(bioCur, _cahayaAdegan.hujan || 0, siklus2 + 89, infoSuasanaDunia(s).iklim);
      gambarEfekLalinNpc(sx, jalan + 96, -1, skL2, gp, bioCur.wet, bioCur.mud, _cahayaAdegan.hujan || 0, t);
      cx.save(); cx.translate(sx, jalan + 96); cx.scale(skL2, skL2);
      gambarMobil(0, 0, mvL2.bentuk, mvL2.id, true, t * 0.024, gp, false, { warnaCat: mvL2.cat, kotor: ktL2.kotor, jenisKotor: ktL2.jenisKotor, lunturHujan: ktL2.lunturHujan, adaSupir: true, baju: '#334155' });
      cx.restore();
    }
    gambarCipratanHD(dt || 16);
    gambarHujanRealistis(s, t, jalan, 0);
    var kePulang = f.ke === 'kos';
    var judulTr = f.pindahWilayah ? ('🚚 Pindah ke ' + (f.tujuanNama || 'Wilayah Baru'))
      : f.ke === 'kantor' ? ('🏢 Berangkat ke ' + (f.kantorNama || 'Kantor'))
      : f.ke === 'ekspedisi' ? ('🚚 Ekspedisi ke ' + (f.tujuanNama || 'kota tujuan'))
      : f.ke === 'antarmotor' ? ('🏍️ Antarkota ke ' + (f.tujuanNama || 'kota tujuan'))
      : f.ke === 'gudang' ? ('🚚 ' + (f.tujuanNama || 'Berangkat ke gudang'))
      : f.ke === 'distrib' ? ('🚛 ' + (f.tujuanNama || 'Dinas distrik'))
      : f.ke === 'bus' ? ('🚌 ' + (f.tujuanNama || 'Trayek Bus'))
      : f.ke === 'distribPos' ? ('🏢 Berangkat ke ' + (f.tujuanNama || 'POS'))
      : f.ke === 'angkutan_jemput' ? ('🚚 Menjemput Muatan ke ' + (f.tujuanNama || 'Gudang'))
      : f.ke === 'angkutan_balik' ? ('↩️ Pulang ke Pangkalan · ' + (f.tujuanNama || 'Warkop'))
      : f.ke === 'angkutan' || f.ke === 'angkutan_mitra' ? ('🚚 ' + (f.tujuanNama || 'Jasa angkutan'))
      : f.ke === 'warkop' ? ((isCar ? '🚗 ' : '🏍️ ') + 'Menuju ' + (f.tujuanNama || 'Warkop')) /* P415 */
      : f.ke === 'kunjungTeman' ? ('🏡 Menuju ' + (f.tujuanNama || 'Rumah Teman'))
      : f.ke === 'jalanIstri' ? ((isCar ? '🚗 ' : '🏍️ ') + (f.tujuanNama || 'Jalan-Jalan Berdua'))
      : f.ke === 'peta' ? ((kaki ? '🚶 ' : f.kend === 'teman' ? '🤝 ' : isCar ? '🚗 ' : '🏍️ ') + (f.tujuanNama || 'Menuju Lokasi'))
      : kePulang ? '🏠 Pulang ke Rumah' : '🏍️ Berangkat Narik';
    teksTengah(judulTr, yJudulLayar(vehY - 84), 15.5);
  }

  /* ---------- P62: Adegan Aktivitas Hidup (SPBU, Warung Makan Ramai, Masjid Sholat, Bengkel, Mall, RS, Taman, & Pesawat Wisata LN) ---------- */
  /* P224: karakter di semua adegan aktivitas lebih besar (wajah terbaca) + inset wajah close-up yang sama persis dengan avatar pemain */
  var _modeAkt = false;
  function gambarInsetWajah(s, t) {
    var tp = s.tampilan || tampilanDariNama(s.namaPemain || 'Kamu', s.gender || 'cewek', false);
    var gd = s.gender || 'cewek', R = 27, X = W - 36, Y = Math.round(H * 0.66) + 58;
    cx.save();
    /* tanpa shadowBlur CPU-berat */
    cx.beginPath(); cx.arc(X, Y, R + 2.5, 0, Math.PI * 2); cx.fillStyle = '#fff'; cx.fill();
    cx.shadowColor = 'transparent';
    cx.beginPath(); cx.arc(X, Y, R, 0, Math.PI * 2); cx.clip();
    var bg = cx.createLinearGradient(0, Y - R, 0, Y + R); bg.addColorStop(0, '#f7e9d4'); bg.addColorStop(1, '#e8cfa9');
    cx.fillStyle = bg; cx.fillRect(X - R, Y - R, R * 2, R * 2);
    gambarKarakterAnime(cx, X, Y + 146, gd, t, { skala: 2.1, tampilan: tp, usia: s.usiaPemain, baju: s.warnaBaju });
    cx.restore();
  }
  /* P431: adegan aktivitas dirancang selebar 360 (tegak). Di layar horizontal adegan diperbesar (kamera zoom) supaya
     karakter tampil sebesar di rumah, latar penuh layar, judul & progres tetap di atas. */
  var ZOOM_AKT_JENIS = { bengkel: 1.9, kondangan_pergi: 1.9, kunjung_teman: 2.0, karier: 2.0, rs: 2.0 }; /* P454: adegan dengan papan/hiasan tinggi tidak terpotong HUD */
  var _aktZoom = null, ZOOM_AKT = 2.6, AKT_TANPA_ZOOM = { onlyfans: 1, mandi: 1, wc: 1 }; /* P446: mandi & WC sudah adegan dekat — tidak diperbesar lagi */
  function lepasZoomAkt() { if (_aktZoom) { var z = _aktZoom; _aktZoom = null; cx.fillRect = z.fr; W = z.W; H = z.H; cx.restore(); } }
  function gambarAktivitas(s, t) {
    _modeAkt = true;
    var jnsZ = s.aktAnim && s.aktAnim.jenis;
    if (W > H && W > 560 && !AKT_TANPA_ZOOM[jnsZ]) {
      var Wr = W, Hr = H, fr = cx.fillRect, zm = ZOOM_AKT_JENIS[jnsZ] || ZOOM_AKT, Wd = 360, dxA = (Wr - Wd * zm) / 2;
      var minX = -dxA / zm, lebar = Wr / zm;
      var dyA = Hr * ({ ibadah: 0.6, motor: 0.6, antar_pelabuhan: 0.6, ojek: 0.64, gojek_pelabuhan: 0.64, taman: 0.62 }[jnsZ] || 0.74) - zm * (Hr / zm) * 0.66; /* tanah adegan diletakkan di ±74% tinggi layar */
      cx.fillStyle = '#dfe6ee'; fr.call(cx, 0, 0, Wr, Hr); /* bersihkan sisa frame sebelumnya */
      var minY = -dyA / zm, tinggi = Hr / zm + 4;
      cx.save(); cx.translate(dxA, dyA); cx.scale(zm, zm);
      W = Wd; H = Hr / zm;
      cx.fillRect = function (x, y, w, h) { /* isian selebar/setinggi adegan → penuhi seluruh layar */
        var penuhX = x <= 0 && x + w >= W - 1, atas = y <= 0, penuhY = atas && y + h >= H - 1;
        if (penuhX || atas) return fr.call(cx, penuhX ? minX : x, atas ? minY : y, penuhX ? lebar : w, penuhY ? tinggi - minY : (atas ? h + (y - minY) : h));
        return fr.call(cx, x, y, w, h);
      };
      _aktZoom = { fr: fr, W: Wr, H: Hr };
    }
    try { _gambarAktivitasInti(s, t); } finally { lepasZoomAkt(); _modeAkt = false; }
    gambarInsetWajah(s, t);
  }
  function _gambarAktivitasInti(s, t) {
    var A = s.aktAnim || { jenis: 'makan', u: 0, judul: 'Aktivitas', sub: '' };
    var u = Math.max(0, Math.min(1, A.u || 0)), m = (s.menit || 600) % 1440, gp = gelap(m);
    var tpP = s.tampilan || tampilanDariNama(s.namaPemain || 'Kamu', s.gender || 'cewek', false);
    var diRumahA = s.posisi === 'kos';
    if (!({ mandi: 1, wc: 1, onlyfans: 1, masak: 1, cuci: 1 }[A.jenis] || ((A.jenis === 'makan' || A.jenis === 'minum') && diRumahA))) tpP = pakaianLuar(tpP); /* P431/P446: di luar rumah (termasuk makan di warung) selalu berpakaian */
    var bajuP = s.warnaBaju || '#00aa13';
    var judul = A.judul || 'Aktivitas', sub = A.sub || '';
    var yTanah = Math.round(H * 0.66);

    if (A.jenis === 'spbu') {
      /* SPBU Pertamina + Petugas berseragam merah mengisi BBM ke motor/mobil */
      gambarLangit(m, t, s);
      var grSpW = cx.createLinearGradient(0, yTanah - 140, 0, yTanah);
      grSpW.addColorStop(0, '#f1f5f9'); grSpW.addColorStop(1, '#cbd5e1');
      cx.fillStyle = grSpW; cx.fillRect(0, yTanah - 140, W, 140);
      var grSpF = cx.createLinearGradient(0, yTanah, 0, H);
      grSpF.addColorStop(0, '#475569'); grSpF.addColorStop(1, '#1e293b');
      cx.fillStyle = grSpF; cx.fillRect(0, yTanah, W, H - yTanah);
      if (texAspalHD) { for (var gxSp = 0; gxSp < W; gxSp += 160) cx.drawImage(texAspalHD, gxSp, yTanah, 160, Math.min(200, H - yTanah)); }
      /* Kanopi ikonik SPBU merah-putih-biru */
      kotak(18, yTanah - 210, W - 36, 42, '#dc2626');
      kotak(18, yTanah - 172, W - 36, 9, '#ffffff');
      kotak(18, yTanah - 163, W - 36, 6, '#1d4ed8');
      cx.font = '800 13px "Baloo 2", sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center';
      cx.fillText('PERTAMINA · PASTI PAS!', W / 2, yTanah - 186);
      /* Tiang kanopi & pulau dispenser */
      kotak(56, yTanah - 160, 14, 160, '#cbd5e1'); kotak(W - 70, yTanah - 160, 14, 160, '#cbd5e1');
      kotakBulat(88, yTanah - 102, 54, 102, 6, '#dc2626');
      kotakBulat(94, yTanah - 94, 42, 34, 4, '#0f172a');
      var literNow = ((A.liter || 3) * u).toFixed(1).replace('.', ',');
      cx.font = '800 10px monospace'; cx.fillStyle = '#4ade80'; cx.textAlign = 'center';
      cx.fillText(literNow + (A.ev ? ' kWh' : ' L'), 115, yTanah - 74);
      cx.fillStyle = '#facc15'; cx.fillText(A.bbmNama || 'BBM', 115, yTanah - 63);
      kotak(82, yTanah - 6, 68, 12, '#94a3b8');
      /* Kendaraan pemain sedang diisi BBM */
      var isMbl = !!A.mobil && s.mobil;
      if (isMbl) gambarMobil(242, yTanah + 22, s.mobil.bentuk, s.mobil.id, false, 0, gp, false, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '' });
      else gambarMotorKu(238, yTanah + 4, s.motorId || 'beat', { kiri: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: bajuP }, t);
      /* Petugas SPBU berseragam merah-hitam memegang nozzle */
      var gerakTangan = Math.sin(t / 220) * 2.5;
      gambarKarakterRumah(166, yTanah + 6, 'cowok', t, { skala: 0.56, baju: '#dc2626', celana: '#1e293b', label: 'Petugas' });
      /* Selang hitam melengkung dari dispenser ke tangki */
      cx.strokeStyle = '#111827'; cx.lineWidth = 3.2; cx.beginPath();
      cx.moveTo(142, yTanah - 58); cx.quadraticCurveTo(168, yTanah - 12, isMbl ? 204 : 220, yTanah - 16 + gerakTangan); cx.stroke();
      /* Karakter pemain menunggu di samping */
      gambarKarakterRumah(292, yTanah + 8, s.gender || 'cewek', t, { skala: 0.54, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.22).toFixed(2) + ')'; cx.fillRect(0, 0, W, H); }
      judul = A.judul || '⛽ Mengisi BBM di SPBU';
      sub = (A.bbmNama || 'Pertalite') + ' · ' + literNow + (A.ev ? ' kWh' : ' L') + ' (' + Math.round(u * 100) + '%)';
    } else if (A.jenis === 'makan') {
      /* P87 (Fix #4 & Tambahan #7): Karakter duduk proporsional di kursi di BELAKANG meja, piring di atas meja setinggi dada/perut (TIDAK PERNAH menutupi wajah!) + gerakan makan dengan tangan/sendok/sumpit */
      kotak(0, 0, W, yTanah, '#f4ebd9');
      kotak(0, 0, W, 86, '#b45309');
      for (var st = 0; st < W; st += 32) kotak(st, 80, 16, 10, '#f59e0b');
      kotak(0, yTanah, W, H - yTanah, '#d6c7b2');
      kotakBulat(54, yTanah - 205, 252, 42, 6, '#1e293b');
      cx.font = '800 13px "Baloo 2", sans-serif'; cx.fillStyle = '#fde68a'; cx.textAlign = 'center';
      cx.fillText('🍲 WARUNG KULINER NUSANTARA', W / 2, yTanah - 179);
      kotakBulat(24, yTanah - 135, 112, 74, 5, '#e2e8f0');
      kotak(30, yTanah - 128, 100, 28, '#bae6fd'); kotak(30, yTanah - 94, 100, 26, '#bae6fd');
      for (var pr = 0; pr < 3; pr++) { bulat(46 + pr * 28, yTanah - 104, 8, '#f59e0b'); bulat(46 + pr * 28, yTanah - 74, 8, '#ef4444'); }
      /* Pengunjung lain duduk di meja belakang */
      gambarKarakterRumah(242, yTanah - 22, 'cowok', t + 400, { skala: 0.44, baju: '#2563eb', label: 'Warga' });
      gambarKarakterRumah(298, yTanah - 22, 'cewek', t + 900, { skala: 0.44, baju: '#db2777', label: 'Warga' });
      kotakBulat(218, yTanah - 38, 108, 10, 3, '#78350f');
      /* Kursi & Karakter pemain duduk di BELAKANG meja utama (kepala berada di yTanah - 62, meja di yTanah + 6) */
      var xMkn = 156, yKursi = yTanah + 22;
      kotakBulat(xMkn - 22, yTanah - 28, 44, 42, 6, '#5c4033'); /* sandaran kursi */
      gambarKarakterRumah(xMkn, yKursi, s.gender || 'cewek', t, { skala: 0.66, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      /* Meja makan di depan pinggang/perut karakter (wajah & dada atas 100% utuh terlihat di atas meja!) */
      var yMejaM = yTanah + 6;
      kotakBulat(82, yMejaM, 156, 14, 4, '#92400e');
      kotak(94, yMejaM + 14, 8, 52, '#78350f'); kotak(218, yMejaM + 14, 8, 52, '#78350f');
      /* Piring hidangan & gelas di atas meja */
      cx.fillStyle = '#ffffff'; cx.beginPath(); cx.ellipse(xMkn, yMejaM - 2, 22, 6.5, 0, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#ea580c'; cx.beginPath(); cx.ellipse(xMkn, yMejaM - 3.5, 15, 4.2, 0, 0, Math.PI * 2); cx.fill();
      kotakBulat(xMkn + 36, yMejaM - 18, 13, 17, 3, 'rgba(224,242,254,0.85)');
      kotak(xMkn + 38, yMejaM - 14, 9, 12, '#d97706');
      /* Kepulan uap makanan hangat */
      cx.strokeStyle = 'rgba(255,255,255,.72)'; cx.lineWidth = 1.8;
      for (var up = 0; up < 3; up++) {
        var yu = ((t / 30 + up * 10) % 18);
        cx.beginPath(); cx.moveTo(xMkn - 8 + up * 8, yMejaM - 8 - yu); cx.quadraticCurveTo(xMkn - 5 + up * 8, yMejaM - 13 - yu, xMkn - 9 + up * 8, yMejaM - 18 - yu); cx.stroke();
      }
      /* Animasi tangan menyuap makanan dari piring (yMejaM - 4) ke mulut (yTanah - 42) sesuai alatMakan (sendok / sumpit / tangan) */
      var fSuap = (Math.sin(t / 220) + 1) * 0.5; /* 0 = di piring, 1 = di mulut */
      var txSuap = xMkn + 8 - fSuap * 6;
      var tySuap = (yMejaM - 6) * (1 - fSuap) + (yTanah - 43) * fSuap;
      var klMkn = (tpP && tpP.kulitHex) || '#fff5ee';
      cx.strokeStyle = klMkn; cx.lineWidth = 5.5; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(xMkn + 18, yTanah - 22); cx.lineTo(txSuap, tySuap); cx.stroke();
      bulat(txSuap, tySuap, 3.2, klMkn);
      var alatM = A.alatMakan || 'sendok';
      if (alatM === 'sumpit') {
        cx.strokeStyle = '#78350f'; cx.lineWidth = 1.6;
        cx.beginPath();
        cx.moveTo(txSuap + 2, tySuap + 1); cx.lineTo(txSuap - 9, tySuap - 2);
        cx.moveTo(txSuap + 2, tySuap - 1); cx.lineTo(txSuap - 9, tySuap + 1);
        cx.stroke();
      } else if (alatM === 'sendok') {
        cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 2.2;
        cx.beginPath(); cx.moveTo(txSuap + 2, tySuap); cx.lineTo(txSuap - 7, tySuap - 1); cx.stroke();
        bulat(txSuap - 8, tySuap - 1, 2.5, '#e2e8f0');
      } else {
        /* makan pakai tangan langsung (suapan nasi/ayam) */
        bulat(txSuap - 3, tySuap - 1, 2.4, '#fef3c7');
      }
      sub = (A.sub || 'Menikmati hidangan dengan lahap...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'minum') {
      /* P87 + P293: Scene Minum (Air/Susu/Kopi/Teh/Energi) vs Merokok (subTipe === 'rokok' pakai batang rokok & asap realistis!) */
      var isRokok = A.subTipe === 'rokok';
      var diRmhM = s.posisi === 'kos';
      if (isRokok) {
        gambarLangit(m, t, s);
        kotak(0, yTanah - 24, W, 30, '#64748b');
        kotak(0, yTanah, W, H - yTanah, '#94a3b8');
        /* Meja warkop / teras + asbak & gelas kopi */
        kotakBulat(214, yTanah - 14, 92, 12, 4, '#78350f');
        kotak(224, yTanah - 2, 8, 42, '#5c2d0c'); kotak(290, yTanah - 2, 8, 42, '#5c2d0c');
        kotakBulat(232, yTanah - 22, 18, 8, 3, '#334155'); /* asbak */
        kotakBulat(266, yTanah - 28, 16, 14, 3, '#f8fafc'); /* cangkir kopi */
        var xRk = 148, yRk = yTanah + 38;
        gambarKarakterRumah(xRk, yRk, s.gender || 'cowok', t, { skala: 0.72, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        var hisap = (Math.sin(t / 420) + 1) * 0.5;
        var rxT = xRk + 22 - hisap * 11, ryT = (yRk - 48) - hisap * 18;
        var klRk = (tpP && tpP.kulitHex) || '#fff5ee';
        cx.strokeStyle = klRk; cx.lineWidth = 5.5; cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(xRk + 16, yRk - 50); cx.lineTo(rxT, ryT); cx.stroke();
        /* Batang rokok (filter oranye + kertas putih + ujung bara merah menyala!) */
        kotak(rxT - 2, ryT - 2, 5, 2.8, '#d97706');
        kotak(rxT + 3, ryT - 2, 11, 2.8, '#f8fafc');
        bulat(rxT + 14.5, ryT - 0.6, 2.2 + hisap * 1.1, hisap > 0.5 ? '#ef4444' : '#f97316');
        /* 6 kepulan asap rokok melayang halus ke atas */
        for (var sm = 0; sm < 6; sm++) {
          var phS = (((t || 0) / 1400 + sm / 6) % 1);
          var sx = rxT + 15 + Math.sin(phS * 5 + sm) * 10 + phS * 12;
          var sy = ryT - 4 - phS * 64;
          bulat(sx, sy, 3.2 + phS * 9, 'rgba(226,232,240,' + ((1 - phS) * 0.45).toFixed(2) + ')');
        }
        sub = (A.sub || 'Santai merokok sejenak...') + ' · ' + Math.round(u * 100) + '%';
      } else {
        kotak(0, 0, W, yTanah, diRmhM ? '#f3e8d8' : '#fef3c7');
        kotak(0, yTanah, W, H - yTanah, diRmhM ? '#c8ad8d' : '#d6c7b2');
        if (diRmhM) {
          /* Dispenser & Galon Air 19L + Kulkas di belakang */
          kotakBulat(86, yTanah - 84, 34, 84, 4, '#f8fafc');
          kotakBulat(89, yTanah - 120, 28, 36, 8, 'rgba(56,189,248,0.75)');
          kotak(95, yTanah - 68, 16, 16, '#1e293b');
        }
        var xMnm = W / 2, yMnm = yTanah + 36;
        gambarKarakterRumah(xMnm, yMnm, s.gender || 'cewek', t, { skala: 0.72, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        /* Animasi tangan mengangkat gelas berisi cairan sesuai warnaMinum ke mulut */
        var angkatG = (Math.sin(t / 240) + 1) * 0.5;
        var gxM = xMnm + 14 - angkatG * 10;
        var gyM = (yMnm - 44) - angkatG * 22;
        var klMnm = (tpP && tpP.kulitHex) || '#fff5ee';
        cx.strokeStyle = klMnm; cx.lineWidth = 6; cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(xMnm + 18, yMnm - 52); cx.lineTo(gxM, gyM + 4); cx.stroke();
        /* Gelas kaca bening & warna air di dalamnya (bening/putih susu/kopi/teh) */
        var wrnAir = A.warnaMinum || '#e0f2fe';
        kotakBulat(gxM - 7, gyM - 10, 14, 20, 3, 'rgba(255,255,255,0.55)');
        kotakBulat(gxM - 5.5, gyM - 5, 11, 13.5, 2, wrnAir);
        cx.strokeStyle = 'rgba(148,163,184,0.85)'; cx.lineWidth = 1.2;
        cx.strokeRect(gxM - 7, gyM - 10, 14, 20);
        sub = (A.sub || 'Meneguk minuman segar...') + ' · ' + Math.round(u * 100) + '%';
      }
    } else if (A.jenis === 'masak') {
      /* P87 (Tambahan #7): Scene Memasak di Dapur (Kompor Gas LPG 3kg, Wajan, Spatula & Rice Cooker) */
      kotak(0, 0, W, yTanah, '#f5ebe0');
      kotak(0, yTanah, W, H - yTanah, '#d5bdaf');
      /* Kabinet dapur & keramik backsplash */
      for (var kxD = 20; kxD < W - 20; kxD += 28) {
        cx.strokeStyle = 'rgba(120,113,108,0.18)'; cx.strokeRect(kxD, yTanah - 110, 28, 28); cx.strokeRect(kxD, yTanah - 82, 28, 28);
      }
      /* Karakter berdiri memasak di belakang meja kompor */
      var xMsk = 166;
      gambarKarakterRumah(xMsk, yTanah + 28, s.gender || 'cewek', t, { skala: 0.68, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      /* Meja dapur & Kompor 2 tungku + Tabung Gas LPG 3kg */
      kotakBulat(68, yTanah - 4, 224, 52, 4, '#7c5838');
      kotak(64, yTanah - 8, 232, 6, '#e2e8f0');
      kotakBulat(124, yTanah - 16, 68, 10, 3, '#334155');
      /* Api biru kompor menyala */
      cx.fillStyle = (Math.floor(t / 120) % 2 === 0) ? '#38bdf8' : '#60a5fa';
      cx.beginPath(); cx.arc(146, yTanah - 17, 7, Math.PI, 0); cx.fill();
      /* Wajan & masakan yang ditumis + uap harum */
      kotakBulat(128, yTanah - 24, 38, 7, 3, '#1e293b');
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(164, yTanah - 21); cx.lineTo(182, yTanah - 24); cx.stroke();
      var tumis = Math.sin(t / 150) * 5;
      bulat(142 + tumis * 0.4, yTanah - 26 - Math.abs(tumis) * 0.6, 4, '#f59e0b');
      bulat(151 - tumis * 0.4, yTanah - 27 - Math.abs(tumis) * 0.8, 3.5, '#ef4444');
      /* Rice cooker & Gas LPG 3kg hijau */
      kotakBulat(222, yTanah - 26, 28, 20, 5, '#f8fafc');
      kotak(226, yTanah - 29, 20, 4, '#cbd5e1');
      bulat(104, yTanah + 24, 13, '#22c55e');
      kotak(98, yTanah + 8, 12, 5, '#15803d');
      sub = (A.sub || 'Memasak makanan hangat di dapur...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'salon') {
      /* P87 (Tambahan #2): Scene Potong Rambut & Styling di Salon / Barbershop dengan Cermin Besar & Gunting */
      kotak(0, 0, W, yTanah, '#fdf2f8');
      kotak(0, yTanah, W, H - yTanah, '#e2e8f0');
      /* Cermin besar berlampu LED bohlam hangat */
      kotakBulat(92, yTanah - 174, 176, 118, 10, '#bae6fd');
      cx.strokeStyle = '#d97706'; cx.lineWidth = 4; cx.strokeRect(92, yTanah - 174, 176, 118);
      for (var blS = 0; blS < 7; blS++) bulat(104 + blS * 25, yTanah - 174, 4, '#fef08a');
      kotakBulat(76, yTanah - 54, 208, 12, 4, '#78350f');
      /* Karakter duduk di kursi salon dengan kain penutup dada */
      gambarKarakterRumah(176, yTanah + 36, s.gender || 'cewek', t, { skala: 0.68, baju: '#e2e8f0', tampilan: tpP, label: s.namaPemain || 'Kamu' });
      /* Stylist / Kapster memegang gunting & sisir di belakang karakter */
      var gGunting = Math.sin(t / 130) * 6;
      gambarKarakterRumah(236, yTanah + 26, 'cewek', t + 300, { skala: 0.60, baju: '#be185d', label: 'Stylist' });
      cx.strokeStyle = '#94a3b8'; cx.lineWidth = 2.2;
      cx.beginPath();
      cx.moveTo(192, yTanah - 58 + gGunting * 0.4); cx.lineTo(178, yTanah - 64 - gGunting * 0.3);
      cx.moveTo(192, yTanah - 62 - gGunting * 0.4); cx.lineTo(178, yTanah - 56 + gGunting * 0.3);
      cx.stroke();
      /* Kilau bintang rambut baru */
      for (var spS = 0; spS < 5; spS++) {
        bulat(150 + spS * 14, yTanah - 76 + Math.sin(t / 220 + spS) * 6, 2.5, '#facc15');
      }
      sub = (A.sub || 'Memotong & menata gaya rambut baru...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'cuci') {
      /* P87 (Ide #2): Scene Mencuci Baju & Laundry */
      kotak(0, 0, W, yTanah, '#eff6ff');
      kotak(0, yTanah, W, H - yTanah, '#cbd5e1');
      /* Mesin cuci berputar + busa deterjen + jemuran baju bersih */
      kotakBulat(82, yTanah - 74, 68, 84, 6, '#f8fafc');
      cx.strokeStyle = '#94a3b8'; cx.lineWidth = 2; cx.strokeRect(82, yTanah - 74, 68, 84);
      bulat(116, yTanah - 28, 22, '#1e293b');
      bulat(116, yTanah - 28, 17, '#38bdf8');
      cx.save(); cx.translate(116, yTanah - 28); cx.rotate(t / 90);
      kotak(-10, -4, 12, 8, '#f43f5e'); kotak(0, -6, 10, 8, '#facc15');
      cx.restore();
      /* Jemuran pakaian di atas */
      cx.strokeStyle = '#64748b'; cx.lineWidth = 2;
      cx.beginPath(); cx.moveTo(170, yTanah - 130); cx.lineTo(324, yTanah - 130); cx.stroke();
      var wrJemur = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b'];
      for (var jmI = 0; jmI < 4; jmI++) {
        kotakBulat(184 + jmI * 34, yTanah - 128 + Math.sin(t / 400 + jmI) * 2, 22, 28, 3, wrJemur[jmI]);
      }
      gambarKarakterRumah(228, yTanah + 30, s.gender || 'cewek', t, { skala: 0.64, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      for (var bbC = 0; bbC < 8; bbC++) {
        bulat(92 + bbC * 22, yTanah - 45 - ((t * 0.04 + bbC * 15) % 60), 4 + (bbC % 3) * 2, 'rgba(255,255,255,0.85)');
      }
      sub = (A.sub || 'Mencuci pakaian hingga bersih & wangi...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'ultah') {
      /* P87 (Ide #7): Scene Perayaan Ulang Tahun & Dekorasi Meriah */
      var tierU = A.tier || 2;
      kotak(0, 0, W, yTanah, tierU >= 3 ? '#271a0c' : '#fdf2f8');
      kotak(0, yTanah, W, H - yTanah, tierU >= 3 ? '#452c14' : '#fce7f3');
      /* Backdrop & balon ulang tahun */
      kotakBulat(80, yTanah - 178, 200, 134, 16, tierU >= 3 ? '#ca8a04' : '#f472b6');
      kotakBulat(88, yTanah - 170, 184, 118, 12, tierU >= 3 ? '#fef08a' : '#fbcfe8');
      cx.font = '800 13px "Baloo 2", sans-serif'; cx.fillStyle = tierU >= 3 ? '#713f12' : '#9d174d'; cx.textAlign = 'center';
      cx.fillText('🎂 HAPPY BIRTHDAY! 🎉', W / 2, yTanah - 146);
      var colBU = ['#ef4444', '#3b82f6', '#facc15', '#ec4899', '#10b981'];
      for (var bu = 0; bu < 10; bu++) {
        bulat(34 + bu * 32, yTanah - 165 + Math.sin(t / 350 + bu) * 5, 10, colBU[bu % colBU.length]);
      }
      /* Karakter & teman/keluarga merayakan di belakang meja kue tart */
      gambarKarakterRumah(104, yTanah + 16, 'cowok', t + 300, { skala: 0.56, baju: '#2563eb', label: 'Teman' });
      gambarKarakterRumah(256, yTanah + 16, 'cewek', t + 600, { skala: 0.56, baju: '#db2777', label: 'Sahabat' });
      gambarKarakterRumah(W / 2, yTanah + 20, s.gender || 'cewek', t, { skala: 0.66, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      /* Meja kue tart bertingkat & lilin menyala */
      kotakBulat(112, yTanah + 8, 136, 16, 4, '#fff1f2');
      kotakBulat(156, yTanah - 12, 48, 20, 4, '#fbcfe8');
      kotakBulat(164, yTanah - 26, 32, 14, 4, '#ffffff');
      kotak(178, yTanah - 35, 4, 9, '#ef4444');
      bulat(180, yTanah - 38, 3.5 + Math.sin(t / 120), '#facc15');
      sub = (A.sub || 'Meniup lilin & merayakan ulang tahun...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'kondangan_pergi') {
      /* P87 (Ide #7): 2 Tahap Menghadiri Undangan Pernikahan Teman (Tahap 1: Naik Kendaraan di Jalan -> Tahap 2: Resepsi Pelaminan Teman) */
      if (u < 0.40) {
        gambarLangit(m, t, s);
        kotak(0, yTanah - 24, W, 28, '#22c55e');
        kotak(0, yTanah, W, H - yTanah, '#334155');
        var gmKd = (t * 0.32) % 60; cx.fillStyle = '#fde047';
        for (var xkd = -60; xkd < W + 60; xkd += 60) cx.fillRect(xkd - gmKd, yTanah + 36, 30, 4);
        /* Janur kuning penanda lokasi hajatan di pinggir jalan */
        cx.strokeStyle = '#eab308'; cx.lineWidth = 3;
        cx.beginPath(); cx.moveTo(310, yTanah); cx.quadraticCurveTo(316, yTanah - 110, 276, yTanah - 130); cx.stroke();
        if (s.mobil) {
          gambarMobil(170, yTanah + 34, s.mobil.bentuk, s.mobil.id, false, t * 0.03, gp, false, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '', adaSupir: true, baju: bajuP, tampilan: tpP, gender: s.gender, usia: s.usiaPemain });
        } else {
          gambarMotorKu(170, yTanah + 28, s.motorId || 'beat', { naik: true, jalan: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: bajuP, tampilan: tpP, gender: s.gender }, t);
        }
        judul = '🚗 Berangkat ke Acara Pernikahan';
        sub = 'Menuju resepsi ' + (A.temanNama || 'Teman') + ' & ' + (A.pasanganNama || 'Pasangan') + '...';
      } else {
        /* Tahap 2: Tiba di Pelaminan Resepsi Pernikahan Teman */
        kotak(0, 0, W, yTanah, '#fef3c7');
        kotak(0, 0, W, 48, '#047857');
        kotak(0, yTanah, W, H - yTanah, '#991b1b'); /* karpet merah kondangan */
        kotakBulat(54, yTanah - 156, 252, 148, 12, '#78350f');
        kotakBulat(64, yTanah - 146, 232, 130, 8, '#fef08a');
        cx.font = '800 11px "Baloo 2", sans-serif'; cx.fillStyle = '#92400e'; cx.textAlign = 'center';
        cx.fillText('💍 HAPPY WEDDING · ' + String(A.temanNama || 'TEMAN').toUpperCase() + ' & ' + String(A.pasanganNama || 'PASANGAN').toUpperCase(), W / 2, yTanah - 126);
        /* Kedua mempelai teman di pelaminan + pemain memberi selamat */
        gambarKarakterRumah(154, yTanah - 4, 'cowok', t, { skala: 0.58, baju: '#1e293b', tampilan: A.temanTampilan || tampilanDariNama(A.temanNama || 'Mempelai', 'cowok', false), label: A.temanNama || 'Mempelai' });
        gambarKarakterRumah(206, yTanah - 4, 'cewek', t + 300, { skala: 0.58, baju: '#ffffff', tampilan: A.pasanganTampilan || tampilanDariNama(A.pasanganNama || 'Mempelai', 'cewek', false), label: A.pasanganNama || 'Mempelai' });
        gambarKarakterRumah(92, yTanah + 36, s.gender || 'cewek', t + 600, { skala: 0.62, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
        judul = '🎉 Resepsi Pernikahan ' + (A.temanNama || 'Teman');
        sub = 'Memberi doa restu & menikmati hidangan prasmanan...';
      }
    } else if (A.jenis === 'nikah_akad') {
      /* P87 (Ide #7): Wajib Scene Akad Nikah / Pemberkatan Sakral */
      var agN = String(s.agama || 'Islam').toLowerCase();
      var isMuslimN = agN.indexOf('islam') >= 0;
      kotak(0, 0, W, yTanah, isMuslimN ? '#ecfdf5' : '#fffbeb');
      kotak(0, yTanah, W, H - yTanah, isMuslimN ? '#065f46' : '#991b1b');
      /* Dekorasi bunga & kaligrafi / altar sakral */
      kotakBulat(46, yTanah - 178, 268, 44, 10, isMuslimN ? '#047857' : '#78350f');
      cx.font = '800 13px "Baloo 2", sans-serif'; cx.fillStyle = '#fef08a'; cx.textAlign = 'center';
      cx.fillText(isMuslimN ? '🕌 MAJELIS AKAD NIKAH · IJAB QABUL' : '⛪ UPACARA PEMBERKATAN PERNIKAHAN SUCI', W / 2, yTanah - 152);
      var tpPasN = A.pasanganTampilan || tampilanDariNama(A.pasanganNama || 'Pasangan', A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok'), false);
      var xCwoN = s.gender === 'cowok' ? 148 : 212;
      var xCwkN = s.gender === 'cewek' ? 148 : 212;
      /* Penghulu / Pemuka Agama di tengah & Saksi di kanan-kiri */
      gambarKarakterRumah(W / 2, yTanah - 16, 'cowok', t, { skala: 0.56, baju: '#1e293b', label: isMuslimN ? 'Penghulu' : 'Pendeta/Romo' });
      gambarKarakterRumah(68, yTanah + 12, 'cowok', t + 400, { skala: 0.54, baju: '#334155', label: 'Saksi 1' });
      gambarKarakterRumah(292, yTanah + 12, 'cowok', t + 800, { skala: 0.54, baju: '#334155', label: 'Saksi 2' });
      /* Pengantin Pria & Wanita duduk bersebelahan di meja Akad dengan pakaian pengantin putih bersih */
      gambarKarakterRumah(xCwoN, yTanah + 28, 'cowok', t, { skala: 0.64, baju: '#ffffff', tampilan: pakaianPesta(s.gender === 'cowok' ? tpP : tpPasN, 'kemeja'), label: s.gender === 'cowok' ? (s.namaPemain || 'Kamu') : (A.pasanganNama || 'Suami') });
      gambarKarakterRumah(xCwkN, yTanah + 28, 'cewek', t + 200, { skala: 0.64, baju: '#ffffff', tampilan: pakaianPesta(s.gender === 'cewek' ? tpP : tpPasN, 'kemeja'), label: s.gender === 'cewek' ? (s.namaPemain || 'Kamu') : (A.pasanganNama || 'Istri') });
      /* Meja Akad Nikah + Kotak Mahar Emas & Buku Nikah */
      kotakBulat(104, yTanah + 12, 152, 16, 4, '#78350f');
      kotakBulat(168, yTanah - 2, 24, 14, 3, '#eab308'); /* kotak mahar */
      kotak(134, yTanah + 2, 14, 10, '#15803d'); kotak(212, yTanah + 2, 14, 10, '#991b1b'); /* buku nikah */
      if (u > 0.55) {
        kotakBulat(W / 2 - 86, yTanah - 116, 172, 26, 13, 'rgba(22,163,74,0.92)');
        cx.font = '800 12px "Baloo 2", sans-serif'; cx.fillStyle = '#ffffff'; cx.textAlign = 'center';
        cx.fillText(isMuslimN ? '✨ SAH! ALHAMDULILLAH! ✨' : '✨ RESMI MENIKAH & DIBERKATI! ✨', W / 2, yTanah - 99);
      }
      judul = isMuslimN ? '💍 Prosesi Akad Nikah Sakral' : '💍 Prosesi Pemberkatan Pernikahan';
      sub = (A.konsep || 'Ijab Qabul & Penyerahan Mahar') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'nikah_resepsi') {
      /* P87 (Ide #7): Scene Pelaminan Resepsi Pernikahan Variatif Sesuai Budget/Tier Paket! */
      var tierR = A.tier || 3;
      var tpPasR = A.pasanganTampilan || tampilanDariNama(A.pasanganNama || 'Pasangan', A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok'), false);
      if (tierR <= 2) {
        /* Tier 2: Resepsi Tenda Tradisional Kampung Hijau-Kuning */
        kotak(0, 0, W, yTanah, '#ecfdf5');
        for (var td = 0; td < W; td += 36) kotak(td, 0, 18, 74, td % 72 === 0 ? '#15803d' : '#eab308');
        kotak(0, yTanah, W, H - yTanah, '#475569');
        kotak(W / 2 - 42, yTanah, 84, H - yTanah, '#dc2626');
        kotakBulat(44, yTanah - 148, 272, 140, 10, '#15803d');
        kotakBulat(54, yTanah - 138, 252, 122, 8, '#fef08a');
      } else if (tierR === 3) {
        /* Tier 3: Gedung Serbaguna Adat Nusantara Gebyok Ukiran Kayu Jati */
        kotak(0, 0, W, yTanah, '#451a03');
        kotak(0, yTanah, W, H - yTanah, '#7f1d1d');
        kotakBulat(32, yTanah - 168, 296, 160, 12, '#78350f');
        kotakBulat(44, yTanah - 156, 272, 140, 8, '#b45309');
        for (var gb = 0; gb < 6; gb++) bulat(64 + gb * 46, yTanah - 144, 10, '#facc15');
      } else {
        /* Tier 4: Grand Ballroom Hotel Bintang 5 Royal Crystal & Bunga Putih-Emas */
        var grBall = cx.createLinearGradient(0, 0, 0, yTanah);
        grBall.addColorStop(0, '#0f172a'); grBall.addColorStop(1, '#1e1b4b');
        cx.fillStyle = grBall; cx.fillRect(0, 0, W, yTanah);
        kotak(0, yTanah, W, H - yTanah, '#f8fafc');
        kotak(W / 2 - 54, yTanah, 108, H - yTanah, '#be123c');
        kotakBulat(24, yTanah - 176, 312, 168, 16, '#ca8a04');
        kotakBulat(34, yTanah - 166, 292, 150, 12, '#fffbeb');
        /* Chandelier kristal mewah */
        bulat(90, 56, 18, 'rgba(254,240,138,0.85)'); bulat(W / 2, 48, 24, 'rgba(254,240,138,0.92)'); bulat(W - 90, 56, 18, 'rgba(254,240,138,0.85)');
      }
      /* Kursi Pelaminan & Kedua Mempelai Bersanding Bahagia */
      kotakBulat(112, yTanah - 48, 136, 42, 10, '#ca8a04');
      var bajuNikahP = tierR >= 4 ? '#facc15' : tierR === 3 ? '#7c2d12' : '#ffffff';
      gambarKarakterRumah(156, yTanah + 2, s.gender || 'cewek', t, { skala: 0.64, baju: bajuNikahP, tampilan: pakaianPesta(tpP, 'formal'), label: s.namaPemain || 'Kamu' });
      gambarKarakterRumah(204, yTanah + 2, A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok'), t + 250, { skala: 0.64, baju: bajuNikahP, tampilan: pakaianPesta(tpPasR, 'formal'), label: A.pasanganNama || 'Pasangan' });
      /* Tamu undangan memberi selamat di bawah panggung pelaminan */
      gambarKarakterRumah(72, yTanah + 46, 'cowok', t + 500, { skala: 0.52, baju: '#1e3a8a', label: 'Tamu' });
      gambarKarakterRumah(288, yTanah + 46, 'cewek', t + 800, { skala: 0.52, baju: '#be185d', label: 'Tamu' });
      judul = '👑 Resepsi & Pelaminan Pernikahan';
      sub = (A.konsep || 'Resepsi Pernikahan Meriah') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'pengantin') {
      /* P87 (Ide #7): Scene 7 Hari Pengantin Baru (Malam Pertama/Layani, Rumah Mertua, Dinner Romantis, Bulan Madu Pantai/Villa/Bali) */
      var subP = A.subJenis || 'layani';
      var tpPasPg = A.pasanganTampilan || tampilanDariNama(A.pasanganNama || 'Pasangan', A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok'), false);
      var gPasPg = A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok');
      if (subP === 'mertua') {
        /* Silaturahmi & Sungkem di Ruang Tamu Rumah Mertua */
        kotak(0, 0, W, yTanah, '#fef3c7');
        kotak(0, yTanah, W, H - yTanah, '#b45309');
        kotakBulat(88, yTanah - 150, 184, 34, 8, '#78350f');
        cx.font = '800 12px "Baloo 2", sans-serif'; cx.fillStyle = '#fef08a'; cx.textAlign = 'center';
        cx.fillText('🏡 RUMAH ORANG TUA / MERTUA', W / 2, yTanah - 129);
        gambarKarakterRumah(86, yTanah + 22, 'cowok', t, { skala: 0.60, baju: '#7c2d12', label: 'Ayah Mertua' });
        gambarKarakterRumah(134, yTanah + 22, 'cewek', t + 300, { skala: 0.60, baju: '#047857', label: 'Ibu Mertua' });
        gambarKarakterRumah(212, yTanah + 26, s.gender || 'cewek', t + 500, { skala: 0.62, baju: '#f8fafc', tampilan: pakaianPesta(tpP, 'kemeja'), label: s.namaPemain || 'Kamu' });
        gambarKarakterRumah(262, yTanah + 26, gPasPg, t + 700, { skala: 0.62, baju: '#2563eb', tampilan: pakaianPesta(tpPasPg, 'kemeja'), label: A.pasanganNama || 'Pasangan' });
      } else if (subP === 'dinner') {
        /* Candle-Light Dinner Romantis Berdua */
        kotak(0, 0, W, yTanah, '#1e1b4b');
        kotak(0, yTanah, W, H - yTanah, '#31102f');
        for (var stD = 0; stD < 18; stD++) bulat((stD * 47) % W, 40 + (stD * 23) % 160, 1.5, '#fef08a');
        gambarKarakterRumah(132, yTanah + 20, s.gender || 'cewek', t, { skala: 0.66, baju: '#f8fafc', tampilan: pakaianPesta(tpP, 'kemeja'), label: s.namaPemain || 'Kamu' });
        gambarKarakterRumah(228, yTanah + 20, gPasPg, t + 250, { skala: 0.66, baju: '#be123c', tampilan: pakaianPesta(tpPasPg, 'kemeja'), label: A.pasanganNama || 'Pasangan' });
        kotakBulat(108, yTanah + 6, 144, 14, 4, '#fff1f2');
        kotak(178, yTanah - 14, 4, 20, '#f8fafc');
        bulat(180, yTanah - 18, 4 + Math.sin(t / 140), '#facc15');
      } else if (subP.indexOf('honeymoon') === 0) {
        /* Bulan Madu Pantai / Villa Pegunungan / Resort Bali */
        var isBali = subP === 'honeymoon_bali', isVilla = subP === 'honeymoon_villa';
        var grHm = cx.createLinearGradient(0, 0, 0, yTanah);
        if (isVilla) { grHm.addColorStop(0, '#064e3b'); grHm.addColorStop(1, '#6ee7b7'); }
        else { grHm.addColorStop(0, '#f97316'); grHm.addColorStop(0.55, '#fde047'); grHm.addColorStop(1, '#38bdf8'); }
        cx.fillStyle = grHm; cx.fillRect(0, 0, W, yTanah);
        bulat(W / 2, yTanah - 84, 28, '#fef08a');
        kotak(0, yTanah - 24, W, 28, isVilla ? '#047857' : '#0284c7');
        kotak(0, yTanah, W, H - yTanah, isBali ? '#38bdf8' : isVilla ? '#78350f' : '#fde68a');
        gambarKarakterRumah(156, yTanah + 28, s.gender || 'cewek', t, { skala: 0.66, baju: '#f8fafc', tampilan: pakaianPesta(tpP, 'kemeja'), label: s.namaPemain || 'Kamu' });
        gambarKarakterRumah(204, yTanah + 28, gPasPg, t + 200, { skala: 0.66, baju: '#ec4899', tampilan: pakaianPesta(tpPasPg, 'kemeja'), label: A.pasanganNama || 'Pasangan' });
        for (var ht = 0; ht < 6; ht++) {
          cx.font = '800 16px sans-serif'; cx.fillStyle = '#fb7185';
          cx.fillText('♥', 110 + ht * 28, yTanah - 45 - ((t / 25 + ht * 15) % 50));
        }
      } else {
        /* Malam Pertama / Layani Pasangan di Kamar Pengantin Romantis */
        var grMp = cx.createLinearGradient(0, 0, 0, H);
        grMp.addColorStop(0, '#4c0519'); grMp.addColorStop(1, '#881337');
        cx.fillStyle = grMp; cx.fillRect(0, 0, W, H);
        kotakBulat(54, yTanah - 42, 252, 96, 14, '#fff1f2');
        kotakBulat(64, yTanah - 32, 232, 78, 10, '#fecdd3');
        gambarKarakterRumah(158, yTanah + 14, s.gender || 'cewek', t, { skala: 0.66, baju: '#f8fafc', tampilan: pakaianPesta(tpP, 'kemeja'), label: s.namaPemain || 'Kamu' });
        gambarKarakterRumah(202, yTanah + 14, gPasPg, t + 200, { skala: 0.66, baju: '#e11d48', tampilan: pakaianPesta(tpPasPg, 'kemeja'), label: A.pasanganNama || 'Pasangan' });
        for (var ht2 = 0; ht2 < 8; ht2++) {
          cx.font = '800 18px sans-serif'; cx.fillStyle = '#fda4af';
          cx.fillText(ht2 % 2 ? '♥' : '🌹', 76 + ht2 * 30, yTanah - 50 - ((t / 22 + ht2 * 14) % 65));
        }
      }
      sub = (A.sub || 'Momen indah 7 Hari Pengantin Baru...') + ' · ' + Math.round(u * 100) + '%';
    } else if (A.jenis === 'ibadah') {
      /* P75.1: Tempat Ibadah sesuai Agama (Katolik/Kristen -> Gereja, Hindu -> Pura, Buddha/Konghucu -> Vihara, Islam -> Masjid!) */
      var agI = String(s.agama || 'Islam').toLowerCase();
      var isGereja = agI.indexOf('katolik') >= 0 || agI.indexOf('kristen') >= 0 || agI.indexOf('protestan') >= 0;
      var isPura = agI.indexOf('hindu') >= 0;
      var isVihara = agI.indexOf('buddha') >= 0 || agI.indexOf('konghucu') >= 0;
      if (isGereja) {
        /* Interior Gereja: dinding krem hangat, kaca patri lengkung, altar kayu & Salib emas, bangku jemaat */
        var grGrj = cx.createLinearGradient(0, 0, 0, yTanah);
        grGrj.addColorStop(0, '#f5efe6'); grGrj.addColorStop(1, '#e6dac8');
        cx.fillStyle = grGrj; cx.fillRect(0, 0, W, yTanah);
        /* Kaca patri berwarna di kanan-kiri */
        [52, W - 92].forEach(function (wx) {
          cx.fillStyle = '#3b82f6';
          cx.beginPath(); cx.moveTo(wx, yTanah - 55); cx.lineTo(wx, yTanah - 145); cx.arc(wx + 20, yTanah - 145, 20, Math.PI, 0); cx.lineTo(wx + 40, yTanah - 55); cx.closePath(); cx.fill();
          kotak(wx + 6, yTanah - 140, 28, 30, '#f59e0b'); kotak(wx + 6, yTanah - 105, 28, 28, '#ec4899');
          cx.strokeStyle = '#5c4033'; cx.lineWidth = 2.5; cx.strokeRect(wx, yTanah - 145, 40, 90);
        });
        /* Altar & Salib Emas bercahaya */
        kotakBulat(W / 2 - 58, yTanah - 38, 116, 38, 4, '#6b4226');
        kotak(W / 2 - 62, yTanah - 42, 124, 6, '#f8fafc');
        kotak(W / 2 - 6, yTanah - 178, 12, 86, '#d97706');
        kotak(W / 2 - 30, yTanah - 154, 60, 11, '#d97706');
        /* Lantai keramik hangat + karpet merah tengah & bangku kayu */
        kotak(0, yTanah, W, H - yTanah, '#d6c7b2');
        kotak(W / 2 - 34, yTanah, 68, H - yTanah, '#991b1b');
        kotakBulat(24, yTanah + 34, 108, 18, 3, '#7c4a2d');
        kotakBulat(W - 132, yTanah + 34, 108, 18, 3, '#7c4a2d');
        gambarKarakterRumah(82, yTanah + 46, 'cowok', t, { skala: 0.56, baju: '#334155', celana: '#1e293b', label: 'Umat' });
        gambarKarakterRumah(278, yTanah + 46, 'cewek', t + 300, { skala: 0.56, baju: '#e2e8f0', celana: '#334155', label: 'Umat' });
        gambarKarakterRumah(W / 2, yTanah + 62, s.gender || 'cewek', t, { skala: 0.64, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      } else if (isPura) {
        gambarLangit(m, t, s);
        kotak(0, yTanah, W, H - yTanah, '#d6cfc2');
        /* Gapura Candi Bentar batu bata khas Pura */
        kotak(72, yTanah - 130, 56, 130, '#9a3412'); kotak(W - 128, yTanah - 130, 56, 130, '#9a3412');
        kotak(84, yTanah - 155, 36, 26, '#7c2d12'); kotak(W - 120, yTanah - 155, 36, 26, '#7c2d12');
        gambarKarakterRumah(W / 2, yTanah + 56, s.gender || 'cewek', t, { skala: 0.64, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      } else if (isVihara) {
        kotak(0, 0, W, yTanah, '#450a0a'); kotak(0, yTanah, W, H - yTanah, '#7f1d1d');
        kotakBulat(W / 2 - 64, yTanah - 50, 128, 50, 4, '#b45309');
        bulat(90, 90, 16, '#ef4444'); bulat(W - 90, 90, 16, '#ef4444');
        gambarKarakterRumah(W / 2, yTanah + 56, s.gender || 'cewek', t, { skala: 0.64, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      } else {
        /* Interior Masjid (Islam) */
        kotak(0, 0, W, yTanah, '#ecfdf5');
        cx.fillStyle = '#047857';
        cx.beginPath(); cx.moveTo(95, yTanah); cx.lineTo(95, yTanah - 175); cx.quadraticCurveTo(W / 2, yTanah - 255, W - 95, yTanah - 175); cx.lineTo(W - 95, yTanah); cx.closePath(); cx.fill();
        cx.strokeStyle = '#f59e0b'; cx.lineWidth = 4; cx.stroke();
        kotak(0, yTanah, W, H - yTanah, '#065f46');
        cx.strokeStyle = 'rgba(250,204,21,.45)'; cx.lineWidth = 2;
        for (var sh = yTanah + 28; sh < H; sh += 36) { cx.beginPath(); cx.moveTo(0, sh); cx.lineTo(W, sh); cx.stroke(); }
        var gerakI = Math.sin(t / 700), ySujud = gerakI > 0.35 ? 16 : 0;
        gambarKarakterRumah(104, yTanah + 34 + ySujud * 0.7, s.gender === 'cewek' ? 'cewek' : 'cowok', t, { /* P454: shaf terpisah — jamaah sejenis kelamin dengan pemain */ skala: 0.56, baju: '#f8fafc', celana: '#1e293b', label: 'Jamaah' });
        gambarKarakterRumah(256, yTanah + 34 + ySujud * 0.7, s.gender === 'cewek' ? 'cewek' : 'cowok', t + 300, { skala: 0.56, baju: '#e2e8f0', celana: '#334155', label: 'Jamaah' });
        gambarKarakterRumah(W / 2, yTanah + 56 + ySujud, s.gender || 'cewek', t, { skala: 0.64, baju: '#ffffff', tampilan: tpP, label: s.namaPemain || 'Kamu' });
      }
      var grI = cx.createRadialGradient(W / 2, 120, 10, W / 2, 260, 220);
      grI.addColorStop(0, 'rgba(254,243,199,.32)'); grI.addColorStop(1, 'rgba(254,243,199,0)');
      cx.fillStyle = grI; cx.fillRect(0, 0, W, H);
    } else if (A.jenis === 'bengkel') {
      /* Bengkel Resmi / Perawatan Kendaraan + Mekanik bekerja */
      kotak(0, 0, W, yTanah, '#e2e8f0');
      /* P454: papan nama bengkel di dinding (tidak tertutup HUD/rak) */
      kotakBulat(150, yTanah - 112, 160, 26, 6, '#1e3a8a');
      cx.font = '800 10px "Baloo 2", sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText('🔧 BENGKEL & SERVIS', 230, yTanah - 99);
      kotak(0, yTanah, W, H - yTanah, '#64748b');
      /* Rak perkakas & oli */
      kotakBulat(24, yTanah - 140, 86, 110, 4, '#334155');
      for (var ro = 0; ro < 4; ro++) { kotak(32 + ro * 18, yTanah - 126, 12, 22, ro % 2 ? '#f59e0b' : '#ef4444'); kotak(32 + ro * 18, yTanah - 90, 12, 22, '#38bdf8'); }
      /* Kendaraan di hidrolik & mekanik */
      kotak(154, yTanah - 16, 140, 12, '#dc2626'); kotak(214, yTanah - 4, 20, 26, '#475569');
      if (A.mobil && s.mobil) gambarMobil(224, yTanah - 14, s.mobil.bentuk, s.mobil.id, false, 0, 0, false, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '' });
      else gambarMotorKu(224, yTanah - 32, s.motorId || 'beat', { kiri: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '' }, t);
      gambarKarakterRumah(154, yTanah + 24, 'cowok', t, { skala: 0.58, baju: '#1d4ed8', celana: '#1e293b', label: 'Mekanik' });
      gambarKarakterRumah(308, yTanah + 28, s.gender || 'cewek', t, { skala: 0.56, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
    } else if (A.jenis === 'cucimotor') {
      /* P452: cuci motor/mobil sendiri di halaman — selang tersambung keran, ujung selang di tangan, semprotan air ke kendaraan */
      kotak(0, 0, W, yTanah, '#dbeafe'); kotak(0, yTanah, W, H - yTanah, '#a8b0bb'); kotak(0, yTanah - 4, W, 4, '#6b7280');
      kotak(0, yTanah - 92, 64, 88, '#e5e7eb'); kotak(0, yTanah - 96, 68, 6, '#9ca3af'); /* tembok pagar + keran */
      kotak(40, yTanah - 46, 14, 5, '#94a3b8'); kotak(50, yTanah - 46, 4, 10, '#94a3b8'); kotak(36, yTanah - 52, 8, 6, '#2563eb');
      var uCm = Math.max(0, Math.min(1, A.u || 0)), busaCm = Math.sin(uCm * Math.PI);
      var xKnd = 238;
      if (A.mobil && s.mobil) gambarMobil(xKnd - 2, yTanah + 10, s.mobil.bentuk, s.mobil.id, false, 0, 0, false, { warnaCat: s.mobil.warnaCat, kotor: (s.mobil.kotor || 0) * (1 - uCm), jenisKotor: s.mobil.jenisKotor || '' });
      else { cx.save(); cx.translate(xKnd, yTanah + 8); cx.scale(1.6, 1.6); gambarMotorKu(0, 0, s.motorId || 'beat', { kiri: true, warnaCat: s.motorWarna, kotor: (s.motorKotor || 0) * (1 - uCm), jenisKotor: s.motorJenisKotor || '' }, t); cx.restore(); }
      /* busa sabun menempel di bodi lalu luntur tersiram */
      for (var bbC = 0; bbC < 12; bbC++) {
        var bxC = 186 + (bbC * 41) % 110, byC = yTanah - 12 - (bbC * 17) % (A.mobil ? 56 : 44);
        cx.globalAlpha = 0.8 * busaCm; bulat(bxC, byC, 3 + (bbC % 3) * 1.6, '#f8fafc'); cx.globalAlpha = 1;
      }
      /* genangan air */
      cx.fillStyle = 'rgba(96,165,250,0.28)'; cx.beginPath(); cx.ellipse(220, yTanah + 18, 92, 6, 0, 0, Math.PI * 2); cx.fill();
      kotakBulat(318, yTanah + 2, 22, 20, 4, '#2563eb'); kotak(316, yTanah + 2, 26, 3, '#1d4ed8'); bulat(324, yTanah + 1, 5, '#f8fafc'); bulat(333, yTanah, 4, '#f8fafc'); /* ember sabun */
      var xP = 132, yP = yTanah + 26;
      gambarKarakterRumah(xP, yP, s.gender || 'cewek', t, { skala: 0.62, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
      /* ujung selang di tangan kanan pemain */
      var hx = xP + 18, hy = yP - 62, ayun = Math.sin(t / 260) * 4;
      cx.strokeStyle = '#16a34a'; cx.lineWidth = 3; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(52, yTanah - 36); cx.bezierCurveTo(56, yTanah + 6, 70, yTanah + 22, 96, yTanah + 22); cx.bezierCurveTo(124, yTanah + 22, hx - 10, yTanah + 4, hx - 2, hy + 6); cx.stroke();
      kotakBulat(hx - 3, hy - 2, 12, 5, 2, '#f59e0b'); /* nozel */
      var tx = 196, ty = yTanah - 30 + ayun;
      cx.strokeStyle = 'rgba(147,197,253,0.85)'; cx.lineWidth = 1.4;
      for (var sp = 0; sp < 5; sp++) {
        var oy = (sp - 2) * 3;
        cx.beginPath(); cx.moveTo(hx + 9, hy); cx.quadraticCurveTo((hx + tx) / 2, hy - 8 + oy, tx, ty + oy * 2); cx.stroke();
      }
      for (var tsp = 0; tsp < 8; tsp++) { var ph = ((t / 260) + tsp / 8) % 1; cx.globalAlpha = 1 - ph; bulat(tx + Math.cos(tsp) * ph * 14, ty + ph * 18, 1.6, '#bfdbfe'); }
      cx.globalAlpha = 1;
    } else if (A.jenis === 'cucisteam') {
      /* P452: cuci steam di tempat pencucian (bukan bengkel): kanopi, lantai basah, petugas menyemprot, pemain menunggu */
      kotak(0, 0, W, yTanah, '#e0f2fe'); kotak(0, yTanah, W, H - yTanah, '#94a3b8');
      kotak(0, yTanah + 2, W, 3, '#64748b');
      for (var ub = 0; ub < 9; ub++) kotak(ub * 44, yTanah + 10, 2, H - yTanah, 'rgba(255,255,255,0.18)');
      /* papan nama & daftar harga di tiang (terlihat walau adegan diperbesar) */
      kotak(40, yTanah - 70, 4, 70, '#475569');
      kotakBulat(-4, yTanah - 104, 92, 40, 5, '#0284c7');
      cx.font = '900 9px "Baloo 2", sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText('🚿 CUCI STEAM', 42, yTanah - 94);
      cx.font = '800 6px "Nunito", sans-serif'; cx.fillStyle = '#e0f2fe';
      cx.fillText('Motor Rp15rb · Mobil Rp45rb', 42, yTanah - 82); cx.fillText('Truk Rp85rb', 42, yTanah - 73);
      kotak(150, yTanah + 4, 120, 4, '#334155'); /* saluran air */
      var uSt = Math.max(0, Math.min(1, A.u || 0)), busaSt = Math.sin(uSt * Math.PI);
      var xK = 214;
      if (A.mobil && s.mobil) gambarMobil(xK, yTanah + 2, s.mobil.bentuk, s.mobil.id, false, 0, 0, false, { warnaCat: s.mobil.warnaCat, kotor: (s.mobil.kotor || 0) * (1 - uSt), jenisKotor: s.mobil.jenisKotor || '' });
      else { cx.save(); cx.translate(xK, yTanah); cx.scale(1.5, 1.5); gambarMotorKu(0, 0, s.motorId || 'beat', { kiri: true, warnaCat: s.motorWarna, kotor: (s.motorKotor || 0) * (1 - uSt), jenisKotor: s.motorJenisKotor || '' }, t); cx.restore(); }
      for (var bs = 0; bs < 14; bs++) { cx.globalAlpha = 0.85 * busaSt; bulat(166 + (bs * 37) % 100, yTanah - 8 - (bs * 13) % (A.mobil ? 58 : 46), 3 + (bs % 3) * 1.5, '#ffffff'); }
      cx.globalAlpha = 1;
      /* mesin steam + selang ke petugas */
      kotakBulat(296, yTanah - 34, 30, 34, 4, '#dc2626'); kotak(300, yTanah - 28, 22, 8, '#111827'); bulat(311, yTanah - 8, 5, '#374151');
      var xPt = 288, yPt = yTanah + 22;
      gambarKarakterRumah(xPt, yPt, 'cowok', t + 300, { skala: 0.58, baju: '#0284c7', celana: '#1e293b', label: 'Petugas', arah: -1 });
      var gx = xPt - 10, gy = yPt - 27;
      cx.strokeStyle = '#111827'; cx.lineWidth = 2.5; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(300, yTanah - 6); cx.bezierCurveTo(298, yTanah + 22, gx - 6, yTanah + 24, gx + 2, gy + 3); cx.stroke();
      kotak(gx - 10, gy - 1, 14, 3, '#facc15');
      var ayS = Math.sin(t / 220) * 6;
      cx.strokeStyle = 'rgba(56,189,248,0.75)'; cx.lineWidth = 1.2;
      for (var js = 0; js < 6; js++) { cx.beginPath(); cx.moveTo(gx - 10, gy); cx.lineTo(gx - 44 - js * 2, gy + ayS + (js - 3) * 3); cx.stroke(); }
      for (var ks = 0; ks < 10; ks++) { var phS = ((t / 300) + ks / 10) % 1; cx.globalAlpha = 0.5 * (1 - phS); bulat(gx - 46 - phS * 10, gy + ayS - phS * 16 + (ks % 3) * 4, 3 + phS * 5, '#f1f5f9'); }
      cx.globalAlpha = 1;
      /* pemain menunggu di bangku sambil main HP */
      gambarWarkopSopir(110, yTanah + 26, t, { gender: s.gender, warnaBaju: bajuP, tampilan: tpP, namaPemain: s.namaPemain || 'Kamu', usiaPemain: s.usiaPemain });
    } else if (A.jenis === 'kuliah') {
      /* P293: Animasi Ruang Kuliah / Akademi (memperbaiki bug layar kosong saat kuliahUpgrade!) */
      kotak(0, 0, W, yTanah, '#f8fafc'); kotak(0, yTanah, W, H - yTanah, '#cbd5e1');
      kotak(0, yTanah - 6, W, 6, '#94a3b8');
      /* Papan tulis hijau kampus + rumus / materi */
      kotakBulat(34, yTanah - 188, 292, 92, 6, '#14532d');
      cx.strokeStyle = '#92400e'; cx.lineWidth = 4; cx.strokeRect(34, yTanah - 188, 292, 92);
      cx.strokeStyle = 'rgba(255,255,255,0.75)'; cx.lineWidth = 1.6;
      for (var lnK = 0; lnK < 3; lnK++) {
        cx.beginPath(); cx.moveTo(52, yTanah - 166 + lnK * 22); cx.lineTo(150 + ((lnK * 37 + Math.floor(t / 300)) % 120), yTanah - 166 + lnK * 22); cx.stroke();
      }
      cx.font = '800 10px system-ui, sans-serif'; cx.fillStyle = '#fde68a'; cx.textAlign = 'right';
      cx.fillText('🎓 AKADEMI & KAMPUS', 314, yTanah - 110);
      /* Dosen mengajar di depan */
      gambarKarakterRumah(86, yTanah + 8, 'cowok', t, { skala: 0.58, baju: '#1e293b', celana: '#0f172a', label: 'Dosen' });
      /* Mahasiswa teman kelas + Pemain di bangku kuliah mencatat */
      gambarKarakterRumah(276, yTanah + 22, 'cewek', t + 500, { skala: 0.56, baju: '#7c3aed', label: 'Mahasiswa' });
      gambarKarakterRumah(182, yTanah + 36, s.gender || 'cewek', t, { skala: 0.66, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
      kotakBulat(126, yTanah + 14, 114, 12, 4, '#a16207');
      kotak(160, yTanah + 8, 24, 6, '#ffffff'); /* buku catatan */
      var catat = Math.sin(t / 150) * 3;
      kotak(186 + catat, yTanah + 4, 12, 3, '#2563eb'); /* pulpen bergerak */
    } else if (A.jenis === 'karier') {
      /* P293: Animasi Kerja Karier / Lembur / Freelance dengan Laptop & Lampu Meja */
      var isLembur = /lembur|malam/i.test(judul + ' ' + sub);
      kotak(0, 0, W, yTanah, isLembur ? '#0f172a' : '#e2e8f0');
      kotak(0, yTanah, W, H - yTanah, isLembur ? '#1e293b' : '#cbd5e1');
      /* Jendela ruang kerja */
      kotakBulat(28, yTanah - 184, 134, 88, 6, isLembur ? '#020617' : '#38bdf8');
      if (isLembur) {
        for (var stK = 0; stK < 12; stK++) bulat(40 + (stK * 23) % 112, yTanah - 172 + (stK * 19) % 64, 1.4, '#fef08a');
      } else {
        bulat(126, yTanah - 154, 14, '#fef08a');
      }
      /* Grafik KPI / papan target */
      kotakBulat(190, yTanah - 180, 140, 82, 6, '#f8fafc');
      for (var br = 0; br < 5; br++) {
        var hBr = 14 + br * 9 + Math.round(Math.sin(t / 300 + br) * 3);
        kotak(204 + br * 23, yTanah - 108 - hBr, 14, hBr, br === 4 ? '#10b981' : '#0284c7');
      }
      /* Pemain bekerja di meja + laptop menyala + lampu baca */
      gambarKarakterRumah(178, yTanah + 34, s.gender || 'cowok', t, { skala: 0.68, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
      kotakBulat(72, yTanah + 12, 216, 14, 4, '#78350f');
      kotakBulat(134, yTanah - 16, 56, 28, 3, '#1e293b');
      kotak(138, yTanah - 12, 48, 20, '#0ea5e9');
      for (var cl = 0; cl < 3; cl++) kotak(142, yTanah - 8 + cl * 5, 16 + ((cl * 11 + Math.floor(t / 180)) % 24), 2.4, '#e0f2fe');
      /* Lampu meja menyala saat lembur */
      if (isLembur) {
        var grLm = cx.createRadialGradient(258, yTanah - 18, 4, 258, yTanah - 18, 92);
        grLm.addColorStop(0, 'rgba(254,240,138,0.52)'); grLm.addColorStop(1, 'rgba(254,240,138,0)');
        cx.fillStyle = grLm; cx.fillRect(160, yTanah - 110, 190, 150);
      }
      kotak(256, yTanah - 18, 4, 30, '#475569');
      poli([246, yTanah - 18, 270, yTanah - 18, 264, yTanah - 28, 252, yTanah - 28], '#f59e0b');
    } else if (A.jenis === 'hobi') {
      /* P293: Animasi Aktivitas & Hobi (Gym / Olahraga / Musik / Gaming) */
      kotak(0, 0, W, yTanah, '#ede9fe'); kotak(0, yTanah, W, H - yTanah, '#334155');
      kotakBulat(44, yTanah - 188, 272, 34, 8, '#4c1d95');
      cx.font = '800 12px "Baloo 2", sans-serif'; cx.fillStyle = '#fde68a'; cx.textAlign = 'center';
      cx.fillText('🎯 STUDIO HOBI & KEBUGARAN', W / 2, yTanah - 167);
      /* Cermin studio & rak dumbbell */
      kotakBulat(30, yTanah - 142, 130, 118, 6, '#dbeafe');
      kotakBulat(212, yTanah - 94, 114, 70, 6, '#1e293b');
      kotak(220, yTanah - 86, 98, 50, '#0f172a');
      /* Efek energi / gerakan angkat beban & kebugaran */
      var lompatH = Math.abs(Math.sin(t / 240)) * 14;
      gambarKarakterRumah(W / 2, yTanah + 36 - lompatH * 0.45, s.gender || 'cowok', t, { skala: 0.70, jalan: true, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
      /* Barbel / Dumbbell terangkat di atas bahu */
      var yBar = yTanah - 58 - lompatH;
      cx.strokeStyle = '#334155'; cx.lineWidth = 3.5;
      cx.beginPath(); cx.moveTo(W / 2 - 42, yBar); cx.lineTo(W / 2 + 42, yBar); cx.stroke();
      kotakBulat(W / 2 - 50, yBar - 11, 10, 22, 3, '#ef4444');
      kotakBulat(W / 2 + 40, yBar - 11, 10, 22, 3, '#ef4444');
      for (var bh = 0; bh < 5; bh++) {
        var phB = (((t || 0) / 800 + bh / 5) % 1);
        cx.fillStyle = 'rgba(250,204,21,' + (1 - phB).toFixed(2) + ')';
        cx.font = '800 14px system-ui'; cx.fillText('✨', W / 2 - 52 + bh * 26, yTanah - 82 - phB * 36);
      }
    } else if (A.jenis === 'kunjung_teman') {
      /* P293: Animasi Berkunjung ke Ruang Tamu Rumah Teman (Avatar Pemain + Istri + Teman!) */
      kotak(0, 0, W, yTanah, '#fef3c7'); kotak(0, yTanah, W, H - yTanah, '#d6c7b2');
      kotakBulat(112, yTanah - 178, 136, 74, 6, '#92400e');
      kotak(118, yTanah - 172, 124, 62, '#bae6fd'); /* lukisan ruang tamu */
      bukitLatar(yTanah - 110, 22, '#22c55e', 0, 48, 2);
      /* Sofa tamu empuk */
      kotakBulat(44, yTanah - 48, 272, 54, 12, '#0f766e');
      kotakBulat(34, yTanah - 24, 20, 48, 8, '#115e59');
      kotakBulat(306, yTanah - 24, 20, 48, 8, '#115e59');
      /* Avatar Teman, Pemain, & Istri (jika diajak!) */
      var tmTp = A.temanTampilan || tampilanDariNama(A.temanNama || 'Teman', A.subJenis || 'cowok', false);
      gambarKarakterRumah(96, yTanah + 28, A.subJenis || 'cowok', t + 300, { skala: 0.64, baju: '#2563eb', tampilan: tmTp, label: A.temanNama || 'Teman' });
      gambarKarakterRumah(A.pasanganNama ? 182 : 236, yTanah + 32, s.gender || 'cowok', t, { skala: 0.66, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
      if (A.pasanganNama) {
        var psTpK = A.pasanganTampilan || tampilanDariNama(A.pasanganNama, A.pasanganGender || 'cewek', false);
        gambarKarakterRumah(254, yTanah + 30, A.pasanganGender || 'cewek', t + 600, { skala: 0.64, baju: '#db2777', tampilan: psTpK, label: A.pasanganNama });
      }
      /* Meja ruang tamu dengan teko teh & kue */
      kotakBulat(96, yTanah + 16, 168, 14, 4, '#78350f');
      kotakBulat(154, yTanah + 4, 18, 12, 4, '#f59e0b'); /* teko teh */
      kotakBulat(186, yTanah + 8, 26, 8, 3, '#f472b6'); /* piring kue */
      var obrol = Math.sin(t / 300) > 0;
      kotakBulat(142, yTanah - 104, 76, 22, 10, 'rgba(255,255,255,0.92)');
      cx.font = '800 11px system-ui'; cx.fillStyle = '#0f766e'; cx.textAlign = 'center';
      cx.fillText(obrol ? '☕ Ngobrol...' : '😄 Akrab!', 180, yTanah - 90);
    } else if (A.jenis === 'ojek' || A.jenis === 'gojek_pelabuhan') {
      /* P294: Animasi Naik Gojek dari Mess menuju Pelabuhan (Driver Gojek di depan, Pemain dibonceng di belakang) */
      gambarLangit(m, t, s);
      var scG = ((t || 0) * 0.24) % 120;
      bukitLatar(yTanah - 24, 46, '#2f6d48', scG * 0.15, 76, 4);
      /* Ruko kota & papan penunjuk pelabuhan melintas */
      for (var rg = -1; rg < 5; rg++) {
        var rxG = rg * 120 - scG;
        kotakBulat(rxG + 10, yTanah - 78, 86, 68, 4, rg % 2 === 0 ? '#e2e8f0' : '#fef3c7');
        kotak(rxG + 20, yTanah - 64, 22, 18, '#38bdf8'); kotak(rxG + 54, yTanah - 64, 22, 18, '#38bdf8');
      }
      /* Jalan aspal & marka bergerak */
      kotak(0, yTanah - 10, W, 16, '#94a3b8');
      kotak(0, yTanah + 6, W, H - yTanah, '#334155');
      for (var mk = -1; mk < 7; mk++) {
        kotak(mk * 72 - ((t || 0) * 0.34 % 72), yTanah + 48, 34, 5, '#facc15');
      }
      /* Papan penunjuk Pelabuhan */
      kotak(W - 88, yTanah - 62, 4, 54, '#64748b');
      kotakBulat(W - 122, yTanah - 82, 92, 24, 5, '#0284c7');
      cx.font = '800 8.5px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'center';
      cx.fillText('⚓ PELABUHAN →', W - 76, yTanah - 67);
      /* Motor Gojek: Driver Gojek (jaket & helm hijau) di depan, Pemain dibonceng di belakang */
      var gxM = 110 + u * 130, gyM = yTanah + 52 + Math.sin((t || 0) / 85) * 1.4;
      cx.save(); cx.translate(gxM, gyM); cx.scale(0.84, 0.84);
      gambarMotorKu(0, 0, 'beat', {
        naik: true, jalan: true, warnaCat: '#16a34a',
        baju: '#00aa13', helm: '#00aa13', gender: 'cowok',
        bonceng: true, bajuBonceng: bajuP, helmBonceng: '#00aa13',
        tampilanBonceng: tpP, genderBonceng: s.gender || 'cowok'
      }, t);
      cx.restore();
      kotakBulat(gxM - 54, gyM - 92, 108, 17, 6, 'rgba(0,170,19,0.92)');
      cx.font = '800 8.5px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'center';
      cx.fillText('🛵 Gojek → Pelabuhan', gxM, gyM - 80.5);
    } else if (A.jenis === 'motor' || A.jenis === 'antar_pelabuhan') {
      /* P294: Animasi Diantar Istri ke Pelabuhan pakai Motor Milik Kita (Suami nyetir, Istri dibonceng -> Istri bawa pulang motor!) */
      gambarLangit(m, t, s);
      var adaIstriAnt = !!A.pasanganNama;
      var faseBalik = adaIstriAnt && u >= 0.68;
      var scM = faseBalik ? 0 : (((t || 0) * 0.24) % 120);
      bukitLatar(yTanah - 24, 44, '#2f7a4a', scM * 0.15, 76, 4);
      if (faseBalik) {
        /* Gerbang & dermaga pelabuhan + laut di latar belakang */
        kotak(0, yTanah - 28, W, 22, '#0284c7');
        kotakBulat(W - 146, yTanah - 106, 128, 86, 6, '#0c4a6e');
        cx.font = '800 9.5px system-ui'; cx.fillStyle = '#e0f2fe'; cx.textAlign = 'center';
        cx.fillText('⚓ GERBANG PELABUHAN', W - 82, yTanah - 84);
        kotak(W - 114, yTanah - 62, 64, 42, '#bae6fd');
      } else {
        for (var rm = -1; rm < 5; rm++) {
          var rxM = rm * 120 - scM;
          kotakBulat(rxM + 14, yTanah - 70, 82, 60, 4, rm % 2 === 0 ? '#f1f5f9' : '#fde68a');
        }
      }
      kotak(0, yTanah - 10, W, 16, '#94a3b8');
      kotak(0, yTanah + 6, W, H - yTanah, '#334155');
      for (var mk2 = -1; mk2 < 7; mk2++) {
        kotak(mk2 * 72 - (faseBalik ? 0 : ((t || 0) * 0.34 % 72)), yTanah + 48, 34, 5, '#facc15');
      }
      var psTpA = adaIstriAnt ? (A.pasanganTampilan || tampilanDariNama(A.pasanganNama, A.pasanganGender || 'cewek', false)) : null;
      var mtrIdA = s.motorId || 'beat';
      if (!faseBalik) {
        var mxA = 96 + (u / (adaIstriAnt ? 0.68 : 1)) * 145;
        var myA = yTanah + 52 + Math.sin((t || 0) / 85) * 1.4;
        cx.save(); cx.translate(mxA, myA); cx.scale(0.84, 0.84);
        gambarMotorKu(0, 0, mtrIdA, {
          naik: true, jalan: true, warnaCat: s.motorWarna || null, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '',
          baju: bajuP, tampilan: tpP, gender: s.gender || 'cowok',
          bonceng: adaIstriAnt, bajuBonceng: '#ec4899', tampilanBonceng: psTpA, genderBonceng: A.pasanganGender || 'cewek'
        }, t);
        cx.restore();
        kotakBulat(mxA - 68, myA - 92, 136, 17, 6, adaIstriAnt ? 'rgba(190,24,93,0.9)' : 'rgba(2,132,199,0.9)');
        cx.font = '800 8.5px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'center';
        cx.fillText(adaIstriAnt ? ('❤️ Bonceng ' + String(A.pasanganNama).slice(0, 13)) : '🏍️ Motor Utama → Pelabuhan', mxA, myA - 80.5);
      } else {
        /* Suami turun di pelabuhan melambai, Istri bawa pulang motor milik kita ke arah kiri! */
        var uBal = Math.min(1, (u - 0.68) / 0.32);
        gambarKarakterRumah(W - 76, yTanah + 44, s.gender || 'cowok', t, { skala: 0.60, baju: '#0284c7', tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        var mxB = (W - 145) - uBal * 170;
        var myB = yTanah + 54 + Math.sin((t || 0) / 80) * 1.3;
        cx.save(); cx.translate(mxB, myB); cx.scale(0.84, 0.84);
        gambarMotorKu(0, 0, mtrIdA, {
          kiri: true, naik: true, jalan: true, warnaCat: s.motorWarna || null, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '',
          baju: '#ec4899', tampilan: psTpA, gender: A.pasanganGender || 'cewek', bonceng: false
        }, t);
        cx.restore();
        kotakBulat(mxB - 66, myB - 92, 132, 17, 6, 'rgba(190,24,93,0.92)');
        cx.font = '800 8.5px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'center';
        cx.fillText('🏍️ ' + String(A.pasanganNama).slice(0, 10) + ' bawa motor pulang', mxB, myB - 80.5);
      }
    } else if (A.jenis === 'keluarga_jalan') {
      /* P294: Animasi Jalan-Jalan Berdua Sesuai Tempat Tujuan (Mall, Kuliner/Kafe, Pantai, Bioskop, Taman, Keliling Kota) */
      var subJ = A.subJenis || 'keliling';
      var psTpJ = A.pasanganNama ? (A.pasanganTampilan || tampilanDariNama(A.pasanganNama, A.pasanganGender || 'cewek', false)) : null;
      var xWalk = 144 + Math.sin(t / 900) * 24;
      if (subJ === 'mall') {
        /* Interior Grand Mall: etalase butik, eskalator, lampu gantung, pasangan bawa kantong belanja */
        kotak(0, 0, W, yTanah, '#fdf4ff'); kotak(0, yTanah, W, H - yTanah, '#e2e8f0');
        kotakBulat(16, yTanah - 172, 102, 154, 8, '#e0e7ff'); kotakBulat(128, yTanah - 172, 104, 154, 8, '#fce7f3'); kotakBulat(242, yTanah - 172, 102, 154, 8, '#fef3c7');
        kotak(26, yTanah - 134, 82, 82, '#c7d2fe'); kotak(138, yTanah - 134, 84, 82, '#fbcfe8'); kotak(252, yTanah - 134, 82, 82, '#fde68a');
        kotakBulat(44, yTanah - 204, 272, 24, 8, '#4c1d95');
        cx.font = '800 11px system-ui'; cx.fillStyle = '#f5f3ff'; cx.textAlign = 'center';
        cx.fillText('🛍️ GRAND MALL · BELANJA BERDUA', W / 2, yTanah - 189);
        gambarKarakterRumah(xWalk, yTanah + 52, s.gender || 'cowok', t, { skala: 0.62, jalan: true, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(xWalk + 56, yTanah + 52, A.pasanganGender || 'cewek', t + 400, { skala: 0.60, jalan: true, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
        /* Kantong belanja di tangan */
        kotakBulat(xWalk - 22, yTanah + 14, 14, 16, 2, '#db2777'); kotakBulat(xWalk + 70, yTanah + 14, 14, 16, 2, '#f59e0b');
      } else if (subJ === 'kuliner' || subJ === 'makan') {
        /* Wisata Kuliner & Kafe Romantis */
        kotak(0, 0, W, yTanah, '#451a03'); kotak(0, yTanah, W, H - yTanah, '#78350f');
        kotakBulat(28, yTanah - 168, 304, 148, 10, '#fef3c7');
        kotakBulat(64, yTanah - 196, 232, 22, 8, '#b45309');
        cx.font = '800 10.5px system-ui'; cx.fillStyle = '#fffbeb'; cx.textAlign = 'center';
        cx.fillText('☕ KAFE & WISATA KULINER ROMANTIS', W / 2, yTanah - 182);
        /* Lampu gantung hangat */
        [100, 180, 260].forEach(function (lxK) {
          cx.strokeStyle = '#92400e'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(lxK, yTanah - 168); cx.lineTo(lxK, yTanah - 134); cx.stroke();
          bulat(lxK, yTanah - 130, 8, '#fde047');
        });
        gambarKarakterRumah(132, yTanah + 40, s.gender || 'cowok', t, { skala: 0.62, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(228, yTanah + 40, A.pasanganGender || 'cewek', t + 350, { skala: 0.60, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
        /* Meja makan & hidangan di tengah */
        kotakBulat(112, yTanah + 18, 136, 14, 4, '#92400e');
        kotakBulat(142, yTanah + 8, 28, 10, 4, '#f8fafc'); kotakBulat(190, yTanah + 8, 28, 10, 4, '#f8fafc');
        kotakBulat(174, yTanah + 4, 12, 14, 3, '#f59e0b');
      } else if (subJ === 'pantai') {
        /* Pantai Sore & Sunset */
        var grSn = cx.createLinearGradient(0, 0, 0, yTanah);
        grSn.addColorStop(0, '#f97316'); grSn.addColorStop(0.55, '#fb923c'); grSn.addColorStop(1, '#fde047');
        cx.fillStyle = grSn; cx.fillRect(0, 0, W, yTanah);
        bulat(W / 2, yTanah - 46, 30, '#fef08a'); /* matahari sunset */
        kotak(0, yTanah - 24, W, 34, '#0284c7'); /* laut */
        /* Ombak putih bergerak */
        cx.strokeStyle = 'rgba(255,255,255,0.75)'; cx.lineWidth = 2;
        var omb = Math.sin((t || 0) / 420) * 6;
        cx.beginPath(); cx.moveTo(0, yTanah + 4 + omb); cx.quadraticCurveTo(W / 2, yTanah - 2 + omb, W, yTanah + 6 + omb); cx.stroke();
        kotak(0, yTanah + 10, W, H - yTanah, '#fcd34d'); /* pasir pantai */
        /* Pohon kelapa di tepi kiri */
        cx.strokeStyle = '#78350f'; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(32, yTanah + 22); cx.quadraticCurveTo(46, yTanah - 55, 62, yTanah - 112); cx.stroke();
        [-28, -8, 14, 30].forEach(function (ang) {
          cx.strokeStyle = '#15803d'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(62, yTanah - 112); cx.quadraticCurveTo(62 + ang, yTanah - 134, 62 + ang * 1.9, yTanah - 94); cx.stroke();
        });
        gambarKarakterRumah(xWalk, yTanah + 56, s.gender || 'cowok', t, { skala: 0.62, jalan: true, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(xWalk + 54, yTanah + 56, A.pasanganGender || 'cewek', t + 400, { skala: 0.60, jalan: true, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
      } else if (subJ === 'bioskop') {
        /* Studio Bioskop: layar besar menyala + kursi merah + pasangan duduk berdua */
        kotak(0, 0, W, H, '#0f172a');
        var flm = Math.sin((t || 0) / 500) * 0.5 + 0.5;
        kotakBulat(28, yTanah - 188, W - 56, 114, 6, flm > 0.5 ? '#1e3a8a' : '#312e81');
        cx.font = '800 12px system-ui'; cx.fillStyle = '#fde047'; cx.textAlign = 'center';
        cx.fillText('🎬 NOW SHOWING · STUDIO PREMIERE', W / 2, yTanah - 130);
        kotak(0, yTanah - 54, W, H - yTanah + 54, '#1e1b4b');
        for (var kb = 0; kb < 6; kb++) kotakBulat(22 + kb * 56, yTanah + 16, 44, 38, 6, '#991b1b');
        gambarKarakterRumah(144, yTanah + 46, s.gender || 'cowok', t, { skala: 0.62, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(212, yTanah + 46, A.pasanganGender || 'cewek', t + 350, { skala: 0.60, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
      } else if (subJ === 'taman') {
        /* Taman Kota & Air Mancur */
        gambarLangit(m, t, s);
        kotak(0, yTanah - 34, W, 40, '#22c55e'); kotak(0, yTanah, W, H - yTanah, '#4ade80');
        kotak(0, yTanah + 22, W, 48, '#e2e8f0');
        kotakBulat(134, yTanah - 22, 92, 22, 10, '#94a3b8');
        cx.strokeStyle = '#bae6fd'; cx.lineWidth = 3;
        var spTJ = 18 + Math.sin(t / 180) * 6;
        cx.beginPath(); cx.moveTo(180, yTanah - 22); cx.quadraticCurveTo(162, yTanah - 48 - spTJ, 148, yTanah - 18);
        cx.moveTo(180, yTanah - 22); cx.quadraticCurveTo(198, yTanah - 48 - spTJ, 212, yTanah - 18); cx.stroke();
        gambarKarakterRumah(xWalk, yTanah + 54, s.gender || 'cowok', t, { skala: 0.62, jalan: true, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(xWalk + 54, yTanah + 54, A.pasanganGender || 'cewek', t + 400, { skala: 0.60, jalan: true, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
      } else {
        /* Keliling Kota / Wisata Danau Santai */
        gambarLangit(m, t, s);
        bukitLatar(yTanah - 18, 48, '#2f7a4a', 0, 82, 4);
        kotak(0, yTanah - 18, W, 24, '#0284c7');
        kotak(0, yTanah, W, H - yTanah, '#4ade80');
        kotak(0, yTanah + 18, W, 42, '#e2e8f0');
        if (s.mobil) {
          cx.save(); cx.translate(82, yTanah + 10); cx.scale(0.68, 0.68);
          gambarMobil(0, 0, s.mobil.bentuk, s.mobil.id, false, 0, gp, false, { warnaCat: s.mobil.warnaCat });
          cx.restore();
        }
        gambarKarakterRumah(xWalk, yTanah + 52, s.gender || 'cowok', t, { skala: 0.64, jalan: true, baju: bajuP, tampilan: tpP, usia: s.usiaPemain, label: s.namaPemain || 'Kamu' });
        if (A.pasanganNama) gambarKarakterRumah(xWalk + 52, yTanah + 52, A.pasanganGender || 'cewek', t + 400, { skala: 0.62, jalan: true, baju: '#ec4899', tampilan: psTpJ, label: A.pasanganNama });
      }
      for (var hj = 0; hj < 4; hj++) {
        var phJ = (((t || 0) / 1100 + hj / 4) % 1);
        cx.fillStyle = 'rgba(236,72,153,' + (1 - phJ).toFixed(2) + ')';
        cx.font = '800 15px system-ui'; cx.fillText('❤️', 180 + Math.sin(phJ * 5 + hj) * 20, yTanah - 58 - phJ * 36);
      }
    } else if (A.jenis === 'mall' || A.jenis === 'rs' || A.jenis === 'taman') {
      if (A.jenis === 'taman') {
        gambarLangit(m, t, s);
        kotak(0, yTanah - 40, W, 46, '#22c55e'); kotak(0, yTanah, W, H - yTanah, '#4ade80');
        kotak(0, yTanah + 24, W, 56, '#d6d3d1'); /* jogging track */
        /* Air mancur taman hidup */
        kotakBulat(134, yTanah - 22, 92, 22, 10, '#94a3b8');
        cx.strokeStyle = '#bae6fd'; cx.lineWidth = 3;
        var spT = 18 + Math.sin(t / 180) * 6;
        cx.beginPath(); cx.moveTo(180, yTanah - 22); cx.quadraticCurveTo(162, yTanah - 48 - spT, 148, yTanah - 18);
        cx.moveTo(180, yTanah - 22); cx.quadraticCurveTo(198, yTanah - 48 - spT, 212, yTanah - 18); cx.stroke();
        gambarKarakterRumah(100 + ((t * 0.04) % 180), yTanah + 58, s.gender || 'cewek', t, { skala: 0.58, jalan: true, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      } else if (A.jenis === 'rs') {
        kotak(0, 0, W, yTanah, '#f0f9ff'); kotak(0, yTanah, W, H - yTanah, '#e0f2fe');
        kotakBulat(W / 2 - 22, yTanah - 190, 44, 44, 10, '#ef4444');
        kotak(W / 2 - 5, yTanah - 180, 10, 24, '#fff'); kotak(W / 2 - 12, yTanah - 173, 24, 10, '#fff');
        gambarKarakterRumah(136, yTanah + 36, 'cowok', t, { skala: 0.62, baju: '#ffffff', celana: '#334155', label: 'Dokter' });
        gambarKarakterRumah(232, yTanah + 36, s.gender || 'cewek', t, { skala: 0.62, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      } else {
        /* Mall modern */
        kotak(0, 0, W, yTanah, '#fdf4ff'); kotak(0, yTanah, W, H - yTanah, '#e2e8f0');
        kotakBulat(20, yTanah - 170, 104, 150, 8, '#e0e7ff'); kotakBulat(134, yTanah - 170, 104, 150, 8, '#fce7f3'); kotakBulat(248, yTanah - 170, 96, 150, 8, '#fef3c7');
        cx.font = '800 12px "Baloo 2", sans-serif'; cx.fillStyle = '#4c1d95'; cx.textAlign = 'center';
        cx.fillText('🛍️ GRAND MALL NUSANTARA', W / 2, yTanah - 186);
        gambarKarakterRumah(118, yTanah + 36, 'cewek', t, { skala: 0.52, jalan: true, baju: '#db2777', label: 'Pengunjung' });
        gambarKarakterRumah(210, yTanah + 46, s.gender || 'cewek', t, { skala: 0.60, jalan: true, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      }
    } else if (A.jenis === 'pesawat') {
      /* Wisata Luar Negeri / Umrah: 3 Tahap Realistis (Bandara/PLBN → Pesawat di Atas Awan → Negara Tujuan!) */
      var dest = A.dest || 'sg';
      var darat = dest === 'kuching';
      if (u < 0.30) {
        /* Tahap 1: Terminal Bandara Internasional / PLBN Perbatasan */
        kotak(0, 0, W, yTanah - 40, '#bae6fd'); kotak(0, yTanah - 40, W, H - yTanah + 40, '#e2e8f0');
        kotak(0, yTanah - 180, W, 120, '#38bdf8');
        cx.strokeStyle = '#64748b'; cx.lineWidth = 3;
        for (var gx = 36; gx < W; gx += 60) { cx.beginPath(); cx.moveTo(gx, yTanah - 180); cx.lineTo(gx, yTanah - 60); cx.stroke(); }
        kotakBulat(44, yTanah - 216, 272, 28, 6, '#0f172a');
        cx.font = '800 11.5px "Baloo 2", sans-serif'; cx.fillStyle = '#facc15'; cx.textAlign = 'center';
        cx.fillText(darat ? '🛂 PLBN ENTIKONG / ARUK · KALBAR – SARAWAK' : '🛫 TERMINAL KEBERANGKATAN · GATE A2', W / 2, yTanah - 198);
        if (!darat) {
          /* Pesawat parkir di luar kaca bandara */
          kotakBulat(160, yTanah - 115, 140, 22, 11, '#ffffff');
          cx.fillStyle = '#0284c7'; cx.beginPath(); cx.moveTo(166, yTanah - 115); cx.lineTo(150, yTanah - 144); cx.lineTo(182, yTanah - 115); cx.closePath(); cx.fill();
        }
        gambarKarakterRumah(136 + u * 180, yTanah + 34, s.gender || 'cewek', t, { skala: 0.60, jalan: true, baju: bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
        kotakBulat(162 + u * 180, yTanah + 12, 18, 24, 4, '#2563eb'); /* koper roda */
        sub = darat ? 'Pemeriksaan Paspor Imigrasi PLBN...' : 'Boarding pesawat di Bandara Internasional...';
      } else if (u < 0.68) {
        /* Tahap 2: Terbang di Atas Awan dengan Pesawat / Jalan Raya Borneo */
        var grFly = cx.createLinearGradient(0, 0, 0, H);
        grFly.addColorStop(0, '#0284c7'); grFly.addColorStop(0.6, '#7dd3fc'); grFly.addColorStop(1, '#e0f2fe');
        cx.fillStyle = grFly; cx.fillRect(0, 0, W, H);
        /* Awan bergerak cepat dari kanan ke kiri */
        for (var aw = 0; aw < 7; aw++) {
          var ax = W + 80 - (((t * 0.14 + aw * 95) % (W + 160)));
          var ay = 260 + (aw % 4) * 58;
          bulat(ax, ay, 28, 'rgba(255,255,255,.92)'); bulat(ax + 24, ay - 6, 32, 'rgba(255,255,255,.95)'); bulat(ax + 50, ay + 2, 24, 'rgba(255,255,255,.9)');
        }
        if (darat) {
          kotak(0, yTanah, W, H - yTanah, '#334155');
          var gmK = (t * 0.35) % 60; cx.fillStyle = '#fde047'; for (var xk = -60; xk < W + 60; xk += 60) cx.fillRect(xk - gmK, yTanah + 46, 30, 4);
          gambarMobil(W * 0.48, yTanah + 36, (s.mobil && s.mobil.bentuk) || 'mpv', (s.mobil && s.mobil.id) || 'avanza', false, t * 0.02, 0, false, { warnaCat: s.mobil && s.mobil.warnaCat, kotor: (s.mobil && s.mobil.kotor) || 0, jenisKotor: (s.mobil && s.mobil.jenisKotor) || '', adaSupir: true, baju: bajuP, tampilan: tpP, gender: s.gender, usia: s.usiaPemain });
          sub = 'Menyusuri jalan lintas negara menuju Kuching, Sarawak...';
        } else {
          /* Pesawat jet komersial terbang meluncur halus */
          var yp = H * 0.44 + Math.sin(t / 420) * 8;
          /* Contrail putih */
          cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 5;
          cx.beginPath(); cx.moveTo(0, yp + 6); cx.lineTo(130, yp + 4); cx.stroke();
          /* Sayap & badan pesawat */
          cx.fillStyle = '#cbd5e1'; cx.beginPath(); cx.moveTo(155, yp - 4); cx.lineTo(130, yp - 42); cx.lineTo(160, yp - 42); cx.lineTo(192, yp - 4); cx.closePath(); cx.fill();
          kotakBulat(118, yp - 14, 152, 26, 13, '#ffffff');
          cx.fillStyle = '#0284c7'; cx.beginPath(); cx.moveTo(126, yp - 14); cx.lineTo(106, yp - 48); cx.lineTo(146, yp - 14); cx.closePath(); cx.fill();
          kotak(138, yp - 4, 114, 5, '#0284c7');
          for (var jn = 0; jn < 9; jn++) bulat(148 + jn * 11, yp - 7, 2.2, '#38bdf8');
          cx.fillStyle = '#94a3b8'; cx.beginPath(); cx.moveTo(165, yp + 6); cx.lineTo(142, yp + 46); cx.lineTo(172, yp + 46); cx.lineTo(200, yp + 6); cx.closePath(); cx.fill();
          sub = '✈️ Di dalam pesawat melintasi awan (35.000 kaki)...';
        }
      } else {
        /* Tahap 3: Tiba di Negara Tujuan! */
        gambarLangit(660, t, s);
        kotak(0, yTanah, W, H - yTanah, dest === 'umrah' ? '#f8fafc' : '#cbd5e1');
        if (dest === 'umrah') {
          /* Masjidil Haram & Ka'bah */
          kotak(36, yTanah - 150, 26, 150, '#e7e5e4'); kotak(W - 62, yTanah - 150, 26, 150, '#e7e5e4');
          kotak(W / 2 - 42, yTanah - 94, 84, 94, '#111827');
          kotak(W / 2 - 42, yTanah - 74, 84, 10, '#eab308'); /* Kiswah emas */
          sub = '🕋 Beribadah khusyuk di depan Ka\'bah, Masjidil Haram!';
        } else if (dest === 'jepang') {
          /* Gunung Fuji, Sakura & Gerbang Torii */
          cx.fillStyle = '#64748b'; cx.beginPath(); cx.moveTo(30, yTanah); cx.lineTo(180, yTanah - 165); cx.lineTo(330, yTanah); cx.closePath(); cx.fill();
          cx.fillStyle = '#ffffff'; cx.beginPath(); cx.moveTo(138, yTanah - 118); cx.lineTo(180, yTanah - 165); cx.lineTo(222, yTanah - 118); cx.closePath(); cx.fill();
          kotak(126, yTanah - 86, 10, 86, '#dc2626'); kotak(224, yTanah - 86, 10, 86, '#dc2626');
          kotak(110, yTanah - 94, 140, 10, '#dc2626'); kotak(120, yTanah - 74, 120, 7, '#dc2626');
          for (var sk = 0; sk < 14; sk++) bulat((sk * 31 + t * 0.04) % W, (sk * 27 + t * 0.03) % yTanah, 3, '#fbcfe8');
          sub = '🇯🇵 Tiba di Jepang! Menikmati Sakura & Gunung Fuji!';
        } else if (dest === 'sg') {
          /* Marina Bay Sands & Merlion */
          kotak(72, yTanah - 150, 34, 150, '#475569'); kotak(122, yTanah - 150, 34, 150, '#475569'); kotak(172, yTanah - 150, 34, 150, '#475569');
          kotakBulat(58, yTanah - 162, 166, 14, 7, '#0ea5e9');
          kotak(0, yTanah - 18, W, 24, '#38bdf8');
          sub = '🇸🇬 Tiba di Marina Bay & Merlion Park, Singapura!';
        } else {
          /* Kuching Waterfront & Sungai Sarawak */
          kotak(0, yTanah - 24, W, 32, '#0ea5e9');
          cx.strokeStyle = '#f59e0b'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(40, yTanah - 24); cx.quadraticCurveTo(180, yTanah - 104, 320, yTanah - 24); cx.stroke();
          sub = '🇲🇾 Tiba di Kuching Waterfront, Sarawak Malaysia!';
        }
        gambarKarakterRumah(W / 2, yTanah + 52, s.gender || 'cewek', t, { skala: 0.62, baju: dest === 'umrah' ? '#ffffff' : bajuP, tampilan: tpP, label: s.namaPemain || 'Kamu' });
      }
    } else if (A.jenis === 'mandi') {
      /* P84 (Fase C): Animasi Mandi (Centong / Shower / Bathtub) dgn avatar asli & sensor blur ala The Sims */
      var tipeM = A.subTipe || 'centong';
      var kulitM = tpP.kulitHex || '#fdeee4', bayangM = tpP.kulitBayang || '#ead0bd';
      var grKm = cx.createLinearGradient(0, 0, 0, yTanah);
      grKm.addColorStop(0, tipeM === 'bathtub' ? '#e0f2fe' : '#f0fdfa');
      grKm.addColorStop(1, tipeM === 'bathtub' ? '#bae6fd' : '#ccfbf1');
      cx.fillStyle = grKm; cx.fillRect(0, 0, W, yTanah);
      /* Pola keramik dinding kamar mandi HD */
      cx.strokeStyle = 'rgba(15,118,110,.14)'; cx.lineWidth = 1;
      for (var kx = 0; kx < W; kx += 30) { cx.beginPath(); cx.moveTo(kx, 225); cx.lineTo(kx, yTanah); cx.stroke(); }
      for (var ky = 230; ky < yTanah; ky += 26) { cx.beginPath(); cx.moveTo(0, ky); cx.lineTo(W, ky); cx.stroke(); }
      /* Lantai keramik basah */
      var grLt = cx.createLinearGradient(0, yTanah, 0, H);
      grLt.addColorStop(0, '#99f6e4'); grLt.addColorStop(1, '#5eead4');
      cx.fillStyle = grLt; cx.fillRect(0, yTanah, W, H - yTanah);
      /* Rak sabun & cermin kamar mandi */
      kotakBulat(26, yTanah - 148, 56, 72, 10, '#e0f2fe');
      cx.strokeStyle = '#94a3b8'; cx.lineWidth = 2.5; cx.strokeRect(26, yTanah - 148, 56, 72);
      kotakBulat(276, yTanah - 110, 56, 10, 4, '#ffffff');
      kotakBulat(284, yTanah - 130, 12, 20, 4, '#ec4899');
      kotakBulat(302, yTanah - 126, 12, 16, 4, '#0ea5e9');

      var goy = Math.sin(t / 320) * 2.5;
      /* P273: Saat mandi, rambut diikat/di-clip di belakang bahu agar TIDAK pernah menutupi seluruh tubuh! */
      var tpMandi = Object.assign({}, tpP, { hijab: false });
      if (tipeM === 'bathtub') {
        /* Bathtub mewah berbusa + avatar berendam: gambar bahu dulu, lalu kepala di-clip rapi di atas dada agar rambut tidak menutupi tubuh */
        kotakBulat(126, yTanah - 24, 54, 24, 10, kulitM); /* dada atas / bahu */
        cx.save();
        cx.beginPath(); cx.rect(92, yTanah - 110, 120, 88); cx.clip();
        gambarKepalaPotret(152, yTanah - 48 + goy * 0.5, 21, s.gender || 'cewek', tpMandi, { tanpaLeher: false, baju: kulitM });
        cx.restore();
        /* P278: Tanpa kotak blur — busa sabun tebal & lembut menutupi permukaan bathtub secara natural */
        /* Bathtub porselen */
        kotakBulat(64, yTanah - 16, 232, 74, 28, '#ffffff');
        cx.strokeStyle = '#cbd5e1'; cx.lineWidth = 2.5; cx.strokeRect(70, yTanah - 12, 220, 62);
        /* Busa sabun gelembung mengapung tebal & natural */
        for (var bs = 0; bs < 16; bs++) {
          var bx = 80 + bs * 13, by = yTanah - 18 + Math.sin(t / 450 + bs) * 3;
          bulat(bx, by, 11 + (bs % 3) * 3.5, 'rgba(255,255,255,.96)');
        }
        /* Uap hangat naik */
        for (var up = 0; up < 5; up++) {
          var uy = yTanah - 40 - ((t * 0.03 + up * 28) % 90);
          bulat(100 + up * 42 + Math.sin(t / 400 + up) * 8, uy, 11, 'rgba(255,255,255,.22)');
        }
      } else {
        /* P278: Tanpa kotak blur — avatar berdiri bersih dengan handuk mandi rapi & busa sabun natural */
        var cxP = W / 2, yKakiM = yTanah + 62;
        /* Kaki sampai paha atas (terlihat jelas) */
        kotakBulat(cxP - 17, yKakiM - 56, 13, 56, 6, kulitM);
        kotakBulat(cxP + 4, yKakiM - 56, 13, 56, 6, kulitM);
        /* Lengan bergerak menyiram/membilas */
        var ayunTgn = Math.sin(t / 240) * 10;
        cx.strokeStyle = kulitM; cx.lineWidth = 9; cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(cxP - 20, yKakiM - 102); cx.lineTo(cxP - 32, yKakiM - 74 + ayunTgn * 0.4); cx.stroke();
        cx.beginPath(); cx.moveTo(cxP + 20, yKakiM - 102); cx.lineTo(cxP + 36, yKakiM - 84 - ayunTgn); cx.stroke();
        /* Bahu & dada atas (terlihat jelas) */
        kotakBulat(cxP - 22, yKakiM - 112, 44, 24, 10, kulitM);
        /* Handuk mandi lembut warna pastel/putih melilit rapi (gantikan kotak blur!) */
        var wrnHanduk = (s.gender === 'cewek') ? '#f9a8d4' : '#38bdf8';
        kotakBulat(cxP - 23, yKakiM - 98, 46, 52, 8, wrnHanduk);
        kotak(cxP - 23, yKakiM - 95, 46, 4, 'rgba(255,255,255,0.55)');
        /* Busa sabun segar di bahu & sekitar */
        bulat(cxP - 16, yKakiM - 106, 6, 'rgba(255,255,255,0.88)');
        bulat(cxP + 15, yKakiM - 104, 5.5, 'rgba(255,255,255,0.88)');
        /* Kepala avatar asli (di-clip tepat di batas bahu agar rambut panjang tidak menutupi badan) */
        cx.save();
        cx.beginPath(); cx.rect(cxP - 44, yKakiM - 195, 88, 86); cx.clip();
        gambarKepalaPotret(cxP, yKakiM - 134 + goy * 0.4, 20, s.gender || 'cewek', tpMandi, { tanpaLeher: false, baju: kulitM });
        cx.restore();

        if (tipeM === 'shower') {
          /* Shower modern + pancuran air berkilau */
          kotak(cxP - 4, yTanah - 176, 8, 22, '#64748b');
          kotakBulat(cxP - 22, yTanah - 156, 44, 10, 5, '#cbd5e1');
          cx.strokeStyle = 'rgba(56,189,248,.72)'; cx.lineWidth = 1.8;
          for (var dr = 0; dr < 16; dr++) {
            var dx = cxP - 22 + (dr % 8) * 6.5;
            var dy = yTanah - 144 + ((t * 0.28 + dr * 22) % 195);
            cx.beginPath(); cx.moveTo(dx, dy); cx.lineTo(dx, dy + 11); cx.stroke();
          }
        } else {
          /* Bak mandi keramik + gayung/centong menyiram air */
          kotakBulat(246, yTanah - 14, 92, 74, 8, '#0f766e');
          kotakBulat(254, yTanah - 8, 76, 22, 4, '#38bdf8');
          var gyX = cxP + 36, gyY = yKakiM - 96 - ayunTgn;
          kotakBulat(gyX - 10, gyY - 8, 20, 14, 5, '#ef4444');
          kotak(gyX + 8, gyY - 3, 14, 4, '#dc2626');
          for (var cp = 0; cp < 7; cp++) {
            var cpx = cxP - 18 + cp * 6, cpy = yKakiM - 115 + ((t * 0.22 + cp * 18) % 95);
            bulat(cpx, cpy, 2.5, 'rgba(56,189,248,.8)');
          }
        }
      }
    } else if (A.jenis === 'wc') {
      /* P84 (Fase C): Animasi Buang Air (WC Duduk / WC Jongkok) dgn avatar asli & blur bagian vital saja */
      var tipeW = A.subTipe || 'jongkok';
      var kulitW = tpP.kulitHex || '#fdeee4';
      var grWc = cx.createLinearGradient(0, 0, 0, yTanah);
      grWc.addColorStop(0, '#f8fafc'); grWc.addColorStop(1, '#e2e8f0');
      cx.fillStyle = grWc; cx.fillRect(0, 0, W, yTanah);
      cx.strokeStyle = 'rgba(100,116,139,.14)'; cx.lineWidth = 1;
      for (var wx = 0; wx < W; wx += 32) { cx.beginPath(); cx.moveTo(wx, 225); cx.lineTo(wx, yTanah); cx.stroke(); }
      for (var wy = 230; wy < yTanah; wy += 28) { cx.beginPath(); cx.moveTo(0, wy); cx.lineTo(W, wy); cx.stroke(); }
      kotak(0, yTanah, W, H - yTanah, '#cbd5e1');

      var cxW = W / 2, yBaseW = yTanah + 58;
      if (tipeW === 'duduk') {
        /* Kloset duduk porselen modern + tangki flush */
        kotakBulat(cxW - 38, yBaseW - 92, 24, 56, 6, '#ffffff');
        kotakBulat(cxW - 34, yBaseW - 44, 62, 44, 12, '#ffffff');
        cx.strokeStyle = '#94a3b8'; cx.lineWidth = 2; cx.strokeRect(cxW - 38, yBaseW - 92, 24, 56);
        /* P278: Tanpa kotak blur — avatar duduk rapi memakai atasan & celana + pegang HP santai */
        kotakBulat(cxW - 14, yBaseW - 98, 36, 46, 10, bajuP);
        kotakBulat(cxW - 12, yBaseW - 56, 34, 22, 7, '#334155');
        kotakBulat(cxW + 8, yBaseW - 50, 14, 50, 6, kulitW);
        /* Tangan pegang HP saat di WC duduk */
        cx.strokeStyle = kulitW; cx.lineWidth = 6; cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(cxW + 10, yBaseW - 84); cx.lineTo(cxW + 30, yBaseW - 70); cx.stroke();
        kotakBulat(cxW + 28, yBaseW - 82, 10, 16, 2, '#1e293b');
        kotak(cxW + 30, yBaseW - 80, 6, 12, '#38bdf8');
        gambarKepalaPotret(cxW + 4, yBaseW - 118 + Math.sin(t / 600) * 1.2, 20, s.gender || 'cewek', tpP, { tanpaLeher: false, baju: bajuP });
      } else {
        /* Kloset jongkok keramik Indonesia + bak air */
        kotakBulat(250, yTanah - 10, 86, 68, 8, '#0284c7');
        kotakBulat(258, yTanah - 4, 70, 18, 4, '#7dd3fc');
        kotakBulat(cxW - 32, yBaseW - 12, 64, 16, 6, '#ffffff');
        /* P278: Tanpa kotak blur — avatar jongkok natural memakai atasan & bawahan rapi */
        kotakBulat(cxW - 18, yBaseW - 76, 36, 42, 10, bajuP);
        kotakBulat(cxW - 16, yBaseW - 40, 32, 18, 6, '#334155');
        kotakBulat(cxW - 24, yBaseW - 34, 14, 32, 6, kulitW);
        kotakBulat(cxW + 10, yBaseW - 34, 14, 32, 6, kulitW);
        gambarKepalaPotret(cxW, yBaseW - 96 + Math.sin(t / 550) * 1.2, 20, s.gender || 'cewek', tpP, { tanpaLeher: false, baju: bajuP });
      }
    } else if (A.jenis === 'onlyfans') {
      /* P257 (Poin 10): Studio Kreator OnlyFans 4K Neon — Ring Light, Kamera DSLR REC, Efek Privasi Wajah (Blur/Topeng/Tanpa Wajah/Full), Solo atau Partner! */
      var privO = A.subTipe || 'topeng';
      var grOf = cx.createLinearGradient(0, 0, 0, yTanah);
      grOf.addColorStop(0, '#140c29'); grOf.addColorStop(0.65, '#3b0764'); grOf.addColorStop(1, '#500724');
      cx.fillStyle = grOf; cx.fillRect(0, 0, W, yTanah);
      /* Lantai studio karpet gelap mewah + refleksi neon */
      var grFlO = cx.createLinearGradient(0, yTanah, 0, H);
      grFlO.addColorStop(0, '#1e1b4b'); grFlO.addColorStop(1, '#09090b');
      cx.fillStyle = grFlO; cx.fillRect(0, yTanah, W, H - yTanah);
      /* Strip LED neon pink & cyan di dinding studio */
      cx.save();
      cx.strokeStyle = 'rgba(236,72,153,0.75)'; cx.lineWidth = 4;
      cx.beginPath(); cx.moveTo(22, yTanah - 185); cx.lineTo(W - 22, yTanah - 185); cx.stroke();
      cx.strokeStyle = 'rgba(56,189,248,0.65)'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(30, yTanah - 12); cx.lineTo(W - 30, yTanah - 12); cx.stroke();
      /* Backdrop bokeh lampu studio */
      for (var bk = 0; bk < 12; bk++) {
        var bkx = 28 + ((bk * 31) % (W - 56)), bky = yTanah - 165 + ((bk * 27) % 130);
        bulat(bkx, bky, 8 + (bk % 3) * 4, bk % 2 ? 'rgba(236,72,153,0.16)' : 'rgba(56,189,248,0.15)');
      }
      cx.restore();
      /* Tempat tidur / sofa studio beludru mewah */
      kotakBulat(72, yTanah - 18, 216, 62, 16, '#881337');
      kotakBulat(82, yTanah - 8, 196, 42, 12, '#be185d');
      kotakBulat(92, yTanah - 24, 46, 22, 8, '#f472b6');
      kotakBulat(222, yTanah - 24, 46, 22, 8, '#f472b6');
      /* Avatar pemain (dan partner bila kolab/pasangan) */
      var adaPt = !!A.pasanganNama;
      var pxOf = adaPt ? W * 0.40 : W * 0.50;
      var bobOf = Math.sin(t / 340) * 3.5;
      gambarKarakterAnime(cx, pxOf, yTanah + 62 + bobOf, s.gender || 'cewek', t, { skala: 1.05, diRumah: true, tampilan: tpP, usia: s.usiaPemain, baju: '#db2777' });
      if (adaPt) {
        gambarKarakterAnime(cx, W * 0.62, yTanah + 62 - bobOf * 0.8, A.pasanganGender || (s.gender === 'cowok' ? 'cewek' : 'cowok'), t, { skala: 1.05, diRumah: true, tampilan: A.pasanganTampilan || tampilanDariNama(A.pasanganNama, A.pasanganGender || 'cewek', false), baju: '#7c3aed' });
      }
      /* Efek Privasi Wajah tepat di posisi kepala avatar */
      var hxOf = pxOf, hyOf = yTanah - 28 + bobOf;
      if (privO === 'tutup_wajah') {
        gambarSensorSims(hxOf - 18, hyOf - 18, 36, 32, t);
      } else if (privO === 'topeng') {
        cx.save();
        cx.fillStyle = '#0f172a'; cx.strokeStyle = '#facc15'; cx.lineWidth = 1.4;
        cx.beginPath(); cx.ellipse(hxOf, hyOf - 2, 14, 6.2, 0, 0, Math.PI * 2); cx.fill(); cx.stroke();
        cx.fillStyle = '#f8fafc'; cx.beginPath(); cx.ellipse(hxOf - 5.5, hyOf - 2, 3.2, 1.8, 0, 0, Math.PI * 2); cx.ellipse(hxOf + 5.5, hyOf - 2, 3.2, 1.8, 0, 0, Math.PI * 2); cx.fill();
        cx.restore();
      } else if (privO === 'tanpa_wajah') {
        kotakBulat(hxOf - 22, hyOf - 26, 44, 34, 8, 'rgba(15,23,42,0.88)');
        cx.fillStyle = '#38bdf8'; cx.font = '800 9px system-ui, sans-serif'; cx.textAlign = 'center';
        cx.fillText('NO FACE', hxOf, hyOf - 7);
      }
      /* Ring Light LED bersinar di kanan + Tripod Kamera 4K REC di kiri */
      cx.save();
      cx.strokeStyle = '#94a3b8'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(306, yTanah - 78); cx.lineTo(306, yTanah + 68); cx.moveTo(306, yTanah + 46); cx.lineTo(290, yTanah + 78); cx.moveTo(306, yTanah + 46); cx.lineTo(322, yTanah + 78); cx.stroke();
      cx.strokeStyle = 'rgba(244,114,182,0.55)'; cx.lineWidth = 8;
      cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
      cx.strokeStyle = '#ffffff'; cx.lineWidth = 4;
      cx.beginPath(); cx.arc(306, yTanah - 102, 22, 0, Math.PI * 2); cx.stroke();
      cx.shadowBlur = 0;
      /* Kamera DSLR di tripod kiri */
      cx.strokeStyle = '#64748b'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(54, yTanah - 48); cx.lineTo(54, yTanah + 68); cx.moveTo(54, yTanah + 46); cx.lineTo(38, yTanah + 78); cx.moveTo(54, yTanah + 46); cx.lineTo(70, yTanah + 78); cx.stroke();
      kotakBulat(34, yTanah - 70, 40, 26, 5, '#0f172a');
      bulat(62, yTanah - 57, 9, '#334155'); bulat(62, yTanah - 57, 5, '#38bdf8');
      if (Math.floor(t / 450) % 2 === 0) {
        bulat(42, yTanah - 62, 3.2, '#ef4444');
        cx.fillStyle = '#ef4444'; cx.font = '800 9px system-ui, sans-serif'; cx.textAlign = 'left';
        cx.fillText('REC 4K', 26, yTanah - 78);
      }
      /* Floating love / dolar tips penonton */
      for (var ht = 0; ht < 6; ht++) {
        var hty = yTanah + 25 - ((t * 0.055 + ht * 32) % 165);
        var htx = 110 + ht * 28 + Math.sin(t / 300 + ht) * 10;
        cx.font = '700 13px system-ui, sans-serif'; cx.textAlign = 'center';
        cx.fillStyle = ht % 2 ? 'rgba(244,114,182,0.85)' : 'rgba(56,189,248,0.85)';
        cx.fillText(ht % 3 === 0 ? '💵' : '❤️', htx, hty);
      }
      cx.restore();
    }

    /* Banner judul & progres bar di atas adegan */
    var adaZoom = !!_aktZoom; lepasZoomAkt();
    var yJd = adaZoom ? 114 : 128, xBr = adaZoom ? W / 2 - 120 : 60; /* P446: di bawah baris chip HUD agar judul tidak tertutup */
    if (adaZoom) kotakBulat(W / 2 - 210, yJd - 15, 420, sub ? 64 : 44, 14, 'rgba(15,23,42,.42)'); /* latar judul agar tidak bertumpuk papan nama adegan */
    teksTengah(judul, yJd, 16.5);
    if (sub) teksTengah(sub, yJd + 21, 12.2);
    kotakBulat(xBr, yJd + 36, 240, 8, 4, 'rgba(15,23,42,.48)');
    kotakBulat(xBr, yJd + 36, Math.max(8, 240 * u), 8, 4, A.jenis === 'spbu' ? '#ef4444' : (A.jenis === 'mandi' || A.jenis === 'wc') ? '#0ea5e9' : A.jenis === 'ibadah' ? '#10b981' : A.jenis === 'pesawat' ? '#38bdf8' : '#f59e0b');
  }
  /* adegan kerja kantoran live (waktu bergerak cepat 24x dari jam masuk s/d 17.00) */
  /* P188: halaman gudang ekspedisi (atau titik bongkar tujuan): bangunan gudang, pikap bos terparkir, pemain, dan kuli bongkar muat */
  /* P217: kamar penginapan dinas: interior kamar kos AC polos (tanpa perabot rumah pemain), tamu bila ada */
  function gambarKamarInap(s, t, G) {
    var tm = G.kamar.tamu, s2 = {}, k;
    for (k in s) s2[k] = s[k];
    s2.hunianId = 'kos_ac'; s2.rumah = null; s2.barang = {}; s2.padam = false; s2.dekorasiAcara = null; s2.acNyala = true;
    s2.keluargaRumah = tm ? [{ id: tm.id, nama: tm.nama, peran: tm.peran || 'teman', gender: tm.gender || 'cewek', pasangan: false, adalahTamu: true, hamil: false, usia: tm.usia || 24, tampilan: tm.tampilan || null }] : [];
    gambarInteriorHunian(s2, t);
    teksTengah('🛏️ ' + G.nama + ' · Kamar ' + G.kamar.nomor, 178, 15);
    teksTengah(G.sub || '', 200, 12);
  }
  function gambarGudang(s, t) {
    var G = s.gudang, m = s.menit % 1440, gp = gelap(m), tanah = H - 345, bj = s.warnaBaju || '#ea580c';
    if (G.kamar) { gambarKamarInap(s, t, G); return; }
    gambarLangit(m, t, s);
    /* pepohonan jauh */
    [[30, 34], [96, 26], [262, 30], [330, 36]].forEach(function (p) { kotak(p[0] - 3, tanah - 214 - p[1] * 0.2, 6, 30, '#6b4f2a'); bulat(p[0], tanah - 218 - p[1] * 0.5, p[1], '#3f7d3a'); });
    /* bangunan gudang */
    var gx = 12, gw = W - 24, gy = tanah - 196, TR = !!(G.truk || G.bus), MD = G.mode;
    var warnaDinding = MD === 'sa' ? '#fde68a' : MD === 'inap' ? '#bbf7d0' : MD === 'pos' ? '#e5e7eb' : MD === 'spbu' ? '#fee2e2' : MD === 'cuci' ? '#e0f2fe' : MD === 'terminal' ? '#dbeafe' : MD === 'rm' ? '#fef3c7' : '#cfd6de';
    var warnaPapan = MD === 'sa' ? '#1d4ed8' : MD === 'inap' ? '#15803d' : MD === 'pos' ? '#b91c1c' : MD === 'spbu' ? '#dc2626' : MD === 'cuci' ? '#0284c7' : MD === 'terminal' ? '#1e40af' : MD === 'rm' ? '#b45309' : '#ea580c';
    kotak(gx, gy, gw, 196, warnaDinding);
    cx.strokeStyle = 'rgba(100,116,139,.35)'; cx.lineWidth = 1;
    for (var rx = gx + 8; rx < gx + gw; rx += 12) { cx.beginPath(); cx.moveTo(rx, gy + 16); cx.lineTo(rx, tanah); cx.stroke(); }
    kotak(gx - 4, gy - 12, gw + 8, 16, '#475569');
    kotakBulat(gx + 34, gy + 14, gw - 68, 30, 5, warnaPapan);
    cx.fillStyle = '#fff'; cx.font = '700 15px system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    var papan = MD === 'pos' ? String(G.nama).toUpperCase() + ' · ' + String(G.label || '').toUpperCase() : MD === 'spbu' ? 'PERTAMINA · ' + String(G.nama).toUpperCase() : MD === 'cuci' ? 'DOORSMEER · ' + String(G.nama).toUpperCase() : MD === 'terminal' ? '🚌 ' + String(G.nama).toUpperCase() : MD === 'rm' ? '🍽️ ' + String(G.nama).toUpperCase() : MD === 'sa' ? String(G.nama).toUpperCase() : MD === 'inap' ? String(G.nama).toUpperCase() : G.mode === 'gudang' ? 'EKSPEDISI ' + String(G.nama).replace(/^Kab\. |^Kota /, '').toUpperCase() : 'GUDANG PENERIMA';
    cx.font = '700 ' + (papan.length > 26 ? 12 : 15) + 'px system-ui, sans-serif';
    cx.fillText(papan, W / 2, gy + 29);
    cx.textAlign = 'left'; cx.textBaseline = 'alphabetic';
    /* pintu rolling, isi gudang, jendela kantor */
    var dx = gx + 22, dw = 168, dh = 126;
    kotak(dx - 4, tanah - dh - 4, dw + 8, dh + 4, '#64748b');
    kotak(dx, tanah - dh, dw, dh, '#1f2937');
    for (var pk = 0; pk < 4; pk++) { var px0 = dx + 10 + pk * 38; kotak(px0, tanah - 30, 32, 30, '#a16207'); kotak(px0 + 3, tanah - 54, 26, 24, '#b45309'); if (pk % 2 === 0) kotak(px0 + 6, tanah - 76, 20, 22, '#c2873c'); }
    for (var gr = 0; gr < 3; gr++) kotak(dx, tanah - dh + gr * 7, dw, 5, '#9ca3af');
    kotak(gx + 222, tanah - 100, 92, 48, '#bfdbfe'); kotak(gx + 222, tanah - 100, 92, 4, '#475569'); kotak(gx + 266, tanah - 100, 3, 48, '#475569');
    kotakBulat(gx + 244, tanah - 58, 38, 58, 3, '#475569'); bulat(gx + 276, tanah - 30, 2.4, '#fbbf24');
    /* halaman beton */
    kotak(0, tanah, W, H - tanah, '#a8a29e'); kotak(0, tanah, W, 8, '#78716c');
    cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 1;
    for (var ly = tanah + 40; ly < H; ly += 46) { cx.beginPath(); cx.moveTo(0, ly); cx.lineTo(W, ly); cx.stroke(); }
    for (var yl = 0; yl < W; yl += 44) kotak(yl + 6, tanah + 214, 26, 4, '#facc15');
    /* tumpukan dus di depan dok: berkurang saat memuat, bertambah saat membongkar */
    var A = G.anim, NT = 5, selesaiT = A ? Math.min(NT, Math.floor(A.u * NT)) : 0;
    var nStack = A ? (A.jenis === 'muat' ? NT - selesaiT : A.jenis === 'closing' || A.jenis === 'isi' || A.jenis === 'cuci' || G.bus ? 0 : selesaiT) : (G.bus ? 0 : G.mode === 'gudang' || G.mode === 'pos' ? 3 : G.mode === 'inap' || G.mode === 'spbu' || G.mode === 'cuci' ? 0 : G.mode === 'sa' ? 1 : NT);
    var yC = tanah + 128, xC = W * 0.70, ybs = yC + 8;
    var xSt0 = Math.max(24, xC - 210);
    var slot = [[xSt0, ybs - 26, 40, 26, '#a16207'], [xSt0 + 42, ybs - 22, 32, 22, '#b45309'], [xSt0 + 4, ybs - 50, 34, 24, '#b45309'], [xSt0 + 42, ybs - 44, 28, 22, '#c2873c'], [xSt0 + 20, ybs - 72, 30, 22, '#a16207']];
    var mJ = G.muatJenis || '';
    for (var sl = 0; sl < nStack && sl < slot.length; sl++) {
      var bx = slot[sl];
      if (mJ === 'galon') {
        kotakBulat(bx[0] + 4, bx[1], bx[2] - 8, bx[3], 5, '#38bdf8');
        kotakBulat(bx[0] + bx[2] * 0.34, bx[1] - 4, bx[2] * 0.32, 5, 1.5, '#1d4ed8');
      } else if (mJ === 'drum') {
        kotakBulat(bx[0] + 2, bx[1], bx[2] - 4, bx[3], 3, sl % 2 ? '#1d4ed8' : '#dc2626');
        kotak(bx[0] + 2, bx[1] + bx[3] * 0.45, bx[2] - 4, 2.5, 'rgba(255,255,255,.45)');
      } else {
        kotak(bx[0], bx[1], bx[2], bx[3], mJ === 'semen' ? '#94a3b8' : mJ === 'kayu' ? '#9a5b25' : bx[4]);
        kotak(bx[0], bx[1] + bx[3] * 0.4, bx[2], 3, mJ === 'semen' ? '#dc2626' : 'rgba(255,255,255,.35)');
      }
    }
    /* P257 (Poin 6): Lumpur truk & pikap 100% KONSISTEN di SEMUA adegan (jalan, Sub Agent, POS, SPBU, Pencucian, Inap, Ekspedisi)! */
    var ktrG = G.kotor != null ? G.kotor : ((s.mobil && s.mobil.kotor) || 0);
    var jkG = G.jenisKotor || ((s.mobil && s.mobil.jenisKotor) || '');
    var boxBak = A ? (A.jenis === 'muat' ? selesaiT : NT - selesaiT) : 0;
    var terpal = G.terpal != null ? !!G.terpal : (A ? ((A.jenis === 'muat' && A.u > 0.9 && mJ !== 'pasir' && mJ !== 'kayu' && mJ !== 'galon') || (A.jenis === 'bongkar' && A.u < 0.1 && mJ !== 'pasir' && mJ !== 'kayu' && mJ !== 'galon')) : false);
    cx.fillStyle = 'rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(xC, yC + 8, 92, 9, 0, 0, Math.PI * 2); cx.fill();
    cx.save(); cx.translate(xC, yC); cx.scale(TR ? 1.12 : 1.45, TR ? 1.12 : 1.45);
    if (TR) gambarMobil(0, 0, 'truk', G.unitId, false, 0, gp, false, { adaSupir: false, mangkal: MD !== 'inap', kotor: ktrG, jenisKotor: jkG });
    else gambarMobil(0, 0, 'pikap', G.unitId, false, 0, gp, false, { adaSupir: false, mangkal: true, muatBox: boxBak, muatJenis: mJ, terpal: terpal, kotor: ktrG, jenisKotor: jkG });
    cx.restore();
    if (MD === 'cuci') {
      /* P257 (Poin 7): Semprotan steam bertekanan tinggi + busa salju di Doorsmeer Pencucian Truk */
      cx.save();
      cx.strokeStyle = 'rgba(56,189,248,0.72)'; cx.lineWidth = 2.4;
      for (var sj = 0; sj < 6; sj++) {
        var jx = xC - 85 + sj * 30 + Math.sin(t / 140 + sj) * 8;
        cx.beginPath(); cx.moveTo(jx - 28, yC - 68); cx.lineTo(jx, yC - 16 + (sj % 3) * 10); cx.stroke();
      }
      for (var fb = 0; fb < 14; fb++) {
        var fbx = xC - 74 + fb * 11 + Math.sin(t / 280 + fb) * 3;
        var fby = yC - 26 + Math.cos(t / 220 + fb * 1.4) * 14;
        bulat(fbx, fby, 5 + (fb % 3) * 2.5, 'rgba(255,255,255,0.82)');
      }
      cx.restore();
    }
    /* kernet (2–3 orang) yang mengangkut dus; supir (pemain) hanya mengawasi */
    var kru = G.kru || [], kx0 = Math.max(24, xC - 170), kx1 = xC - 86, tg = G.mode === 'gudang' ? 'gudang' : 'tujuan';
    var tpG = s.tampilan || tampilanDariNama(s.namaPemain || 'Kamu', s.gender || 'cewek', false), gdr = s.gender === 'cowok' ? 'cowok' : 'cewek';
    if (TR) {
      /* P201: truk distributor. Di POS kru gudang yang memuat; di sub agent hanya supir (pemain) yang menurunkan dus; sales dan helper mengurus nota */
      var pekerja = MD === 'pos' && A && (A.jenis === 'muat' || A.jenis === 'bongkar') ? ['Staf Gudang', 'Staf Gudang 2'] : [], kxT = xC - 112;
      pekerja.forEach(function (nm, i) {
        var ph = ((t / 1700) + i / 2) % 1, bawa = ph < 0.5, fr = bawa ? ph * 2 : (ph - 0.5) * 2, keTruk = A.jenis === 'muat';
        var kxn = (bawa === keTruk) ? kx0 + (kxT - kx0) * fr : kxT - (kxT - kx0) * fr, ky = yC + 6 + i * 15, bob = Math.abs(Math.sin(t / 140)) * 2;
        gambarKarakterRumah(kxn, ky, 'cowok', t, { skala: 0.56, jalan: true, baju: '#475569', label: nm });
        if (bawa) { kotak(kxn - 10, ky - 34 - bob, 20, 15, '#b91c1c'); kotak(kxn - 10, ky - 28 - bob, 20, 3, 'rgba(255,255,255,.55)'); }
      });
      kru.forEach(function (nm, i) {
        if (i === 1 && MD === 'sa' && A && A.jenis === 'bongkar') return;
        var gKru = (G.kruGender && G.kruGender[i]) || 'cowok';
        var tpKru = (G.kruTampilan && G.kruTampilan[i]) || null;
        gambarKarakterRumah(26 + i * 40, yC + 62 + i * 6, gKru, t, { skala: 0.54, jalan: false, baju: i ? '#0369a1' : '#be123c', label: String(nm).split(' ')[0], tampilan: tpKru });
      });
      var px = W * 0.46, py = yC + 66, bawaP = false;
      /* P210: di sub agent yang menurunkan dus adalah helper (kru ke-2); supir tetap di kabin */
      var helpBawa = MD === 'sa' && A && A.jenis === 'bongkar', kxH = xC - 106; /* P216: ujung belakang boks Hino di xC-98; helper berhenti tepat di pintu boks, sejajar tanah truk */
      if (helpBawa) { var phH = (t / 1500) % 1; var bH = phH < 0.5, frH = bH ? phH * 2 : (phH - 0.5) * 2, hxn = bH ? kxH - (kxH - kx0) * frH : kx0 + (kxH - kx0) * frH, hy = yC + 6; gambarKarakterRumah(hxn, hy, 'cowok', t, { skala: 0.54, jalan: true, baju: '#0369a1', label: String(kru[1] || 'Helper').split(' ')[0] }); if (bH) { var bobH = Math.abs(Math.sin(t / 140)) * 2, naikH = frH < 0.22 ? (1 - frH / 0.22) * 14 : 0; kotak(hxn - 10, hy - 34 - bobH - naikH, 20, 15, '#b91c1c'); kotak(hxn - 10, hy - 28 - bobH - naikH, 20, 3, 'rgba(255,255,255,.55)'); } }
      gambarKarakterRumah(px, py, gdr, t, { skala: 0.62, jalan: MD === 'sa' && !!A, baju: bj, tampilan: tpG, label: s.namaPemain || 'Kamu' });
      if (bawaP) { var bobP = Math.abs(Math.sin(t / 140)) * 2; kotak(px - 11, py - 40 - bobP, 22, 16, '#b91c1c'); kotak(px - 11, py - 33 - bobP, 22, 3, 'rgba(255,255,255,.55)'); }
      gambarKarakterRumah(W - 30, yC + 58, 'cowok', t, { skala: 0.56, jalan: false, baju: '#0f766e', label: MD === 'pos' ? 'Kepala Gudang' : MD === 'sa' ? 'Pemilik SA' : MD === 'spbu' ? (G.operator || 'Operator') : 'Penjaga' });
      if (MD === 'spbu') { var pxP = xC - 150; kotakBulat(pxP, yC - 52, 26, 58, 4, '#dc2626'); kotak(pxP + 4, yC - 44, 18, 12, '#f8fafc'); cx.strokeStyle = '#111827'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(pxP + 26, yC - 20); cx.quadraticCurveTo(pxP + 50, yC + 6, xC - 60, yC - 6); cx.stroke(); }
      if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.38).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
      var yGTr = yJudulLayar(yC - 86, !!(G.sub));
      teksTengah(MD === 'pos' ? '🏢 ' + G.nama : MD === 'sa' ? '📍 ' + G.nama : MD === 'spbu' ? '⛽ ' + G.nama : MD === 'cuci' ? '🚿 ' + G.nama : '🛏️ ' + G.nama, yGTr, 15);
      teksTengah(G.sub || '', yGTr + 20, 12);
      return;
    }
    function gambarBawaMuat(kx, ky, bob, naik) {
      if (mJ === 'galon') {
        kotakBulat(kx - 8, ky - 36 - bob - naik, 16, 17, 4, '#38bdf8');
        kotak(kx - 4, ky - 39 - bob - naik, 8, 3, '#1d4ed8');
      } else if (mJ === 'drum') {
        kotakBulat(kx - 9, ky - 35 - bob - naik, 18, 16, 3, '#dc2626');
      } else {
        kotak(kx - 10, ky - 35 - bob - naik, 20, 15, mJ === 'semen' ? '#94a3b8' : mJ === 'kayu' ? '#9a5b25' : '#c2873c');
        kotak(kx - 10, ky - 29 - bob - naik, 20, 3, mJ === 'semen' ? '#dc2626' : 'rgba(255,255,255,.45)');
      }
    }
    kru = (kru || []).filter(function (nm) { return nm && String(nm).indexOf('(Muat') !== 0 && String(nm).indexOf('(Bongkar') !== 0; });
    kru.forEach(function (nm, i) {
      var ph = ((t / 1700) + i / Math.max(1, kru.length)) % 1, bawa = ph < 0.5, fr = bawa ? ph * 2 : (ph - 0.5) * 2, menujuBak = !A || A.jenis === 'muat';
      var kxn = !A ? (kx0 + 6 + i * 16) : ((bawa === menujuBak) ? kx0 + (kx1 - kx0) * fr : kx1 - (kx1 - kx0) * fr);
      var ky = yC + 6 + i * 15, bob = Math.abs(Math.sin(t / 140)) * 2;
      gambarKarakterRumah(kxn, ky, 'cowok', t, { skala: 0.56, jalan: !!A, baju: BAJU_KERNET[i % 3], label: String(nm).split(' ')[0] });
      if (A && bawa) gambarBawaMuat(kxn, ky, bob, fr > 0.78 ? (fr - 0.78) / 0.22 * 14 : 0);
    });
    gambarKarakterRumah(30, yC + 56, 'cowok', t, { skala: 0.58, jalan: false, baju: '#0f766e', label: 'Pak Bos' });
    if (!kru.length && A) {
      var phS = (t / 1700) % 1, bawaS = phS < 0.5, frS = bawaS ? phS * 2 : (phS - 0.5) * 2, menujuBakS = A.jenis === 'muat';
      var pxS = (bawaS === menujuBakS) ? kx0 + (kx1 - kx0) * frS : kx1 - (kx1 - kx0) * frS;
      var pyS = yC + 18, bobS = Math.abs(Math.sin(t / 140)) * 2;
      gambarKarakterRumah(pxS, pyS, gdr, t, { skala: 0.60, jalan: true, baju: bj, tampilan: tpG, label: s.namaPemain || 'Kamu' });
      if (bawaS) gambarBawaMuat(pxS, pyS, bobS, frS > 0.78 ? (frS - 0.78) / 0.22 * 14 : 0);
    } else {
      gambarKarakterRumah(W * 0.46, yC + 66, gdr, t, { skala: 0.62, jalan: false, baju: bj, tampilan: tpG, label: s.namaPemain || 'Kamu' });
    }
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.38).toFixed(3) + ')'; cx.fillRect(0, 0, W, H); }
    var yGPk = yJudulLayar(yC - 86, !!(G.sub));
    teksTengah(G.mode === 'gudang' ? '🚚 Gudang Ekspedisi ' + String(G.nama).replace(/^Kab\. |^Kota /, '') : '📍 Titik bongkar ' + String(G.nama).replace(/^Kab\. |^Kota /, ''), yGPk, 15);
    teksTengah(G.sub || '', yGPk + 20, 12);
  }
  function gambarKantor(s, t) {
    var m = s.menit % 1440, K = s.kerjaAnim || { u: 0, kantor: 'Kantor', peran: 'Karyawan', pulang: 17 };
    var lantai = Math.round(H * 0.58);
    /* dinding kantor modern & lantai granit */
    kotak(0, 0, W, lantai, '#e8edf2');
    kotak(0, lantai - 6, W, 6, '#94a3b8');
    kotak(0, lantai, W, H - lantai, '#cfd8e3');
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1;
    for (var uy = lantai + 26; uy < H; uy += 28) { cx.beginPath(); cx.moveTo(0, uy); cx.lineTo(W, uy); cx.stroke(); }
    /* jendela besar gedung perkantoran (langit berubah real-time 08.00 → 17.00!) */
    kotak(32, lantai - 176, 200, 118, '#334155');
    gambarPemandanganJendela('skyline', 36, lantai - 172, 192, 110, m);
    kotak(130, lantai - 176, 4, 118, '#334155');
    /* jam dinding kantor berputar mengikuti waktu nyata */
    bulat(292, lantai - 134, 24, '#ffffff');
    cx.strokeStyle = '#334155'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(292, lantai - 134, 24, 0, Math.PI * 2); cx.stroke();
    var angJam = ((m / 60) % 12) / 12 * Math.PI * 2 - Math.PI / 2;
    var angMnt = (m % 60) / 60 * Math.PI * 2 - Math.PI / 2;
    cx.strokeStyle = '#1e293b'; cx.lineWidth = 2.6; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(292, lantai - 134); cx.lineTo(292 + Math.cos(angJam) * 11, lantai - 134 + Math.sin(angJam) * 11); cx.stroke();
    cx.strokeStyle = '#2563eb'; cx.lineWidth = 1.8;
    cx.beginPath(); cx.moveTo(292, lantai - 134); cx.lineTo(292 + Math.cos(angMnt) * 17, lantai - 134 + Math.sin(angMnt) * 17); cx.stroke();
    bulat(292, lantai - 134, 2.2, '#ef4444');
    /* rak dokumen & tanaman kantor */
    kotakBulat(254, lantai - 86, 86, 86, 4, '#64748b');
    kotak(262, lantai - 76, 70, 16, '#e2e8f0'); kotak(262, lantai - 52, 70, 16, '#cbd5e1'); kotak(262, lantai - 28, 70, 18, '#e2e8f0');
    kotak(266, lantai - 74, 10, 14, '#2563eb'); kotak(279, lantai - 74, 10, 14, '#10b981'); kotak(292, lantai - 74, 10, 14, '#f59e0b');
    /* karakter bekerja di meja kantor memakai pakaian aktif (s.warnaBaju) */
    var tpK = s.tampilan || tampilanDariNama(s.namaPemain || 'Kamu', s.gender || 'cewek', false);
    var bajuK = s.warnaBaju || '#1e293b';
    var ketik = Math.sin(t / 110) * 2;
    kotakBulat(144, lantai - 16, 48, 44, 10, '#1e293b'); /* sandaran kursi kantor */
    kotakBulat(146, lantai + 2, 44, 48, 10, bajuK);
    gambarKepalaPotret(168, lantai - 14 + Math.sin(t / 500) * 1.2, 18, s.gender || 'cewek', tpK, { tanpaLeher: false, baju: bajuK });
    /* meja kerja, monitor PC & cangkir kopi */
    kotakBulat(64, lantai + 26, 232, 14, 4, '#8d6e63');
    kotak(74, lantai + 40, 10, 62, '#5d4037'); kotak(276, lantai + 40, 10, 62, '#5d4037');
    kotakBulat(118, lantai - 22, 72, 44, 4, '#0f172a');
    kotak(122, lantai - 18, 64, 36, '#1e3a8a');
    for (var ln = 0; ln < 4; ln++) kotak(128, lantai - 12 + ln * 7, 26 + ((ln * 17 + Math.floor(t / 240)) % 28), 3.2, ln % 2 ? '#38bdf8' : '#a7f3d0');
    kotak(150, lantai + 22, 8, 6, '#334155'); kotakBulat(138, lantai + 25, 32, 4, 2, '#334155');
    kotakBulat(198, lantai + 18 + ketik * 0.4, 34, 8, 2, '#334155'); /* keyboard */
    kotakBulat(246, lantai + 12, 14, 14, 3, '#f8fafc'); /* cangkir kopi kantor */
    pencahayaanRuangan(m, false, t);
    /* overlay progres kerja */
    var jjK = ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + Math.floor(m % 60)).slice(-2);
    teksTengah('🏢 ' + (K.kantor || 'Kantor'), 176, 17);
    teksTengah((K.peran || 'Bekerja') + ' · ' + jjK + ' → ' + (K.pulang || 17) + '.00', 200, 12.5);
    kotakBulat(60, 218, 240, 8, 4, 'rgba(15,23,42,.45)');
    kotakBulat(60, 218, Math.max(8, 240 * Math.min(1, K.u || 0)), 8, 4, '#38bdf8');
  }
  var kotakKedai = null, kotakBarista = null, tAkhir = 0;
  /* s: { menit, buka (bool), kecepatan } */
  /* suasana Ramadan: bulan sabit, bintang, lentera bergoyang di tali */
  function hiasRamadan(s, t) {
    cx.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0);
    var m = s.menit % 1440, malam = gelap(m) > 0.35, a = malam ? 1 : 0.55;
    cx.save(); cx.globalAlpha = a;
    /* bulan sabit */
    cx.fillStyle = '#ffe9a6'; cx.beginPath(); cx.arc(318, 214, 15, 0, Math.PI * 2); cx.fill();
    cx.globalCompositeOperation = 'destination-out'; cx.beginPath(); cx.arc(325, 209, 13, 0, Math.PI * 2); cx.fill(); cx.globalCompositeOperation = 'source-over';
    for (var i = 0; i < 5; i++) { cx.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(t / 600 + i * 1.7))); cx.fillStyle = '#fff6c8'; cx.beginPath(); cx.arc(268 + i * 15, 204 + (i % 2) * 14, 1.8, 0, 7); cx.fill(); }
    cx.globalAlpha = 1;
    /* tali lentera */
    cx.strokeStyle = 'rgba(80,50,20,.55)'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(0, 196); cx.quadraticCurveTo(W / 2, 214, W, 196); cx.stroke();
    var warna = ['#e8433f', '#f2a516', '#1f8a80', '#e8433f', '#f2a516', '#1f8a80', '#e8433f'];
    for (var j = 0; j < 7; j++) {
      var x = 26 + j * 51, yT = 196 + Math.sin((x / W) * Math.PI) * 9, sw = Math.sin(t / 700 + j) * 4;
      cx.strokeStyle = 'rgba(80,50,20,.6)'; cx.beginPath(); cx.moveTo(x, yT); cx.lineTo(x + sw, yT + 14); cx.stroke();
      cx.fillStyle = warna[j]; cx.beginPath(); cx.moveTo(x + sw - 6, yT + 18); cx.lineTo(x + sw, yT + 12); cx.lineTo(x + sw + 6, yT + 18); cx.lineTo(x + sw + 5, yT + 30); cx.lineTo(x + sw - 5, yT + 30); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,240,170,' + (0.55 + 0.35 * Math.sin(t / 260 + j * 2)).toFixed(2) + ')'; cx.fillRect(x + sw - 2, yT + 19, 4, 8);
      if (malam) { var gr = cx.createRadialGradient(x + sw, yT + 23, 0, x + sw, yT + 23, 22); gr.addColorStop(0, 'rgba(255,220,120,.35)'); gr.addColorStop(1, 'rgba(255,220,120,0)'); cx.fillStyle = gr; cx.fillRect(x + sw - 22, yT, 44, 46); }
    }
    /* Spanduk Ramadan terhias rapi di puncak jalan */
    kotakBulat(W / 2 - 90, 169, 180, 20, 10, 'rgba(6,78,59,.86)');
    cx.strokeStyle = 'rgba(250,204,21,.85)'; cx.lineWidth = 1;
    cx.strokeRect(W / 2 - 88, 171, 176, 16);
    cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillStyle = '#fef08a'; cx.fillText('🌙 Marhaban Ya Ramadan 🌙', W / 2, 179);
    cx.restore();
  }
  /* P249 (Poin 8): Parade animasi Naga/Liong & Barongsai realistis untuk perayaan Cap Go Meh */
  function gambarParadeCapGoMeh(t) {
    var yJalan = H - 315;
    cx.save();
    /* 1. Naga / Liong Emas-Merah meliuk melintasi jalan raya */
    var xNaga = ((t * 0.048) % (W + 220)) - 110;
    var segN = 14;
    for (var sI = segN; sI >= 0; sI--) {
      var sx = xNaga - sI * 9.5;
      var sy = yJalan - 18 + Math.sin(t / 220 - sI * 0.55) * 10;
      /* tiang pemegang naga */
      if (sI % 4 === 0) {
        cx.strokeStyle = '#78350f'; cx.lineWidth = 1.6;
        cx.beginPath(); cx.moveTo(sx, sy + 5); cx.lineTo(sx, yJalan + 22); cx.stroke();
      }
      var radS = sI === 0 ? 10 : Math.max(4, 8.5 - sI * 0.25);
      cx.fillStyle = sI % 2 === 0 ? '#dc2626' : '#f59e0b';
      cx.beginPath(); cx.arc(sx, sy, radS, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = '#fde047'; cx.lineWidth = 1.1; cx.stroke();
      /* sisik / punggung naga */
      if (sI > 0 && sI < segN) {
        cx.fillStyle = '#fde047';
        cx.beginPath(); cx.moveTo(sx - 2, sy - radS); cx.lineTo(sx, sy - radS - 4); cx.lineTo(sx + 2, sy - radS); cx.closePath(); cx.fill();
      }
    }
    /* Kepala Naga detail: tanduk, mata menyala, kumis, mulut merah */
    var hyN = yJalan - 18 + Math.sin(t / 220) * 10;
    cx.fillStyle = '#b91c1c';
    cx.beginPath(); cx.ellipse(xNaga + 5, hyN, 12, 9, 0, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = '#facc15'; cx.lineWidth = 1.5; cx.stroke();
    /* tanduk emas */
    cx.strokeStyle = '#fde047'; cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(xNaga, hyN - 7); cx.lineTo(xNaga - 5, hyN - 16); cx.moveTo(xNaga + 4, hyN - 8); cx.lineTo(xNaga + 2, hyN - 17); cx.stroke();
    /* mata & kumis */
    bulat(xNaga + 9, hyN - 3, 2.5, '#ffffff'); bulat(xNaga + 10, hyN - 3, 1.3, '#111827');
    cx.strokeStyle = '#fef08a'; cx.lineWidth = 1;
    cx.beginPath(); cx.moveTo(xNaga + 15, hyN + 1); cx.quadraticCurveTo(xNaga + 22, hyN - 3, xNaga + 25, hyN + 2); cx.stroke();
    /* bola mutiara di depan naga */
    var xpB = xNaga + 28, ypB = hyN - 6 + Math.sin(t / 180) * 5;
    bulat(xpB, ypB, 4, '#fef08a');
    cx.strokeStyle = '#ef4444'; cx.lineWidth = 1; cx.beginPath(); cx.arc(xpB, ypB, 4, 0, Math.PI * 2); cx.stroke();

    /* 2. Barongsai (Lion Dance) melompat-lompat riang dari arah berlawanan */
    var xBr = W + 70 - ((t * 0.036 + 160) % (W + 170));
    var lompat = Math.abs(Math.sin(t / 190)) * 9;
    var yBr = yJalan + 14 - lompat;
    /* badan kain barongsai bergoyang + 2 pasang kaki penari */
    cx.fillStyle = '#ea580c';
    cx.beginPath(); cx.roundRect ? cx.roundRect(xBr + 6, yBr - 9, 26, 15, 6) : cx.fillRect(xBr + 6, yBr - 9, 26, 15); cx.fill();
    cx.strokeStyle = '#fde047'; cx.lineWidth = 1.4; cx.strokeRect(xBr + 8, yBr - 7, 22, 11);
    /* kaki penari merah-kuning */
    var stepB = Math.sin(t / 140) * 3;
    kotak(xBr + 9, yBr + 5, 4, 9 + stepB * 0.4, '#facc15'); kotak(xBr + 24, yBr + 5, 4, 9 - stepB * 0.4, '#facc15');
    /* kepala Barongsai berbulu putih-emas, mata besar berkedip, mulut merah */
    bulat(xBr, yBr - 5, 11, '#dc2626');
    cx.strokeStyle = '#fef9c3'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(xBr, yBr - 5, 11, 0, Math.PI * 2); cx.stroke();
    bulat(xBr - 4, yBr - 7, 3.2, '#ffffff'); bulat(xBr - 4.5, yBr - 7, 1.5, '#111827');
    bulat(xBr + 2, yBr - 7, 3.2, '#ffffff'); bulat(xBr + 1.5, yBr - 7, 1.5, '#111827');
    /* tanduk kecil & jambul barongsai */
    bulat(xBr, yBr - 16, 3, '#facc15');
    /* mulut buka-tutup */
    var bukaMul = 2 + Math.abs(Math.sin(t / 220)) * 3;
    kotak(xBr - 7, yBr - 1, 9, bukaMul, '#fef08a');
    cx.restore();
  }
  /* suasana Hari Raya: Lebaran, Natal (23-31 Des), Tahun Baru (1-7 Jan), Imlek & Cap Go Meh Chinatown, Iduladha, Tahun Baru Islam, Nyepi, Waisak, 17 Agustus */
  function hiasHariRaya(s, t) {
    cx.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0);
    var m = s.menit % 1440, malam = gelap(m) > 0.35;
    var ev = s.evVis || {};
    var lebLvl = s.lebaran || ev.lebaran || 0;
    if (lebLvl === 1 || lebLvl === 2) {
      var penuh = lebLvl === 2;
      cx.save();
      /* tali hiasan ketupat & janur kuning */
      cx.strokeStyle = penuh ? 'rgba(242,185,35,.85)' : 'rgba(130,180,70,.55)';
      cx.lineWidth = penuh ? 2.2 : 1.3;
      cx.beginPath(); cx.moveTo(0, 194); cx.quadraticCurveTo(W / 2, 212, W, 194); cx.stroke();
      var jmlK = penuh ? 7 : 4;
      for (var k = 0; k < jmlK; k++) {
        var xk = (W / (jmlK + 1)) * (k + 1), yk = 194 + Math.sin((xk / W) * Math.PI) * 9, swk = Math.sin(t / 650 + k * 1.1) * 3.5;
        cx.strokeStyle = 'rgba(200,175,60,.75)'; cx.lineWidth = 1;
        cx.beginPath(); cx.moveTo(xk, yk); cx.lineTo(xk + swk, yk + 11); cx.stroke();
        cx.save(); cx.translate(xk + swk, yk + 19); cx.rotate(Math.PI / 4);
        cx.fillStyle = k % 2 === 0 ? '#7cb342' : '#fbc02d';
        cx.fillRect(-6, -6, 12, 12);
        cx.strokeStyle = '#33691e'; cx.lineWidth = 0.8;
        cx.strokeRect(-6, -6, 12, 12);
        cx.beginPath(); cx.moveTo(-6, 0); cx.lineTo(6, 0); cx.moveTo(0, -6); cx.lineTo(0, 6); cx.stroke();
        cx.restore();
        cx.strokeStyle = '#d4e157'; cx.lineWidth = 1.2;
        cx.beginPath(); cx.moveTo(xk + swk, yk + 27); cx.lineTo(xk + swk - 3, yk + 33); cx.moveTo(xk + swk, yk + 27); cx.lineTo(xk + swk + 3, yk + 33); cx.stroke();
        if (penuh && malam) {
          var grL = cx.createRadialGradient(xk + swk, yk + 19, 0, xk + swk, yk + 19, 22);
          grL.addColorStop(0, 'rgba(255,235,120,.42)'); grL.addColorStop(1, 'rgba(255,235,120,0)');
          cx.fillStyle = grL; cx.fillRect(xk + swk - 22, yk - 2, 44, 44);
        }
      }
      if (penuh) {
        /* kilau keemasan halus merayakan Idulfitri */
        for (var spI = 0; spI < 8; spI++) {
          var sIx = 25 + spI * 44 + Math.sin(t / 800 + spI) * 8;
          var sIy = 225 + Math.cos(t / 700 + spI * 1.4) * 14;
          var sIa = 0.35 + 0.55 * Math.abs(Math.sin(t / 450 + spI));
          bulat(sIx, sIy, 2, 'rgba(254,240,138,' + sIa.toFixed(2) + ')');
        }
        kotakBulat(W / 2 - 102, 168, 204, 21, 10, 'rgba(13,92,70,.88)');
        cx.strokeStyle = 'rgba(242,195,55,.9)'; cx.lineWidth = 1;
        cx.strokeRect(W / 2 - 100, 170, 200, 17);
        cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillStyle = '#fff5cc'; cx.fillText('✨ Selamat Hari Raya Idulfitri ✨', W / 2, 178.5);
      }
      cx.restore();
    }
    if (s.natal || ev.natal) {
      cx.save();
      cx.strokeStyle = 'rgba(40,95,55,.85)'; cx.lineWidth = 2.4;
      cx.beginPath(); cx.moveTo(0, 195); cx.quadraticCurveTo(W / 2, 210, W, 195); cx.stroke();
      var wrN = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab'];
      for (var ni = 0; ni < 11; ni++) {
        var xn = 16 + ni * 32.8, yn = 195 + Math.sin((xn / W) * Math.PI) * 8;
        var kedip = 0.5 + 0.5 * Math.sin(t / 320 + ni * 1.4);
        cx.fillStyle = wrN[ni % wrN.length]; cx.globalAlpha = 0.5 + 0.5 * kedip;
        cx.beginPath(); cx.arc(xn, yn + 4, 3.5, 0, Math.PI * 2); cx.fill();
        if (malam) {
          var grN = cx.createRadialGradient(xn, yn + 4, 0, xn, yn + 4, 15);
          grN.addColorStop(0, wrN[ni % wrN.length]); grN.addColorStop(1, 'rgba(255,255,255,0)');
          cx.globalAlpha = 0.3 * kedip; cx.fillStyle = grN; cx.fillRect(xn - 15, yn - 11, 30, 30);
        }
      }
      cx.globalAlpha = 1;
      /* Pohon Natal berlampu di tepi trotoar */
      var pxN = 322, pyN = H - 365;
      kotak(pxN - 3, pyN - 10, 6, 12, '#78350f');
      cx.fillStyle = '#166534';
      cx.beginPath(); cx.moveTo(pxN - 18, pyN - 8); cx.lineTo(pxN, pyN - 32); cx.lineTo(pxN + 18, pyN - 8); cx.closePath(); cx.fill();
      cx.fillStyle = '#15803d';
      cx.beginPath(); cx.moveTo(pxN - 14, pyN - 22); cx.lineTo(pxN, pyN - 44); cx.lineTo(pxN + 14, pyN - 22); cx.closePath(); cx.fill();
      cx.fillStyle = '#22c55e';
      cx.beginPath(); cx.moveTo(pxN - 10, pyN - 34); cx.lineTo(pxN, pyN - 52); cx.lineTo(pxN + 10, pyN - 34); cx.closePath(); cx.fill();
      /* Bintang puncak & bola ornamen kelap-kelip */
      bulat(pxN, pyN - 54, 4, '#fde047');
      [[pxN - 6, pyN - 15, '#ef4444'], [pxN + 6, pyN - 16, '#facc15'], [pxN - 4, pyN - 28, '#38bdf8'], [pxN + 5, pyN - 29, '#f472b6'], [pxN, pyN - 39, '#fde047']].forEach(function (o, oi) {
        cx.globalAlpha = 0.65 + 0.35 * Math.sin(t / 280 + oi * 1.3);
        bulat(o[0], o[1], 2.2, o[2]);
      });
      cx.globalAlpha = 1;
      /* Kotak kado di bawah pohon natal */
      kotak(pxN - 14, pyN - 5, 8, 7, '#dc2626'); kotak(pxN - 11, pyN - 5, 2, 7, '#fde047');
      kotak(pxN + 6, pyN - 4, 8, 6, '#2563eb'); kotak(pxN + 9, pyN - 4, 2, 6, '#ffffff');
      /* Spanduk Natal */
      kotakBulat(W / 2 - 88, 169, 176, 20, 10, 'rgba(20,83,45,.88)');
      cx.strokeStyle = '#ef4444'; cx.lineWidth = 1; cx.strokeRect(W / 2 - 86, 171, 172, 16);
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef08a'; cx.fillText('🎄 Selamat Hari Natal 🎄', W / 2, 179);
      cx.restore();
    }
    if (s.tahunBaru || ev.tahunBaru) {
      cx.save();
      var wrK = ['#ff5252', '#ffd740', '#40c4ff', '#ea80fc', '#69f0ae'];
      for (var fi = 0; fi < 5; fi++) {
        var siklus = ((t / 1350 + fi * 0.21) % 1);
        var fx = 42 + fi * 70 + Math.sin(fi * 4.2) * 14;
        var fy = 208 + (fi % 2) * 28;
        var rad = 6 + siklus * 40, alpha = Math.max(0, 1 - Math.pow(siklus, 1.4));
        cx.strokeStyle = wrK[fi % wrK.length]; cx.globalAlpha = alpha * 0.92; cx.lineWidth = 1.7;
        for (var sp = 0; sp < 12; sp++) {
          var ang = (sp / 12) * Math.PI * 2 + fi;
          cx.beginPath();
          cx.moveTo(fx + Math.cos(ang) * (rad * 0.42), fy + Math.sin(ang) * (rad * 0.42));
          cx.lineTo(fx + Math.cos(ang) * rad, fy + Math.sin(ang) * rad);
          cx.stroke();
        }
      }
      cx.globalAlpha = 1;
      kotakBulat(W / 2 - 86, 169, 172, 20, 10, 'rgba(30,58,138,.88)');
      cx.strokeStyle = '#facc15'; cx.lineWidth = 1; cx.strokeRect(W / 2 - 84, 171, 168, 16);
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef08a'; cx.fillText('🎆 Selamat Tahun Baru! 🎆', W / 2, 179);
      cx.restore();
    }
    /* P84 + P249: Dekorasi Chinatown Imlek & Cap Go Meh lengkap (Gapura Paifang, Lampion Ganda, Kuplet, & Parade Naga+Barongsai!) */
    if (ev.imlek || ev.capgomeh) {
      cx.save();
      /* Pilar & Atap Gapura Chinatown (Paifang) di sisi kiri & kanan layar */
      [8, W - 20].forEach(function (gx, gi) {
        kotak(gx, 210, 12, 165, '#991b1b');
        kotak(gx + 2, 210, 2, 165, '#facc15');
        /* atap melengkung pagoda merah-emas */
        cx.fillStyle = '#b91c1c';
        cx.beginPath();
        cx.moveTo(gx - 8, 212); cx.quadraticCurveTo(gx + 6, 198, gx + 20, 212);
        cx.lineTo(gx + 16, 218); cx.lineTo(gx - 4, 218); cx.closePath(); cx.fill();
        cx.strokeStyle = '#facc15'; cx.lineWidth = 1.4; cx.stroke();
        /* kuplet kertas merah vertical (Chunlian) */
        kotak(gx + 1, 240, 10, 34, '#dc2626');
        cx.strokeStyle = '#fde047'; cx.lineWidth = 0.8; cx.strokeRect(gx + 1.5, 240.5, 9, 33);
        cx.font = 'bold 9px serif'; cx.fillStyle = '#fef08a'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillText(gi === 0 ? '福' : '春', gx + 6, 257);
      });
      /* Dua lapis tali lampion Chinatown penuh warna merah-emas */
      cx.strokeStyle = 'rgba(185,28,28,.9)'; cx.lineWidth = 2.2;
      cx.beginPath(); cx.moveTo(0, 192); cx.quadraticCurveTo(W / 2, 212, W, 192); cx.stroke();
      cx.strokeStyle = 'rgba(250,204,21,.75)'; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(0, 206); cx.quadraticCurveTo(W / 2, 224, W, 206); cx.stroke();
      for (var li = 0; li < 8; li++) {
        var xl = 22 + li * 45, yl = 192 + Math.sin((xl / W) * Math.PI) * 10, swl = Math.sin(t / 580 + li * 0.9) * 3.8;
        cx.strokeStyle = '#facc15'; cx.lineWidth = 1.2;
        cx.beginPath(); cx.moveTo(xl, yl); cx.lineTo(xl + swl, yl + 10); cx.stroke();
        cx.fillStyle = '#dc2626';
        cx.beginPath(); cx.ellipse(xl + swl, yl + 21, 9, 10.5, 0, 0, Math.PI * 2); cx.fill();
        cx.strokeStyle = 'rgba(250,204,21,.65)'; cx.lineWidth = 0.8;
        cx.beginPath(); cx.ellipse(xl + swl, yl + 21, 4.5, 10.5, 0, 0, Math.PI * 2); cx.stroke();
        kotak(xl + swl - 5.5, yl + 9.5, 11, 3, '#facc15'); kotak(xl + swl - 5.5, yl + 30, 11, 3, '#facc15');
        cx.strokeStyle = '#facc15'; cx.beginPath(); cx.moveTo(xl + swl, yl + 33); cx.lineTo(xl + swl, yl + 42); cx.stroke();
        if (malam) {
          var grIm = cx.createRadialGradient(xl + swl, yl + 21, 1, xl + swl, yl + 21, 26);
          grIm.addColorStop(0, 'rgba(239,68,68,.50)'); grIm.addColorStop(0.5, 'rgba(250,204,21,.18)'); grIm.addColorStop(1, 'rgba(239,68,68,0)');
          cx.fillStyle = grIm; cx.fillRect(xl + swl - 26, yl - 4, 52, 52);
        }
      }
      /* Percikan petasan / kembang api merah-emas khas Imlek */
      for (var pi = 0; pi < 2; pi++) {
        var pCyc = ((t / 1700 + pi * 0.5) % 1);
        var pxI = 95 + pi * 170, pyI = 222 + pi * 12;
        var rP = 4 + pCyc * 24, aP = Math.max(0, 1 - pCyc * 1.3);
        cx.strokeStyle = pi === 0 ? '#fde047' : '#ef4444'; cx.globalAlpha = aP * 0.8; cx.lineWidth = 1.4;
        for (var ps = 0; ps < 8; ps++) {
          var pa = (ps / 8) * Math.PI * 2;
          cx.beginPath(); cx.moveTo(pxI + Math.cos(pa) * rP * 0.4, pyI + Math.sin(pa) * rP * 0.4); cx.lineTo(pxI + Math.cos(pa) * rP, pyI + Math.sin(pa) * rP); cx.stroke();
        }
      }
      cx.globalAlpha = 1;
      kotakBulat(W / 2 - 96, 168, 192, 21, 10, 'rgba(153,27,27,.92)');
      cx.strokeStyle = '#facc15'; cx.lineWidth = 1.2; cx.strokeRect(W / 2 - 94, 170, 188, 17);
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef08a'; cx.fillText(ev.capgomeh ? '🐉 Cap Go Meh · Barongsai & Naga 🐉' : '🏮 Gong Xi Fa Cai · Chinatown 🏮', W / 2, 178.5);
      cx.restore();
      /* Khusus Cap Go Meh: Parade animasi Naga/Liong & Barongsai hidup di jalanan! */
      if (ev.capgomeh) gambarParadeCapGoMeh(t);
    }
    if (ev.tahunBaruIslam) {
      cx.save();
      cx.strokeStyle = 'rgba(16,185,129,.75)'; cx.lineWidth = 1.8;
      cx.beginPath(); cx.moveTo(0, 195); cx.quadraticCurveTo(W / 2, 211, W, 195); cx.stroke();
      for (var mi = 0; mi < 6; mi++) {
        var xmI = 34 + mi * 58, ymI = 195 + Math.sin((xmI / W) * Math.PI) * 8;
        bulat(xmI, ymI + 12, 6, mi % 2 === 0 ? '#10b981' : '#facc15');
        if (malam) {
          var grM1 = cx.createRadialGradient(xmI, ymI + 12, 1, xmI, ymI + 12, 18);
          grM1.addColorStop(0, 'rgba(250,204,21,.4)'); grM1.addColorStop(1, 'rgba(250,204,21,0)');
          cx.fillStyle = grM1; cx.fillRect(xmI - 18, ymI - 6, 36, 36);
        }
      }
      kotakBulat(W / 2 - 96, 169, 192, 20, 10, 'rgba(6,78,59,.88)');
      cx.strokeStyle = '#facc15'; cx.lineWidth = 1; cx.strokeRect(W / 2 - 94, 171, 188, 16);
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef08a'; cx.fillText('🌙 Tahun Baru Islam 1 Muharram 🌙', W / 2, 179);
      cx.restore();
    }
    if (ev.agustus17) {
      cx.save();
      cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1.6;
      cx.beginPath(); cx.moveTo(0, 195); cx.quadraticCurveTo(W / 2, 211, W, 195); cx.stroke();
      for (var bi = 0; bi < 9; bi++) {
        var xb = 18 + bi * 40.5, yb = 195 + Math.sin((xb / W) * Math.PI) * 8, kbr = Math.sin(t / 280 + bi * 0.9) * 2.5;
        kotak(xb - 9, yb + 3 + kbr * 0.3, 18, 7, '#dc2626');
        kotak(xb - 9, yb + 10 + kbr * 0.3, 18, 7, '#ffffff');
      }
      kotakBulat(W / 2 - 88, 169, 176, 20, 10, 'rgba(185,28,28,.86)');
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#ffffff'; cx.fillText('🇮🇩 Dirgahayu RI 17 Agustus 🇮🇩', W / 2, 179);
      cx.restore();
    }
    if (ev.nyepi) {
      cx.save();
      /* Penjor bambu melengkung khas Bali di kiri & kanan jalan */
      [18, W - 18].forEach(function (px, idxP) {
        var dir = idxP === 0 ? 1 : -1;
        cx.strokeStyle = '#ca8a04'; cx.lineWidth = 3.2;
        cx.beginPath(); cx.moveTo(px, 305); cx.quadraticCurveTo(px + dir * 8, 205, px + dir * 48, 196); cx.stroke();
        cx.fillStyle = '#fef08a';
        bulat(px + dir * 48, 204 + Math.sin(t / 500 + idxP) * 2, 4.5, '#fef08a');
      });
      kotakBulat(W / 2 - 84, 169, 168, 20, 10, 'rgba(120,53,15,.82)');
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef3c7'; cx.fillText('🙏 Rahajeng Rahina Nyepi 🙏', W / 2, 179);
      cx.restore();
    }
    if (ev.waisak) {
      cx.save();
      for (var wi = 0; wi < 6; wi++) {
        var wxL = 36 + wi * 56 + Math.sin(t / 900 + wi) * 10;
        var wyL = 250 - ((t * 0.018 + wi * 24) % 85);
        kotakBulat(wxL - 5, wyL - 7, 10, 13, 4, 'rgba(251,191,36,.85)');
        bulat(wxL, wyL + 2, 3, '#fef9c3');
      }
      kotakBulat(W / 2 - 84, 169, 168, 20, 10, 'rgba(180,83,9,.82)');
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef9c3'; cx.fillText('🪷 Selamat Hari Raya Waisak 🪷', W / 2, 179);
      cx.restore();
    }
    if (ev.iduladha) {
      cx.save();
      kotakBulat(W / 2 - 88, 169, 176, 20, 10, 'rgba(6,95,70,.85)');
      cx.font = '800 10.5px "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillStyle = '#fef08a'; cx.fillText('🕌 Selamat Hari Raya Iduladha 🕌', W / 2, 179);
      cx.restore();
    }
  }
  function pulihKanvas() {
    if (!cx) return;
    try {
      for (var i = 0; i < 40; i++) cx.restore();
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
      cx.shadowBlur = 0; cx.shadowColor = 'rgba(0,0,0,0)'; cx.filter = 'none';
      cx.setLineDash([]); cx.lineCap = 'butt'; cx.lineJoin = 'miter';
    } catch (e0) {}
  }
  var _errGambar = 0;
  function gambar(s, t) {
    if (!cx) return;
    _sAdgTamu = s;
    _matAktif = (s && s.matahari) || null;
    pulihKanvas();
    _geserRumahX = 0; _rumZm = 1; _rumX = 0; _rumY = 0;
    try {
      gambarInti(s, t);
    } catch (e1) {
      pulihKanvas();
      if (_errGambar++ < 3 && window.console) console.error('gambarInti error:', e1 && e1.stack ? e1.stack : e1);
      try {
        cx.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0);
        cx.fillStyle = '#4a4d52'; cx.fillRect(0, 0, W, H);
      } catch (e2) {}
      return;
    }
    if (!s.hbAnim && cx) {
      try {
        gambarAtmosferCuaca(s);
        if (s.posisi !== 'kos' && !s.latarAwal) {
          /* P315: kemeriahan event (Imlek, Ramadan, Natal, dll) pindah ke HUD; tidak lagi digambar di atas adegan karena menutupi gambar */
        }
      } catch (e3) {
        pulihKanvas();
        if (_errGambar++ < 3 && window.console) console.error('atmosfer error:', e3 && e3.stack ? e3.stack : e3);
      }
    }
  }
  function gambarInti(s, t) {
    if (!cx) return;
    var dt = tAkhir ? Math.max(0, Math.min(100, t - tAkhir)) : 16; tAkhir = t; genderPemain = s.gender || 'cewek';
    _jasHujanAktif = !!(s && s.hujan > 0 && s.punyaJasHujan && s.posisi !== 'kos');
    _namaPemainAktif = (s && s.namaPemain) || 'Driver';
    /* P538 + P680: Perbarui atmosfer 100% smooth & palet pencahayaan adegan setiap frame */
    var mCah = ((s && s.menit) || 600) % 1440;
    var cwCah = s && s.cuacaInfo;
    var hjCah = cwCah ? (cwCah.hujan || 0) : ((s && s.hujan) || 0);
    var atmNow = updateAtmSmooth(s, dt);
    _cahayaAdegan.gp = atmNow.gp;
    _cahayaAdegan.senja = atmNow.senjaF > 0.28;
    _cahayaAdegan.mendung = hjCah > 0 || atmNow.mendung > 0.36;
    _cahayaAdegan.basah = hjCah > 0 || bioCur.wet > 0.18;
    _cahayaAdegan.hujan = hjCah;
    _cahayaAdegan.sunDir = atmNow.sunDir;
    _cahayaAdegan.suhuC = atmNow.suhuC;
    _cahayaAdegan.lunturMobil = (s && s.mobil && s.mobil.lunturHujan) || 0;
    _cahayaAdegan.lunturMotor = (s && s.motorLunturHujan) || 0;
    if (s) s._dt = dt;
    anim.rolling += ((s.buka ? 1 : 0) - anim.rolling) * Math.min(1, dt / 260);
    if (Math.abs(anim.rolling - (s.buka ? 1 : 0)) < 0.003) anim.rolling = s.buka ? 1 : 0;
    anim.pantulKedai = Math.max(0, anim.pantulKedai - dt / 600);
    anim.pantulBarista = Math.max(0, anim.pantulBarista - dt / 500);
    anim.kedip -= dt; if (anim.kedip < -3400 - Math.random() * 1500) anim.kedip = 140;
    aturMotor(dt, s.menit, s.jalan ? s.kecepatan : 0.4, s);

    /* P469: ciuman & cium leher di LUAR rumah juga langsung di tempat: adegan lokasi tetap tampil, pemain disembunyikan, pasangan berpelukan di depan */
    if (s.hbAnim && s.hbAnim.mesra && (s.hbAnim.varian === 'ciuman' || s.hbAnim.varian === 'foreplay') && s.posisi !== 'kos' && !_sembunyiPemain) {
      var sLok = {}; for (var kL in s) sLok[kL] = s[kL]; sLok.hbAnim = null;
      /* sedang mesra = sudah turun dari motor (animasi parkir dianggap selesai) */
      if (s.ojek && s.ojek.parkirMulai) { var oL = {}; for (var kO in s.ojek) oL[kO] = s.ojek[kO]; oL.parkirMulai = 1; sLok.ojek = oL; }
      if (s.tempatMakan && s.tempatMakan.parkirMulai) { var tmL = {}; for (var kT in s.tempatMakan) tmL[kT] = s.tempatMakan[kT]; tmL.parkirMulai = 1; sLok.tempatMakan = tmL; }
      _sembunyiPemain = true; _posPemain = null;
      try { gambarInti(sLok, t); } finally { _sembunyiPemain = false; }
      setSkala(0);
      var posM = _posPemain; _posPemain = null;
      var AmL = s.hbAnim, gPl = s.gender || 'cewek', gPs = AmL.gB || (gPl === 'cowok' ? 'cewek' : 'cowok');
      var tpPl = s.tampilan || tampilanDariNama(s.namaPemain || '', gPl, false), tpPs = AmL.tpB || tampilanDariNama(AmL.nama || 'Pasangan', gPs, false);
      var oPl = { tp: tpPl, usia: s.usiaPemain || 24 }, oPs = { tp: tpPs, usia: AmL.usiaB || 24 };
      var cwoL = gPl === 'cowok' ? oPl : oPs, cwkL = gPl === 'cowok' ? oPs : oPl;
      if (posM) { /* berdiri tepat di tempat pemain tadi berada (ruang & skala adegan yang sama) */
        cx.save(); cx.setTransform(posM.tf);
        gambarMesraBerdiri(posM.x, posM.y, t, cwoL, cwkL, AmL.varian === 'foreplay', Math.max(0.3, Math.min(1.3, posM.sk)));
        cx.restore();
      } else {
        var yLk = W > H ? Math.round(H * 0.47) + 112 : H - 240;
        gambarMesraBerdiri(Math.round(W * 0.6), yLk, t, cwoL, cwkL, AmL.varian === 'foreplay', 0.57);
      }
      return;
    }
    if (s.hbAnim && !isHbDiRanjangRumah(s)) { setSkala(0); cx.fillStyle = '#2a1a26'; cx.fillRect(0, 0, W, H); gambarAdeganHb(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.hbAnim && isHbDiRanjangRumah(s)) { setSkala(0); gambarKos(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.latarAwal) { setSkala(0); gambarLatarAwal(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.pindah) { setSkala(0); gambarPindahan(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.kerjaAnim) { setSkala(0); gambarKantor(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.aktAnim) { setSkala(0); gambarAktivitas(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.transit) { setSkala(0); gambarPerjalanan(s, t, dt); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.gudang && s.posisi !== 'kos') { setSkala(0); gambarGudang(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.kapalExpress) { setSkala(0); gambarKapalExpress(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.boardingKapal) { setSkala(0); gambarBoardingKapal(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.hotelAktif) { setSkala(0); gambarKamarHotel(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.travel) {
      setSkala(0);
      if (s.travel.mode === 'jalan') gambarJalanTravel(s, t, dt); else if (s.travel.mode === 'kapal') gambarKapalTravel(s, t); else gambarPoolTravel(s, t);
      kotakKedai = null; kotakBarista = null; kotakDepan = null; return;
    }
    if (s.ojek && s.ojek.status !== 'standby' && s.ojek.status !== 'berangkat' && ((s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap') ? s.mobil : (s.motorId || true))) { setSkala(0); gambarJalanRaya(s, t, dt); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    if (s.posisi === 'kos') { setSkala(0); if (s.diMessKapal && s.diMessKapal.mode === 'kabin_kapal') gambarKamarMess(s, t); else gambarKos(s, t); kotakKedai = null; kotakBarista = null; kotakDepan = null; return; }
    kotakPemainRumah = null; kotakPasanganRumah = null;
    var jalan = W > H ? Math.round(H * 0.47) : (H - 345), trotoar = jalan - 56, dasarRuko = trotoar + 4, dasarKedai = jalan - 20, m = s.menit, yKaki = jalan - 9;
    /* angkat adegan saat panel racik menutupi kaki pembeli */
    var skala = skalaKanvas().f / (dpr || 1) || 1;
    var targetAngkat = Math.max(0, yKaki + 12 - (H - (s.ruangBawah || 0) / skala));
    anim.angkat += (targetAngkat - anim.angkat) * Math.min(1, dt / 160);
    setSkala(-anim.angkat);
    var gp = gelap(m), tierW = s.tierWilayah || 'kota';
    gambarLangit(m, t, s);
    /* P428: setelah penumpang turun / pesanan diserahkan kita langsung lanjut jalan — kamera ikut kendaraan, lokasi tertinggal keluar frame */
    var camTr = 0;
    if (s.ojek && s.ojek.status === 'turun') { var dtkTr = Math.max(0, s.ojek.u || 0) * 5.2, tGoTr = s.ojek.jenis === 'penumpang' ? 2.0 : 3.3; camTr = dtkTr > tGoTr ? Math.pow(dtkTr - tGoTr, 2) * 150 : 0; }
    var gsr = camTr % W;
    var latarHD = !!((s.ojek && (s.ojek.status === 'standby' || s.ojek.status === 'berangkat') && s.ojek.warkop) || s.tempatMakan); /* P430: tempat mangkal memakai latar yang SAMA dengan adegan perjalanan → tiba tanpa ganti adegan */
    if (latarHD) {
      gambarJalanHD(s, t, dt || 16, { balik: true, kdSusp: s.motor || s.mobil, hor: jalan - 32, jalanTop: jalan, kmh: 0, kondisi: 'mulus', medan: (s.ojek && s.ojek.lokSekarang && s.ojek.lokSekarang.medan) || 'kota', tier: tierW, isCar: false, vehX: -999, vehY: jalan + 76, frontTireX: -999, rearTireX: -999, tireY: jalan + 80 });
    }
    for (var ulgL = 0; ulgL < (latarHD ? 0 : camTr > 0 ? 2 : 1); ulgL++) {
      cx.save(); cx.translate(-gsr + ulgL * (W - 2), 0);
      gambarLatarWilayah(tierW, m, dasarRuko, s, t);
      if (s.ramadan) gambarStandTakjil(dasarRuko + 14, m, t);
      cx.restore();
    }
    if (gp > 0 && !latarHD) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.38).toFixed(3) + ')'; cx.fillRect(0, 0, W, dasarRuko); }
    for (var ulgJ = 0; ulgJ < (latarHD ? 0 : camTr > 0 ? 2 : 1); ulgJ++) {
      cx.save(); cx.translate(-gsr + ulgJ * (W - 2), 0);
      gambarJalan(trotoar, jalan, s, t);
      if (tierW === 'desa') kotak(0, trotoar, W, jalan - trotoar, '#7da356');
      cx.restore();
    }
    if (s.ojek && (s.ojek.status === 'turun' || s.ojek.status === 'ambil')) { /* P424: berhenti di depan bangunan seberang jalan (sisi kiri arah kanan) */
      if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.32).toFixed(3) + ')'; cx.fillRect(0, trotoar, W, H - trotoar); }
      cx.save(); cx.translate(-camTr, 0);
      gambarAdeganBerhenti(s, t, jalan, trotoar, gp, camTr);
      cx.restore();
      /* P429: lalu lintas lajur dekat (lawan arah) digambar SETELAH kendaraan kita di lajur jauh, jadi tidak saling tumpuk terbalik */
      anim.motor.filter(function (mt) { return mt.jalur === 1; }).forEach(function (mt) { gambarMotor(mt, jalan, m, t); });
      pencahayaanLuar(m, t, jalan, null, null);
      gambarHujanRealistis(s, t, jalan, anim.angkat);
      kotakKedai = null; kotakBarista = null; kotakDepan = null; kotakPemainLuar = null; kotakNpcSekitar = [];
      return;
    }
    /* P385: Hanya tampilkan NPC wargaSekitar seragam (skala 0.62) agar tidak ada orang besar-kecil & semua warga di latar bisa di-tap profilnya */
    kotakNpcSekitar = [];
    var pemainBerdiriDekat = null;
    if (s.wargaSekitar && s.wargaSekitar.length) {
      /* P428: warga punya tujuan jelas — lewat dari ujung ke ujung, singgah masuk ke rumah/toko, atau keluar dari pintu lalu pergi.
         Tidak lagi mondar-mandir bolak-balik. Saat hujan pakai payung dan trotoar makin sepi. */
      var cwN = s.cuacaInfo, lvlN = cwN ? (cwN.hujan || 0) : (s.hujan || 0);
      var maksN = lvlN >= 3 ? 1 : lvlN >= 2 ? 2 : lvlN >= 1 ? 3 : 5;
      var pintuN = [70, 175, 300, 410], vN = [0.050, 0.044, 0.056, 0.047, 0.053], warnaPyg = ['#1e3a8a', '#b91c1c', '#0f766e', '#7c3aed', '#ca8a04'];
      for (var ni = 0; ni < Math.min(maksN, s.wargaSekitar.length); ni++) {
        var npcW = s.wargaSekitar[ni], v = vN[ni] * (lvlN >= 2 ? 1.25 : 1); /* hujan deras: jalan lebih cepat */
        var durLewat = (W + 100) / v, P = durLewat + 5000 + ni * 1700, tt = t + ni * 9137, c = Math.floor(tt / P), dlm = tt - c * P;
        var r = acak(ni * 131 + c * 17 + 3), pt = pintuN[Math.floor(acak(ni * 71 + c * 29) * pintuN.length)];
        var arahN = acak(ni * 53 + c * 41) < 0.5 ? 1 : -1, nx = null, diam = false;
        if (r < 0.55) { /* lewat */
          if (dlm < durLewat) nx = arahN > 0 ? -50 + dlm * v : W + 50 - dlm * v;
        } else if (r < 0.8) { /* singgah: berjalan ke pintu, berhenti sejenak, lalu masuk */
          var asalX = arahN > 0 ? -50 : W + 50, durM = Math.abs(pt - asalX) / v;
          if (dlm < durM) nx = asalX + (pt - asalX) * (dlm / durM);
          else if (dlm < durM + 900) { nx = pt; diam = true; }
        } else { /* keluar dari pintu lalu pergi ke ujung */
          var tujX = arahN > 0 ? W + 50 : -50, durK = Math.abs(tujX - pt) / v;
          if (dlm < 900) { nx = pt; diam = true; } else if (dlm < 900 + durK) nx = pt + (tujX - pt) * ((dlm - 900) / durK);
        }
        if (nx == null) continue;
        var ny = jalan - 3 + (ni % 2) * 3;
        if (lvlN >= 1) { /* payung digambar dulu: tudung tepat di atas kepala, nama warga tetap terbaca */
          var pX = nx + 4 * arahN, pY = ny - 90;
          cx.strokeStyle = '#3b2f2a'; cx.lineWidth = 1.8; cx.beginPath(); cx.moveTo(nx + 9 * arahN, ny - 46); cx.lineTo(pX, pY - 19); cx.stroke();
          var gPy = cx.createLinearGradient(pX - 24, 0, pX + 24, 0); gPy.addColorStop(0, warnaPyg[ni]); gPy.addColorStop(0.5, geserHex(warnaPyg[ni], 28)); gPy.addColorStop(1, geserHex(warnaPyg[ni], -24));
          cx.fillStyle = gPy; cx.beginPath(); cx.moveTo(pX - 24, pY + 5);
          cx.quadraticCurveTo(pX - 22, pY - 16, pX, pY - 19); cx.quadraticCurveTo(pX + 22, pY - 16, pX + 24, pY + 5);
          for (var sg = 3; sg >= 0; sg--) cx.quadraticCurveTo(pX - 24 + (sg + 0.5) * 12, pY + 1, pX - 24 + sg * 12, pY + 5);
          cx.closePath(); cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(pX, pY - 19); cx.quadraticCurveTo(pX - 8, pY - 9, pX - 12, pY + 3); cx.moveTo(pX, pY - 19); cx.quadraticCurveTo(pX + 8, pY - 9, pX + 12, pY + 3); cx.stroke();
          kotak(pX - 1, pY - 24, 2, 5, '#2b2420');
        }
        gambarKarakterRumah(nx, ny, npcW.gender || 'cewek', t + ni * 420, {
          skala: 0.85,
          jalan: !diam,
          arah: arahN,
          baju: (npcW.tampilan && npcW.tampilan.baju) || (npcW.gender === 'cowok' ? '#235789' : '#ec4899'),
          tampilan: npcW.tampilan,
          usia: npcW.usia,
          label: (npcW.nama || 'Warga').split(' ')[0]
        });
        kotakNpcSekitar.push({ idx: ni, id: npcW.id, x: nx - 38, y: ny - 143, w: 78, h: 150 });
      }
    }
    gambarTiang(dasarKedai, dasarRuko - 270);
    /* P421: tempat duduk = warkop pangkalan ojol atau tempat makan yang dikunjungi; pkU = detik sejak tiba (animasi parkir) */
    /* P548: tempat yang sedang dikunjungi (s.tempatMakan) didahulukan; warkop pangkalan ojol hanya dipakai bila tidak sedang di tempat lain */
    var tmpt = s.tempatMakan ? { jenis: s.tempatMakan.jenis || 'warkop', nama: s.tempatMakan.nama, kend: s.tempatMakan.kend, parkirMulai: s.tempatMakan.parkirMulai || 0, piring: s.tempatMakan.piring || null }
      : (s.ojek && s.ojek.warkop) ? { jenis: s.ojek.warkop.jenis || (s.ojek.warkop.kafe ? 'coffeeshop' : 'warkop'), nama: s.ojek.warkop.nama, parkirMulai: s.ojek.parkirMulai || 0, piring: null } : null;
    var diWarkop = !!tmpt;
    var pkU = (tmpt && tmpt.parkirMulai) ? Math.max(0, (Date.now() - tmpt.parkirMulai) / 1000) : 99;
    /* P431: berangkat dari pangkalan setelah terima order — jalan ke motor, naik, angkat standar, tunggu jalan kosong (sein),
       keluar ke lajur dekat lalu putar balik ke lajur kiri arah kanan; setelah itu adegan perjalanan melanjutkan tanpa potongan */
    var bkt = (s.ojek && s.ojek.status === 'berangkat' && diWarkop) ? hitungBerangkat(s, jalan) : null;
    var pakaiMblTp = !!(s.mobil && ((s.ojek && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap')) || (s.tempatMakan && s.tempatMakan.kend === 'mobil') || (!s.ojek && !s.motorId)));
    var motorStandby = !!(s.ojek && s.ojek.status === 'standby' && s.ojek.mode !== 'mobil' && s.ojek.mode !== 'pikap' && s.motorId && !diWarkop);
    if (s.berhentiSewa) {
      /* mode driver: saat standby motor, 1 karakter duduk di atas motornya sendiri; saat di warkop duduk santai di kursi warkop */
      kotakKedai = { x: 160, y: dasarKedai - 140, w: 192, h: 140, bx: 180, by: dasarKedai - 110, bw: 152, bh: 54 }; kotakBarista = null;
      kotakPemainLuar = null;
      if (!motorStandby && !diWarkop) {
        if (s.motorId || s.mobil || s.motorParkir) {
          /* P323: saat offline pemain berdiri di bahu jalan sisi dekat, di samping kendaraannya (tidak pindah ke seberang jalan) */
          var modeMbl = !!(s.mobil && s.ojek && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap' || !s.motorId));
          pemainBerdiriDekat = { x: modeMbl ? 252 + 215 : W * 0.74 + 74, y: jalan + 112 };
          kotakPemainLuar = { x: pemainBerdiriDekat.x - 49, y: jalan + 112 - 184, w: 100, h: 192 };
        } else {
          /* Proporsi manusia realistis 100% sama dengan NPC sekitar di trotoar */
          gambarKarakterRumah(196, dasarKedai - 2, s.gender || 'cewek', t, { skala: 0.85, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: s.tampilan, usia: s.usiaPemain, label: s.namaPemain || 'Driver' });
          kotakPemainLuar = { x: 158, y: dasarKedai - 143, w: 78, h: 150 };
        }
      }
    } else {
      gambarPisang(132, dasarKedai, t);
      kotakKedai = gambarKedai(160, dasarKedai, s, t, m);
      var nyala = s.buka && !s.padam ? Math.max(gp, 0.15) : 0;
      rantaiLampu(29, dasarRuko - 238, kotakKedai.x + 6, kotakKedai.y + 4, nyala, t);
      var wk = s.kayu ? ['#8f5a31', '#a86c3c'] : ['#d9443a', '#2f6fb0'];
      gambarKursi(44, dasarKedai + 4, wk[0]); gambarKursi(88, dasarKedai + 8, wk[1]);
      if ((s.tier || 1) >= 2) { gambarKursi(8, dasarKedai + 10, wk[1]); kotak(20, dasarKedai - 22, 30, 4, s.kayu ? '#b97a46' : '#e8e4da'); }
      kotak(60, dasarKedai - 26, 34, 4, '#e8e4da'); kotak(74, dasarKedai - 22, 4, 24, '#c8c2b4');
    }
    if (gp > 0) { cx.fillStyle = 'rgba(10,18,45,' + (gp * 0.32).toFixed(3) + ')'; cx.fillRect(0, trotoar, W, H - trotoar); }
    var daftar = s.pembeli || [];
    aturPembeli(daftar, s.dMenit || 0, dt);
    kotakDepan = null;
    daftar.slice().sort(function (a, b) { return (b.slot || 0) - (a.slot || 0); }).forEach(function (o) { gambarOrang(o, yKaki, t, m, s.hujan); });
    /* cup terbang dari konter ke tangan pembeli */
    anim.cup = anim.cup.filter(function (c) {
      c.u += dt / 420; var u = Math.min(1, c.u), x = c.x0 + (c.x1 - c.x0) * u, y = kotakKedai.by + kotakKedai.bh - 6 + (yKaki - 30 - kotakKedai.by - kotakKedai.bh + 6) * u - Math.sin(u * Math.PI) * 34;
      gambarCup(x, y, c.menu, 1, c.panas, t);
      if (c.u >= 1) { daftar.forEach(function (o) { if (o.id === c.id) { o.tundaCup = false; o.bawaCup = true; o.lompat = 1; } }); return false; }
      return true;
    });
    anim.teks = anim.teks.filter(function (e) {
      e.umur += dt; var u = e.umur / 1400, y = yKaki - 136 - u * 36;
      cx.globalAlpha = Math.max(0, 1 - Math.max(0, u - 0.6) / 0.4);
      cx.font = '800 16px "Baloo 2", "Nunito", system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.lineWidth = 4; cx.strokeStyle = '#fbfaf6'; cx.strokeText(e.teks, e.x, y); cx.fillStyle = e.warna; cx.fillText(e.teks, e.x, y);
      cx.globalAlpha = 1; return u < 1;
    });
    if (s.kotor > 35) {
      var nSampah = Math.min(8, Math.floor((s.kotor - 35) / 7) + 1);
      for (var si = 0; si < nSampah; si++) {
        var sx = 30 + acak(si + 300) * 260, sy = dasarKedai - 4 + acak(si + 400) * 22;
        if (si % 2) { cx.save(); cx.translate(sx, sy); cx.rotate(1.3); kotak(-4, -5, 8, 10, '#dfeef3'); cx.restore(); } else bulat(sx, sy, 3, '#f3f1ea');
      }
    }
    /* P320: lalu lintas digambar SEBELUM kendaraan pemain (kendaraan pemain di bahu jalan sisi dekat, jadi menutupi lalu lintas, bukan tembus pandang) */
    anim.motor.slice().sort(function (a, b) { return a.jalur - b.jalur; }).forEach(function (mt) { gambarMotor(mt, jalan, m, t); });
    if (s.mobil) {
      var carStandby = s.ojek && s.ojek.status === 'standby' && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap');
      var masukMbl = diWarkop && pakaiMblTp && pkU < 1.8 && !(g.__parkirMulus && Date.now() - g.__parkirMulus < 6000), eMb = masukMbl ? 1 - Math.pow(1 - pkU / 1.8, 2) : 1;
      cx.save(); cx.translate(252 + (1 - eMb) * W * 0.5, jalan + 112); var skP4 = skalaMobilPemain(s.mobil); cx.scale(skP4, skP4);
      gambarMobil(0, 0, s.mobil.bentuk, s.mobil.id, !carStandby, masukMbl ? t * 0.02 : 0, gelap(m), false, { warnaCat: s.mobil.warnaCat, kotor: s.mobil.kotor || 0, jenisKotor: s.mobil.jenisKotor || '', adaSupir: !!(carStandby && !diWarkop) || (diWarkop && pakaiMblTp && pkU < 2.4), mangkal: !!carStandby, baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender, usia: s.usiaPemain });
      cx.restore();
    }
    if (motorStandby) {
      /* P316 + P538: mangkal di TROTOAR sisi kanan, skala motor proporsional terhadap mobil lewat skalaMotor */
      var skMSt = skalaMotor(s.motorId);
      cx.save(); cx.translate(W * 0.74, jalan + 112); cx.scale(skMSt, skMSt);
      gambarMotorKu(0, 0, s.motorId, { naik: true, hp: true, kiri: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender }, t);
      cx.restore();
      kotakPemainLuar = { x: W * 0.74 - 56, y: jalan + 112 - 150, w: 112, h: 160 };
    } else if (diWarkop && s.motorId && !pakaiMblTp) {
      /* P387 + P421 + P538: motor masuk ke rumput, berhenti, standar samping diturunkan, pengendara turun; lalu terparkir kosong dengan skalaMotor konsisten */
      var xMt = W * 0.74, naikMt = false, jlnMt = false, stdMt = 1, sxMt = 1, rotMt = 0;
      var yMtP = jalan + 112; /* P430: tiba dari lajur dekat (posisi sama dengan akhir perjalanan balik), menepi turun ke rumput */
      if (bkt) { xMt = bkt.x; yMtP = bkt.y; naikMt = bkt.naik; jlnMt = bkt.jalan; stdMt = bkt.std; sxMt = bkt.sx; rotMt = bkt.rot; }
      else if (pkU < 1.6) { var eMt = 1 - Math.pow(1 - pkU / 1.6, 2); yMtP = jalan + 76 + 36 * eMt; xMt = W * 0.74 - eMt * 6; naikMt = true; jlnMt = eMt < 0.96; stdMt = 0; }
      else if (pkU < 2.4) { naikMt = true; stdMt = Math.min(1, (pkU - 1.6) / 0.5); }
      var skMWk = skalaMotor(s.motorId);
      cx.save(); cx.translate(xMt, yMtP); cx.rotate(rotMt); cx.scale(skMWk * sxMt, skMWk);
      gambarMotorKu(0, 0, s.motorId, naikMt ? { kiri: true, naik: true, jalan: jlnMt, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '', baju: s.warnaBaju, tampilan: s.tampilan, gender: s.gender } : { kiri: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '' }, t);
      if (stdMt > 0) { /* standar samping: berputar dari terlipat ke menapak tanah */
        cx.save(); cx.translate(STANDAR_X, STANDAR_Y); cx.rotate((1 - stdMt) * -1.2 + 0.35);
        cx.fillStyle = '#1f2937'; cx.fillRect(-1.1, 0, 2.2, STANDAR_P); cx.fillRect(-2.2, STANDAR_P - 1.2, 4.4, 1.6); cx.restore();
      }
      cx.restore();
      if (bkt && bkt.sein && Math.floor(Date.now() / 380) % 2 === 0) { /* sein kanan berkedip */
        var xSb = xMt + (sxMt < 0 ? 46 : -46), ySb = yMtP - 30;
        var glSb = cx.createRadialGradient(xSb, ySb, 1, xSb, ySb, 14); glSb.addColorStop(0, 'rgba(251,191,36,.95)'); glSb.addColorStop(1, 'rgba(251,191,36,0)');
        cx.fillStyle = glSb; cx.beginPath(); cx.arc(xSb, ySb, 14, 0, Math.PI * 2); cx.fill(); bulat(xSb, ySb, 3, '#fde68a');
      }
    } else if (s.motorParkir && !carStandby) {
      /* P538: motor parkir warkop memakai skalaMotor (1.70–1.82) agar proporsional (~46–50% panjang mobil) dan tidak pernah lebih besar dari mobil */
      var skMPk = skalaMotor(s.motorParkir);
      cx.save(); cx.translate(pemainBerdiriDekat ? W * 0.74 : W * 0.82, jalan + 112); cx.scale(skMPk, skMPk);
      gambarMotorKu(0, 0, s.motorParkir, { kiri: true, warnaCat: s.motorWarna, kotor: s.motorKotor || 0, jenisKotor: s.motorJenisKotor || '' }, t);
      cx.restore();
    }
    if (pemainBerdiriDekat) {
      gambarKarakterRumah(pemainBerdiriDekat.x, pemainBerdiriDekat.y, s.gender || 'cewek', t, { skala: 1.1, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: pakaianLuar(s.tampilan), usia: s.usiaPemain, label: s.namaPemain || 'Driver' });
    }
    /* P177 + P387: Duduk di warkop/kafe dengan penjual, meja kopi, pengunjung kafe, & colokan cas HP */
    if (diWarkop) {
      var nowWk = new Date().getTime();
      /* P420: warkop berdiri di RUMPUT sisi dekat kamera, persis di samping motor yang parkir (tidak di seberang jalan, tidak di badan jalan) */
      var kWk = 1.25, xWk = W * 0.74, yWk = jalan + 118; /* skala: orang duduk ±0,7× panjang motor */
      var gy = GAYA_TEMPAT[tmpt.jenis] || GAYA_TEMPAT.warkop;
      cx.save(); cx.translate(xWk, yWk); cx.scale(kWk, kWk);
      gy = gambarStrukturTempat(tmpt, nowWk, gp);
      var xKursi = gy.berdiri ? xWk - 64 : xWk - 100 * kWk, dariX = pakaiMblTp ? 252 + 70 : W * 0.74 - 30, durJl = Math.max(1.1, Math.abs(dariX - xKursi) / 230), sdhDuduk = pkU >= 2.4 + durJl && !bkt;
      if (sdhDuduk && gy.berdiri) { cx.restore(); cx.save(); gambarKarakterRumah(xKursi, yWk - 2, s.gender || 'cewek', t, { skala: 1.0, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: pakaianLuar(s.tampilan), usia: s.usiaPemain, label: 'Kamu' }); }
      else if (sdhDuduk) {
        gambarWarkopSopir(-100, 0, nowWk, s);
        if (tmpt.piring) gambarPiringMeja(-78, -19, tmpt.piring.minum, nowWk);
      }
      if (s.casHp && sdhDuduk) { /* kabel cas dari HP ke colokan di tiang tenda */
        kotak(-64, -34, 4, 5, '#f8fafc');
        cx.strokeStyle = '#38bdf8'; cx.lineWidth = 0.9;
        cx.beginPath(); cx.moveTo(-90, -28); cx.quadraticCurveTo(-78, -8, -62, -31); cx.stroke();
      }
      cx.restore();
      if (bkt && bkt.jalanOrang != null) { /* berjalan dari kursi ke motor */
        var xJb = xKursi + (dariX - xKursi) * bkt.jalanOrang;
        gambarKarakterRumah(xJb, yWk - 2, s.gender || 'cewek', t, { skala: 1.0, jalan: bkt.jalanOrang < 1, arah: dariX > xKursi ? 1 : -1, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: pakaianLuar(s.tampilan), usia: s.usiaPemain, label: 'Kamu' });
      }
      if (!bkt && !sdhDuduk && pkU >= 2.4) { /* turun dari kendaraan lalu berjalan ke kursi */
        var uJl = Math.min(1, (pkU - 2.4) / durJl), xJl = dariX + (xKursi - dariX) * uJl;
        gambarKarakterRumah(xJl, yWk - 2, s.gender || 'cewek', t, { skala: 1.0, jalan: true, arah: xKursi < dariX ? -1 : 1, driver: true, baju: s.warnaBaju || '#00aa13', tampilan: pakaianLuar(s.tampilan), usia: s.usiaPemain });
      }
      kotakPemainLuar = { x: xWk + (-114) * kWk, y: yWk - 56 * kWk, w: 30 * kWk, h: 58 * kWk };
      if (pkU > 3 && (carStandby || (s.ojek && s.ojek.status === 'standby'))) {
        var mkXW = (s.ojek && (s.ojek.mode === 'mobil' || s.ojek.mode === 'pikap')) ? 252 : W * 0.74;
        var mkYW = jalan + 112;
        for (var mrW = 0; mrW < 2; mrW++) {
          var fsW = ((nowWk / 2400) + mrW * 0.5) % 1, rrW = 18 + fsW * 46;
          cx.save(); cx.globalAlpha = (1 - fsW) * 0.45; cx.strokeStyle = '#22c55e'; cx.lineWidth = 2.5;
          cx.beginPath(); cx.ellipse(mkXW, mkYW + 6, rrW * 1.5, rrW * 0.55, 0, 0, Math.PI * 2); cx.stroke(); cx.restore();
        }
      }
    } else if (carStandby || motorStandby) {
      var nowMk = new Date().getTime(), mkX = carStandby ? 252 : W * 0.74, mkY = jalan + 112;
      for (var mr = 0; mr < 2; mr++) {
        var fase = ((nowMk / 2400) + mr * 0.5) % 1, rr = 18 + fase * 46;
        cx.save(); cx.globalAlpha = (1 - fase) * 0.45; cx.strokeStyle = '#22c55e'; cx.lineWidth = 2.5;
        cx.beginPath(); cx.ellipse(mkX, mkY + 6, rr * 1.5, rr * 0.55, 0, 0, Math.PI * 2); cx.stroke(); cx.restore();
      }
    }
    pencahayaanLuar(m, t, jalan, null, null);
    gambarHujanRealistis(s, t, jalan, anim.angkat);
    kotakBarista = anim.rolling > 0.35 ? { x: kotakKedai.bx + kotakKedai.bw / 2 - 20, y: kotakKedai.by, w: 40, h: kotakKedai.bh } : null;
  }

  var kotakPemainRumah = null, kotakPasanganRumah = null, kotakTamuRumah = null, kotakPenghuniRumah = [], kotakPemainLuar = null, kotakNpcSekitar = [];
  /* ketukan: koordinat layar (px CSS relatif kanvas) */
  function ketuk(px, py) {
    var sk = skalaKanvas(), fCss = sk.f / (dpr || 1), oxCss = sk.ox / (dpr || 1);
    var x = ((px - oxCss) / fCss - _geserRumahX - _rumX) / _rumZm, y = ((py / fCss + anim.angkat) - _rumY) / _rumZm;
    function di(k) { return k && x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + k.h; }
    if (di(kotakPemainRumah)) return 'pemainRumah';
    for (var pi = 0; pi < kotakPenghuniRumah.length; pi++) {
      if (di(kotakPenghuniRumah[pi])) return 'penghuniRumah:' + kotakPenghuniRumah[pi].id;
    }
    if (di(kotakPasanganRumah)) return 'pasanganRumah';
    if (di(kotakTamuRumah)) return 'tamuRumah';
    if (di(kotakPemainLuar)) return 'pemainLuar';
    for (var ni = 0; ni < kotakNpcSekitar.length; ni++) {
      if (di(kotakNpcSekitar[ni])) return 'npcSekitar:' + kotakNpcSekitar[ni].id;
    }
    if (di(kotakDepan)) return 'pembeli';
    if (di(kotakBarista)) { anim.pantulBarista = 1; return 'barista'; }
    if (di(kotakKedai)) { anim.pantulKedai = 1; return 'kedai'; }
    return null;
  }

  function racikSaja() { anim.pantulBarista = 1; }
  g.KK_ADEGAN_HB_CTX = { geserHex: geserHex, gambarKepalaPotret: gambarKepalaPotret };
  g.KK_ADEGAN = { init: init, gambar: gambar, ketuk: ketuk, ukur: ukur, gelap: gelap, racikSaja: racikSaja, pilihChar: pilihKunciChar, svgMobil: svgMobil, svgMotor: svgMotor, infoSuasanaDunia: infoSuasanaDunia, profilKotaVisual: profilKotaVisual, statusVisual: function () { return _visualLive; }, kotorNpcUntukJalan: kotorNpcUntukJalan, faktorSenjaAstronomi: faktorSenjaAstronomi, statusAtmSmooth: function () { return _atmSmooth; }, gambarKarakterPreview: gambarKarakterPreview, renderPotretDataUrl: renderPotretDataUrl, clearPotretCache: clearPotretCache, tampilanDariNama: tampilanDariNama, gambarKepalaMini: gambarKepalaMini, skalaPiksel: function () { return cv ? skalaKanvas().f : 1; } };
})(window);
