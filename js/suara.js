/* suara.js — lagu tema orisinal (3 suasana: pagi, jam buka, malam) & efek suara dengan Web Audio API.
   Tanpa berkas audio luar; langsung disintesis secara musikal dan bisa dimatikan di menu Atur. */
(function (g) {
  'use strict';
  var KUNCI = 'kk_suara_v1';
  var ctx = null, masterMusik = null, masterEfek = null, masterLim = null;
  var VOL_MUSIK = 0.44, VOL_EFEK = 1.65; /* Musik latar hangat seimbang agar SFX kendaraan, alam & UI terdengar jernih */
  var setelan = { musik: true, efek: true };
  var suasanaAktif = 'pagi';
  var timerMusik = null, langkah = 0, sudahInteraksi = false;
  var _duckUntil = 0;

  function duckMusik(durSec) {
    if (!ctx || !masterMusik || !setelan.musik) return;
    var tNow = ctx.currentTime;
    var dur = Math.max(0.25, durSec || 0.8);
    if (tNow + dur <= _duckUntil) return;
    _duckUntil = tNow + dur;
    try {
      masterMusik.gain.cancelScheduledValues(tNow);
      masterMusik.gain.setTargetAtTime(VOL_MUSIK * 0.34, tNow, 0.04);
      masterMusik.gain.setTargetAtTime(VOL_MUSIK, tNow + dur * 0.65, 0.25);
    } catch (e) {}
  }

  try {
    var simpanan = JSON.parse(localStorage.getItem(KUNCI) || 'null');
    if (simpanan && typeof simpanan === 'object') {
      if (typeof simpanan.musik === 'boolean') setelan.musik = simpanan.musik;
      if (typeof simpanan.efek === 'boolean') setelan.efek = simpanan.efek;
    }
  } catch (e) {}

  function simpanSetelan() {
    try { localStorage.setItem(KUNCI, JSON.stringify(setelan)); } catch (e) {}
  }

  function pastikanCtx() {
    if (!ctx) {
      var AC = g.AudioContext || g.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterLim = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
      if (masterLim) {
        masterLim.threshold.value = -6;
        masterLim.knee.value = 12;
        masterLim.ratio.value = 4;
        masterLim.attack.value = 0.005;
        masterLim.release.value = 0.18;
        masterLim.connect(ctx.destination);
      }
      var tujuanOut = masterLim || ctx.destination;
      masterMusik = ctx.createGain();
      /* volume game dinaikkan 400% (musik 0.72 -> 2.88, efek 0.35 -> 1.40) + limiter jernih */
      masterMusik.gain.value = setelan.musik ? VOL_MUSIK : 0;
      masterMusik.connect(tujuanOut);
      masterEfek = ctx.createGain();
      masterEfek.gain.value = setelan.efek ? VOL_EFEK : 0;
      masterEfek.connect(tujuanOut);
      buatReverb(tujuanOut);
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* Instrumen sintetis sederhana dengan amplop ADSR lembut */
  function mainNada(midi, durasi, warna, vol, tunda, tujuan) {
    if (!midi || !ctx) return;
    var t0 = ctx.currentTime + (tunda || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = warna || 'sine';
    osc.frequency.setValueAtTime(hz(midi), t0);

    var puncak = Math.max(0.001, vol || 0.25);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(puncak, t0 + 0.025);
    gain.gain.exponentialRampToValueAtTime(puncak * 0.45, t0 + Math.min(0.14, durasi * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durasi);

    osc.connect(gain);
    gain.connect(tujuan || masterMusik);
    osc.start(t0);
    osc.stop(t0 + durasi + 0.03);
  }

  /* Perkusi shaker / rim halus untuk suasana kedai buka */
  function mainKetukan(jenis, vol, tunda) {
    if (!ctx) return;
    var t0 = ctx.currentTime + (tunda || 0);
    if (jenis === 'kick') {
      var osc = ctx.createOscillator(), gKick = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, t0);
      osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.11);
      gKick.gain.setValueAtTime(vol || 0.22, t0);
      gKick.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
      osc.connect(gKick); gKick.connect(masterMusik);
      osc.start(t0); osc.stop(t0 + 0.15);
    } else if (jenis === 'rim') {
      var osc2 = ctx.createOscillator(), gRim = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(620, t0);
      osc2.frequency.exponentialRampToValueAtTime(240, t0 + 0.035);
      gRim.gain.setValueAtTime(vol || 0.09, t0);
      gRim.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
      osc2.connect(gRim); gRim.connect(masterMusik);
      osc2.start(t0); osc2.stop(t0 + 0.055);
    }
  }

  /* Komposisi 3 suasana lagu tema orisinal Kopi Kontainer (siklus 32 ketuk) */
  var TEMA = {
    /* PAGI: akustik/kalimba hangat & cerah menyambut matahari terbit (C - Fmaj7 - Am7 - G6) */
    pagi: {
      tempoMs: 360,
      akor: [
        [60, 64, 67, 71], [65, 69, 72, 76], [57, 64, 69, 72], [55, 62, 67, 71]
      ],
      bas: [48, 0, 55, 0, 48, 0, 52, 0, 53, 0, 60, 0, 53, 0, 57, 0, 45, 0, 52, 0, 45, 0, 48, 0, 43, 0, 50, 0, 43, 0, 47, 0],
      melodi: [
        72, 0, 74, 76, 79, 0, 76, 0,
        77, 0, 76, 74, 72, 0, 69, 0,
        72, 0, 76, 0, 81, 0, 79, 76,
        74, 0, 71, 74, 72, 0, 0, 0
      ]
    },
    /* JAM BUKA: bossa nova / lo-fi kedai kopi yang semangat & ramah (Dm9 - G13 - Cmaj9 - A7) */
    buka: {
      tempoMs: 240,
      akor: [
        [62, 65, 69, 72], [55, 62, 65, 71], [60, 64, 67, 71], [57, 61, 64, 69]
      ],
      bas: [50, 0, 0, 50, 57, 0, 50, 0, 43, 0, 0, 43, 50, 0, 43, 0, 48, 0, 0, 48, 55, 0, 48, 0, 45, 0, 0, 45, 52, 0, 49, 0],
      melodi: [
        74, 77, 0, 81, 0, 79, 77, 74,
        71, 0, 74, 79, 0, 76, 74, 0,
        72, 76, 0, 79, 0, 83, 81, 79,
        76, 0, 73, 76, 81, 0, 79, 0
      ]
    },
    /* MALAM (19.00–05.59): backsound penenang ambient Rhodes + pad lembut & lonceng malam pelan */
    malam: {
      tempoMs: 540,
      akor: [
        [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67], [60, 64, 67, 71]
      ],
      bas: [45, 0, 0, 0, 0, 0, 52, 0, 41, 0, 0, 0, 0, 0, 48, 0, 43, 0, 0, 0, 0, 0, 50, 0, 48, 0, 0, 0, 0, 0, 52, 0],
      melodi: [
        69, 0, 0, 72, 0, 0, 71, 0,
        69, 0, 0, 65, 0, 0, 0, 0,
        67, 0, 0, 71, 0, 0, 72, 0,
        74, 0, 0, 72, 0, 0, 0, 0
      ]
    },
    /* RAMADAN (P249): feel mendalam, syahdu & hangat (Maqam Hijaz + pad oud + rebana halus) */
    ramadan: {
      tempoMs: 370,
      akor: [
        [62, 66, 69], [63, 67, 70], [67, 70, 74], [62, 66, 69]
      ],
      bas: [50, 0, 0, 57, 50, 0, 0, 0, 51, 0, 0, 58, 51, 0, 0, 0, 55, 0, 0, 62, 55, 0, 0, 0, 50, 0, 0, 57, 50, 0, 0, 0],
      melodi: [
        74, 0, 75, 78, 79, 0, 78, 75,
        74, 0, 72, 74, 75, 0, 0, 0,
        79, 0, 81, 82, 81, 79, 78, 75,
        74, 75, 78, 75, 74, 0, 0, 0
      ]
    },
    /* TAKBIRAN: Gema Takbir & Bedug Idulfitri */
    takbiran: {
      tempoMs: 300,
      akor: [
        [62, 65, 69], [62, 65, 69], [67, 70, 74], [62, 65, 69]
      ],
      bas: [50, 50, 0, 50, 57, 0, 50, 0, 50, 50, 0, 50, 53, 0, 50, 0, 55, 55, 0, 55, 58, 0, 55, 0, 50, 0, 57, 50, 50, 0, 0, 0],
      melodi: [
        74, 74, 77, 74, 0, 74, 74, 77,
        74, 0, 74, 77, 81, 79, 77, 0,
        79, 81, 82, 81, 79, 77, 76, 77,
        79, 77, 76, 74, 74, 0, 0, 0
      ]
    },
    /* IDULFITRI: Hangat, meriah silaturahmi & kemenangan (gambus cerah + marawis) */
    idulfitri: {
      tempoMs: 280,
      akor: [
        [62, 66, 69, 74], [67, 71, 74, 79], [69, 73, 76, 81], [62, 66, 69, 74]
      ],
      bas: [50, 0, 57, 0, 50, 0, 54, 0, 55, 0, 62, 0, 55, 0, 59, 0, 57, 0, 64, 0, 57, 0, 61, 0, 50, 0, 57, 50, 50, 0, 0, 0],
      melodi: [
        74, 78, 81, 0, 81, 79, 78, 76,
        79, 78, 74, 0, 74, 76, 78, 0,
        81, 83, 86, 0, 85, 83, 81, 79,
        78, 76, 74, 76, 74, 0, 0, 0
      ]
    },
    /* IDULADHA: Khidmat, agung & damai dengan ketukan bedug tenang */
    iduladha: {
      tempoMs: 350,
      akor: [
        [62, 65, 69], [65, 69, 72], [67, 70, 74], [62, 65, 69]
      ],
      bas: [50, 0, 0, 57, 50, 0, 53, 0, 53, 0, 0, 60, 53, 0, 57, 0, 55, 0, 0, 62, 55, 0, 58, 0, 50, 0, 57, 0, 50, 0, 0, 0],
      melodi: [
        74, 0, 77, 76, 74, 0, 72, 0,
        77, 0, 81, 79, 77, 0, 0, 0,
        79, 0, 82, 81, 79, 77, 76, 0,
        74, 0, 76, 74, 74, 0, 0, 0
      ]
    },
    /* TAHUN BARU ISLAM (1 Muharram): Shalawat lembut, tenang & penuh harapan */
    tahun_baru_islam: {
      tempoMs: 400,
      akor: [
        [60, 64, 67], [65, 69, 72], [62, 65, 69], [55, 59, 62]
      ],
      bas: [48, 0, 0, 55, 48, 0, 0, 0, 53, 0, 0, 60, 53, 0, 0, 0, 50, 0, 0, 57, 50, 0, 0, 0, 43, 0, 0, 50, 43, 0, 0, 0],
      melodi: [
        72, 0, 74, 76, 79, 0, 76, 0,
        77, 0, 76, 74, 72, 0, 0, 0,
        74, 0, 77, 76, 74, 0, 72, 0,
        71, 0, 74, 72, 72, 0, 0, 0
      ]
    },
    /* IMLEK (Chinatown Autentik): Tangga nada Pentatonik Cina (C-D-E-G-A) · Petikan Guzheng + Gong */
    imlek: {
      tempoMs: 285,
      akor: [
        [60, 64, 67, 72], [62, 67, 69, 74], [57, 60, 64, 69], [55, 60, 62, 67]
      ],
      bas: [48, 0, 55, 0, 48, 0, 52, 0, 50, 0, 57, 0, 50, 0, 55, 0, 45, 0, 52, 0, 45, 0, 48, 0, 43, 0, 50, 0, 48, 0, 0, 0],
      melodi: [
        79, 81, 84, 0, 81, 79, 76, 74,
        72, 74, 76, 79, 74, 0, 0, 0,
        76, 79, 81, 0, 79, 76, 74, 72,
        74, 76, 74, 72, 72, 0, 0, 0
      ]
    },
    /* CAP GO MEH (Parade Barongsai & Naga Chinatown): Pentatonik cepat + tabuhan tambur Barongsai & simbal */
    cap_go_meh: {
      tempoMs: 225,
      akor: [
        [60, 67, 72], [62, 69, 74], [64, 69, 76], [67, 72, 79]
      ],
      bas: [48, 0, 48, 55, 48, 0, 55, 0, 50, 0, 50, 57, 50, 0, 57, 0, 52, 0, 52, 57, 52, 0, 55, 0, 48, 55, 48, 55, 48, 0, 55, 0],
      melodi: [
        84, 81, 79, 81, 84, 0, 79, 76,
        74, 76, 79, 81, 79, 0, 76, 0,
        81, 84, 86, 84, 81, 79, 76, 74,
        76, 79, 81, 79, 84, 0, 0, 0
      ]
    },
    /* NATAL (23–31 Des): Hangat, damai, lonceng celesta Natal & harmoni penuh kasih */
    natal: {
      tempoMs: 340,
      akor: [
        [60, 64, 67, 72], [65, 69, 72, 77], [62, 67, 71, 74], [60, 64, 67, 72]
      ],
      bas: [48, 0, 0, 55, 48, 0, 52, 0, 53, 0, 0, 60, 53, 0, 57, 0, 55, 0, 0, 62, 55, 0, 59, 0, 48, 0, 55, 0, 48, 0, 0, 0],
      melodi: [
        76, 76, 76, 0, 76, 76, 76, 0,
        76, 79, 72, 74, 76, 0, 0, 0,
        77, 77, 77, 77, 77, 76, 76, 0,
        74, 74, 76, 74, 79, 0, 72, 0
      ]
    },
    /* TAHUN BARU (1–7 Jan): Semarak, optimis & meriah menyambut lembaran baru */
    tahun_baru: {
      tempoMs: 255,
      akor: [
        [60, 64, 67, 71], [67, 71, 74, 79], [69, 72, 76, 81], [65, 69, 72, 77]
      ],
      bas: [48, 0, 55, 48, 0, 55, 48, 0, 55, 0, 62, 55, 0, 62, 55, 0, 57, 0, 64, 57, 0, 64, 57, 0, 53, 0, 60, 53, 55, 0, 55, 0],
      melodi: [
        79, 0, 76, 79, 84, 0, 83, 79,
        83, 0, 79, 83, 86, 0, 84, 83,
        81, 0, 79, 81, 84, 0, 81, 79,
        77, 79, 81, 83, 84, 0, 0, 0
      ]
    }
  };

  function detakMusik() {
    if (!setelan.musik || !sudahInteraksi) return;
    if (!pastikanCtx()) return;
    var t = TEMA[suasanaAktif] || TEMA.pagi;
    var i = langkah % 32;
    var idxAkor = Math.floor(i / 8) % t.akor.length;
    var akor = t.akor[idxAkor];
    var durKetuk = t.tempoMs / 1000;

    /* Akor & perkusi pengiring khusus tiap suasana/event */
    if (suasanaAktif === 'pagi') {
      var nadaArp = akor[i % akor.length];
      mainNada(nadaArp, durKetuk * 1.6, 'triangle', 0.14, 0);
    } else if (suasanaAktif === 'buka') {
      if (i % 8 === 0 || i % 8 === 3 || i % 8 === 6) {
        for (var a = 0; a < akor.length; a++) mainNada(akor[a], durKetuk * 1.3, 'triangle', 0.11, a * 0.012);
      }
      if (i % 4 === 0) mainKetukan('kick', 0.18, 0);
      if (i % 8 === 2 || i % 8 === 5 || i % 8 === 7) mainKetukan('rim', 0.09, 0);
    } else if (suasanaAktif === 'ramadan' || suasanaAktif === 'iduladha' || suasanaAktif === 'tahun_baru_islam') {
      /* Pad mendalam + petikan oud & rebana lembut */
      if (i % 8 === 0) {
        for (var rm = 0; rm < akor.length; rm++) mainNada(akor[rm], durKetuk * 5.2, 'sine', 0.12, rm * 0.025);
      } else if (i % 4 === 2) {
        mainNada(akor[i % akor.length], durKetuk * 1.5, 'triangle', 0.10, 0);
      }
      if (i % 8 === 0 || i % 8 === 5) mainKetukan('kick', 0.16, 0);
      if (i % 8 === 3 || i % 8 === 7) mainKetukan('rim', 0.07, 0);
    } else if (suasanaAktif === 'takbiran' || suasanaAktif === 'idulfitri') {
      /* Tabuhan bedug & marawis meriah */
      if (i % 4 === 0) {
        for (var tk = 0; tk < akor.length; tk++) mainNada(akor[tk], durKetuk * 2.4, 'triangle', 0.13, tk * 0.015);
      }
      if (i % 4 === 0 || i % 8 === 1 || i % 8 === 6) mainKetukan('kick', suasanaAktif === 'takbiran' ? 0.28 : 0.21, 0);
      if (i % 2 === 1) mainKetukan('rim', 0.10, 0);
    } else if (suasanaAktif === 'imlek' || suasanaAktif === 'cap_go_meh') {
      /* Petikan Guzheng cepat + aksen Gong Chinatown + tambur Barongsai saat Cap Go Meh */
      mainNada(akor[i % akor.length] + (i % 2 === 0 ? 0 : 12), durKetuk * 1.25, 'triangle', 0.12, 0);
      if (i % 16 === 0) {
        /* Suara gong resonan hangat */
        mainNada(48, durKetuk * 6.0, 'sine', 0.20, 0);
        mainNada(55, durKetuk * 4.5, 'triangle', 0.09, 0.02);
      }
      if (suasanaAktif === 'cap_go_meh') {
        if (i % 4 === 0 || i % 8 === 2 || i % 8 === 6) mainKetukan('kick', 0.26, 0);
        if (i % 2 === 1) mainKetukan('rim', 0.13, 0);
      } else {
        if (i % 8 === 0) mainKetukan('kick', 0.14, 0);
        if (i % 8 === 4) mainKetukan('rim', 0.08, 0);
      }
    } else if (suasanaAktif === 'natal') {
      /* Celesta lonceng Natal hangat + pad lembut */
      if (i % 8 === 0) {
        for (var nt = 0; nt < akor.length; nt++) mainNada(akor[nt], durKetuk * 5.0, 'sine', 0.11, nt * 0.02);
      }
      if (i % 4 === 0 || i % 4 === 2) mainNada(akor[(i / 2) % akor.length] + 12, durKetuk * 1.6, 'sine', 0.08, 0.01);
    } else if (suasanaAktif === 'tahun_baru') {
      /* Semarak Tahun Baru: akor cerah + beat ringan + kilau bell */
      if (i % 4 === 0) {
        for (var tb = 0; tb < akor.length; tb++) mainNada(akor[tb], durKetuk * 2.0, 'triangle', 0.12, tb * 0.01);
      }
      if (i % 4 === 0) mainKetukan('kick', 0.20, 0);
      if (i % 4 === 2) mainKetukan('rim', 0.10, 0);
      if (i % 8 === 6) mainNada(akor[akor.length - 1] + 12, durKetuk * 1.5, 'sine', 0.09, 0);
    } else {
      /* MALAM PENENANG (19.00–05.59): pad Rhodes super lembut & menenangkan */
      if (i % 8 === 0) {
        for (var m = 0; m < akor.length; m++) {
          mainNada(akor[m], durKetuk * 7.2, 'sine', 0.10, m * 0.04);
        }
      } else if (i % 8 === 4) {
        mainNada(akor[1] + 12, durKetuk * 3.0, 'sine', 0.055, 0);
      }
    }

    /* Bas */
    var nadaBas = t.bas[i];
    if (nadaBas) {
      mainNada(nadaBas, durKetuk * (suasanaAktif === 'malam' ? 4.2 : 1.8), 'sine', suasanaAktif === 'malam' ? 0.14 : (suasanaAktif === 'buka' || suasanaAktif === 'cap_go_meh' ? 0.23 : 0.19), 0);
    }

    /* Melodi utama */
    var nadaMel = t.melodi[i];
    if (nadaMel) {
      var warnaMel = (suasanaAktif === 'buka' || suasanaAktif === 'imlek' || suasanaAktif === 'cap_go_meh' || suasanaAktif === 'idulfitri') ? 'triangle' : 'sine';
      var volMel = suasanaAktif === 'malam' ? 0.11 : (suasanaAktif === 'buka' || suasanaAktif === 'cap_go_meh' ? 0.2 : 0.17);
      mainNada(nadaMel, durKetuk * (suasanaAktif === 'malam' ? 2.6 : 1.85), warnaMel, volMel, 0.01);
      if (suasanaAktif === 'pagi' || suasanaAktif === 'natal' || suasanaAktif === 'tahun_baru') {
        mainNada(nadaMel + 12, durKetuk * 0.85, 'sine', 0.06, 0.015);
      }
    }

    langkah = (langkah + 1) % 32;
    timerMusik = setTimeout(detakMusik, t.tempoMs);
  }

  function mulaiLoop() {
    if (timerMusik) { clearTimeout(timerMusik); timerMusik = null; }
    if (setelan.musik && sudahInteraksi) {
      detakMusik();
    }
  }

  /* Ganti suasana otomatis dari main.js: 'pagi' | 'buka' | 'malam' */
  function suasana(nama) {
    if (!TEMA[nama] || nama === suasanaAktif) return;
    suasanaAktif = nama;
    langkah = 0;
    if (setelan.musik && sudahInteraksi) mulaiLoop();
  }

  /* ---------- P252 (Poin 1, 2 & 3): Mesin Kendaraan Realistis, Cuaca, Lalu Lintas, Petir Nyata & SFX Karakter ---------- */
  var _bufWhite = null, _bufPink = null, _bufBrown = null;
  function pastikanNoiseBuf() {
    if (!ctx) return;
    if (_bufWhite && _bufPink && _bufBrown) return;
    var sr = ctx.sampleRate, len = sr * 3;
    _bufWhite = ctx.createBuffer(1, len, sr);
    _bufPink = ctx.createBuffer(1, len, sr);
    _bufBrown = ctx.createBuffer(1, len, sr);
    var dw = _bufWhite.getChannelData(0), dp = _bufPink.getChannelData(0), db = _bufBrown.getChannelData(0);
    var p0 = 0, p1 = 0, p2 = 0, p3 = 0, p4 = 0, p5 = 0, p6 = 0, br = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      dw[i] = w;
      /* Paul Kellet pink noise filter */
      p0 = 0.99886 * p0 + w * 0.0555179;
      p1 = 0.99332 * p1 + w * 0.0750759;
      p2 = 0.96900 * p2 + w * 0.1538520;
      p3 = 0.86650 * p3 + w * 0.3104856;
      p4 = 0.55000 * p4 + w * 0.5329522;
      p5 = -0.7616 * p5 - w * 0.0168980;
      dp[i] = (p0 + p1 + p2 + p3 + p4 + p5 + p6 + w * 0.5362) * 0.11;
      p6 = w * 0.115926;
      br = (br + 0.024 * w) / 1.024;
      db[i] = Math.max(-1, Math.min(1, br * 3.6));
    }
  }

  /* Generator efek suara noise pendek dengan filter */
  function mainNoise(bufJenis, dur, fltType, freq0, freq1, q, vol, tunda, attack) {
    if (!ctx || !masterEfek) return;
    pastikanNoiseBuf();
    var buf = bufJenis === 'white' ? _bufWhite : bufJenis === 'brown' ? _bufBrown : _bufPink;
    var t0 = ctx.currentTime + (tunda || 0);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    var flt = ctx.createBiquadFilter();
    flt.type = fltType || 'bandpass';
    flt.Q.value = q || 1.0;
    flt.frequency.setValueAtTime(Math.max(25, freq0 || 600), t0);
    if (freq1 && freq1 !== freq0) flt.frequency.exponentialRampToValueAtTime(Math.max(25, freq1), t0 + dur);
    var gn = ctx.createGain();
    var atk = Math.min(dur * 0.4, attack != null ? attack : 0.012);
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(Math.max(0.001, vol || 0.2), t0 + atk);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt); flt.connect(gn); gn.connect(masterEfek);
    src.start(t0, Math.random() * 1.8);
    src.stop(t0 + dur + 0.04);
  }


  /* ================= P489: Mesin SFX profesional (sintesis terkendali, tanpa berkas audio) =================
     Prinsip: tidak ada sapuan nada rendah yang lambat (sumber bunyi "kentut"), derau selalu baru & tanpa resonansi berlebih,
     bunyi logam/denting memakai FM, ruang diberi gema konvolusi agar terdengar alami. */
  var sendRvb = null, rvbSiap = false;
  function buatReverb(tujuan) {
    try {
      var sr = ctx.sampleRate, len = Math.floor(sr * 2.6), ir = ctx.createBuffer(2, len, sr);
      for (var ch = 0; ch < 2; ch++) {
        var d = ir.getChannelData(ch), lp = 0;
        for (var i = 0; i < len; i++) {
          var tt = i / sr, k = Math.min(1, 0.25 + tt * 1.6); /* makin lama makin redup & makin "gelap" */
          lp = lp + (Math.random() * 2 - 1 - lp) * (0.9 - 0.75 * Math.min(1, tt / 2.2));
          d[i] = lp * Math.pow(1 - i / len, 2.6) * (tt < 0.012 ? tt / 0.012 : 1) * k * 0.9;
        }
      }
      var cv = ctx.createConvolver(); cv.buffer = ir;
      var gR = ctx.createGain(); gR.gain.value = 0.55;
      sendRvb = ctx.createGain(); sendRvb.gain.value = 1;
      sendRvb.connect(cv); cv.connect(gR); gR.connect(masterEfek);
      rvbSiap = true;
    } catch (e) { sendRvb = null; }
  }
  function keluar(node, rvb) { node.connect(masterEfek); if (rvb && sendRvb) { var gs = ctx.createGain(); gs.gain.value = rvb; node.connect(gs); gs.connect(sendRvb); } }
  /* nada dengan amplop & pilihan glide cepat (glide hanya untuk nada tinggi/cepat) */
  function nada(f, t0, dur, vol, o) {
    o = o || {};
    var os = ctx.createOscillator(), g = ctx.createGain(), akhir = t0 + dur;
    os.type = o.tipe || 'sine';
    os.frequency.setValueAtTime(f, t0);
    if (o.f1) os.frequency.exponentialRampToValueAtTime(o.f1, t0 + (o.glide || dur));
    if (o.vib) { var lv = ctx.createOscillator(), lg = ctx.createGain(); lv.frequency.value = o.vib; lg.gain.value = o.vibAmt || f * 0.01; lv.connect(lg); lg.connect(os.frequency); lv.start(t0); lv.stop(akhir + 0.05); }
    var atk = o.atk != null ? o.atk : 0.005;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + atk);
    if (o.tahan) g.gain.setValueAtTime(vol, t0 + atk + o.tahan);
    g.gain.exponentialRampToValueAtTime(0.0001, akhir);
    var ujung = g;
    if (o.lp || o.bp || o.hp) { var fl = ctx.createBiquadFilter(); fl.type = o.lp ? 'lowpass' : o.bp ? 'bandpass' : 'highpass'; fl.frequency.value = o.lp || o.bp || o.hp; fl.Q.value = o.q || 0.7; os.connect(fl); fl.connect(g); } else os.connect(g);
    keluar(ujung, o.rvb);
    os.start(t0); os.stop(akhir + 0.03);
    return os;
  }
  /* lonceng/denting logam FM — koin, notifikasi, kasir */
  function lonceng(f, t0, dur, vol, o) {
    o = o || {};
    var c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = f; m.frequency.value = f * (o.rasio || 3.5);
    var idx = f * (o.indeks || 2.2);
    mg.gain.setValueAtTime(idx, t0); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t0 + dur * 0.6);
    m.connect(mg); mg.connect(c.frequency);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    c.connect(g); keluar(g, o.rvb != null ? o.rvb : 0.25);
    c.start(t0); m.start(t0); c.stop(t0 + dur + 0.05); m.stop(t0 + dur + 0.05);
  }
  /* marimba/kalimba lembut — nada pemberitahuan musikal */
  function marimba(f, t0, vol, rvb) {
    nada(f, t0, 0.42, vol, { atk: 0.003, rvb: rvb });
    nada(f * 4, t0, 0.09, vol * 0.25, { atk: 0.002 });
    nada(f * 10, t0, 0.03, vol * 0.08, { atk: 0.001 });
  }
  /* derau baru (tidak berulang) dengan filter statis/geser & amplop */
  var _bufDerau = {};
  function bufDerau(jenis) {
    if (_bufDerau[jenis]) return _bufDerau[jenis];
    var sr = ctx.sampleRate, len = sr * 4, b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0), lst = 0, p = [0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      if (jenis === 'brown') { lst = (lst + 0.02 * w) / 1.02; d[i] = lst * 3.5; }
      else if (jenis === 'pink') { p[0] = 0.99886 * p[0] + w * 0.0555179; p[1] = 0.99332 * p[1] + w * 0.0750759; p[2] = 0.969 * p[2] + w * 0.153852; p[3] = 0.8665 * p[3] + w * 0.3104856; p[4] = 0.55 * p[4] + w * 0.5329522; p[5] = -0.7616 * p[5] - w * 0.016898; d[i] = (p[0] + p[1] + p[2] + p[3] + p[4] + p[5] + p[6] + w * 0.5362) * 0.11; p[6] = w * 0.115926; }
      else d[i] = w;
    }
    _bufDerau[jenis] = b; return b;
  }
  function derau(t0, dur, vol, o) {
    o = o || {};
    var src = ctx.createBufferSource(); src.buffer = bufDerau(o.jenis || 'white');
    var fl = ctx.createBiquadFilter(); fl.type = o.tipe || 'bandpass'; fl.Q.value = o.q || 0.8;
    fl.frequency.setValueAtTime(o.f || 1000, t0);
    if (o.f1) fl.frequency.exponentialRampToValueAtTime(o.f1, t0 + (o.geser || dur));
    var g = ctx.createGain(), atk = o.atk != null ? o.atk : 0.004, rel = o.rel != null ? o.rel : dur;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + atk);
    if (o.tahan) g.gain.setValueAtTime(vol, t0 + atk + o.tahan);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(atk + 0.005, rel));
    var ujung = fl;
    if (o.tipe2) { var f2 = ctx.createBiquadFilter(); f2.type = o.tipe2; f2.frequency.value = o.f2 || 6000; f2.Q.value = 0.7; fl.connect(f2); ujung = f2; }
    src.connect(fl); ujung.connect(g);
    if (o.am) { var lv = ctx.createOscillator(), lg = ctx.createGain(), ga = ctx.createGain(); lv.frequency.value = o.am; lg.gain.value = o.amAmt || 0.5; ga.gain.value = 1 - (o.amAmt || 0.5) * 0.5; lv.connect(lg); lg.connect(ga.gain); g.connect(ga); keluar(ga, o.rvb); lv.start(t0); lv.stop(t0 + dur + 0.05); }
    else keluar(g, o.rvb);
    src.start(t0, Math.random() * 3); src.stop(t0 + dur + 0.05);
  }
  /* gelombang denyut (pulse train) untuk letupan pembakaran mesin */
  var _gelPulse = null;
  function gelPulse() {
    if (_gelPulse) return _gelPulse;
    var n = 56, re = new Float32Array(n), im = new Float32Array(n), dty = 0.12;
    for (var k = 1; k < n; k++) { var x = Math.PI * k * dty; re[k] = (Math.sin(x) / x) * Math.pow(k, -0.12); }
    _gelPulse = ctx.createPeriodicWave(re, im, { disableNormalization: false });
    return _gelPulse;
  }
  /* letupan mesin sekali jalan (starter tertangkap, gas digeber): kurva = [[detik, Hz letupan], ...] */
  var PROFIL_MESIN = {
    motor4t: { r: [210, 520, 1500], q: [2.2, 2.6, 1.2], g: [1, 0.55, 0.18], lp: 2600, vol: 0.30 },
    motor2t: { r: [380, 900, 2400], q: [2.8, 3.0, 1.4], g: [0.8, 0.7, 0.3], lp: 4200, vol: 0.26 },
    mobil:   { r: [120, 340, 980], q: [1.8, 2.2, 1.0], g: [1, 0.45, 0.12], lp: 1700, vol: 0.32 },
    truk:    { r: [90, 260, 760], q: [1.6, 2.0, 1.0], g: [1, 0.6, 0.2], lp: 1300, vol: 0.38 },
    kapal:   { r: [70, 190, 520], q: [1.5, 1.8, 1.0], g: [1, 0.5, 0.15], lp: 900, vol: 0.36 }
  };
  function mesinSekali(tipe, t0, kurva, vol) {
    var pf = PROFIL_MESIN[tipe] || PROFIL_MESIN.motor4t, os = ctx.createOscillator();
    os.setPeriodicWave(gelPulse());
    os.frequency.setValueAtTime(kurva[0][1], t0);
    for (var i = 1; i < kurva.length; i++) os.frequency.linearRampToValueAtTime(kurva[i][1], t0 + kurva[i][0]);
    var dur = kurva[kurva.length - 1][0], mix = ctx.createGain(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), sh = ctx.createWaveShaper();
    mix.gain.value = 1;
    for (var j = 0; j < 3; j++) { var bp = ctx.createBiquadFilter(), gb = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = pf.r[j]; bp.Q.value = pf.q[j]; gb.gain.value = pf.g[j]; os.connect(bp); bp.connect(gb); gb.connect(mix); }
    sh.curve = kurvaLunak(); lp.type = 'lowpass'; lp.frequency.value = pf.lp;
    mix.connect(sh); sh.connect(lp); lp.connect(g);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime((vol || 1) * pf.vol, t0 + 0.04);
    g.gain.setValueAtTime((vol || 1) * pf.vol, t0 + dur - 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    keluar(g, 0.08); os.start(t0); os.stop(t0 + dur + 0.05);
  }
  var _kurvaLunak = null;
  function kurvaLunak() { if (_kurvaLunak) return _kurvaLunak; var n = 512, c = new Float32Array(n); for (var i = 0; i < n; i++) { var x = i * 2 / n - 1; c[i] = Math.tanh(x * 1.8); } return (_kurvaLunak = c); }
  /* motor starter listrik: dengung "ngiiing" dengan ketukan gigi */
  function starter(t0, dur, f, vol, ketuk) {
    nada(f, t0, dur, vol, { tipe: 'square', atk: 0.02, tahan: dur * 0.6, bp: f * 2.4, q: 1.2, f1: f * 1.15, glide: dur });
    derau(t0, dur, vol * 0.8, { f: 1800, q: 1.4, atk: 0.02, tahan: dur * 0.6, am: ketuk || 16, amAmt: 0.9 });
  }

  var SFX = {
    tap: function (t) { derau(t, 0.022, 0.11, { tipe: 'highpass', f: 3200, atk: 0.001 }); nada(1900, t, 0.035, 0.045, { atk: 0.001 }); },
    buka_hp: function (t) { derau(t, 0.16, 0.07, { f: 700, f1: 2600, q: 1.1, atk: 0.03 }); nada(1046, t + 0.02, 0.09, 0.05, { atk: 0.004 }); nada(1568, t + 0.07, 0.14, 0.05, { atk: 0.004, rvb: 0.15 }); },
    tutup_lembar: function (t) { derau(t, 0.13, 0.08, { f: 2400, f1: 700, q: 1.1, atk: 0.02 }); },
    notif: function (t) { lonceng(1568, t, 0.5, 0.09, { indeks: 1.2, rasio: 2.0, rvb: 0.2 }); },
    pesan: function (t) { lonceng(1318, t, 0.45, 0.10, { indeks: 1.4, rasio: 2.0 }); lonceng(1976, t + 0.11, 0.7, 0.10, { indeks: 1.4, rasio: 2.0 }); },
    order: function (t) { marimba(784, t, 0.22, 0.2); marimba(1046, t + 0.12, 0.22, 0.2); marimba(1318, t + 0.24, 0.24, 0.3); marimba(1568, t + 0.36, 0.2, 0.35); },
    koin: function (t) { [0, 0.05, 0.11].forEach(function (dl, i) { lonceng(2600 + i * 420 + Math.random() * 200, t + dl, 0.35, 0.07, { rasio: 2.76, indeks: 1.8, rvb: 0.15 }); }); },
    bayar: function (t) { SFX.koin(t); derau(t, 0.06, 0.06, { tipe: 'highpass', f: 5000, atk: 0.001 }); },
    beli: function (t) { /* mesin kasir: klik mekanis, laci, lalu "kring!" */
      derau(t, 0.025, 0.14, { f: 1700, q: 3, atk: 0.001 }); derau(t + 0.05, 0.03, 0.12, { f: 1200, q: 3, atk: 0.001 });
      derau(t + 0.1, 0.09, 0.16, { tipe: 'lowpass', f: 420, atk: 0.003, jenis: 'pink' });
      lonceng(2093, t + 0.14, 1.1, 0.13, { rasio: 2.0, indeks: 2.6, rvb: 0.3 }); lonceng(3136, t + 0.145, 0.9, 0.07, { rasio: 2.0, indeks: 1.8 });
      [0.2, 0.26, 0.33].forEach(function (dl) { lonceng(3500 + Math.random() * 900, t + dl, 0.22, 0.04, { rasio: 2.76, indeks: 1.5 }); });
    },
    salah: function (t) { nada(392, t, 0.1, 0.09, { tipe: 'square', lp: 1600, atk: 0.003, tahan: 0.05 }); nada(311, t + 0.13, 0.16, 0.09, { tipe: 'square', lp: 1400, atk: 0.003, tahan: 0.08 }); },
    buka: function (t) { /* lonceng pintu toko */ lonceng(1760, t, 0.9, 0.09, { rasio: 2.4, indeks: 1.6, rvb: 0.3 }); lonceng(1397, t + 0.16, 1.0, 0.08, { rasio: 2.4, indeks: 1.6, rvb: 0.3 }); },
    tutup: function (t) { lonceng(1397, t, 0.7, 0.08, { rasio: 2.4, indeks: 1.4, rvb: 0.25 }); lonceng(1047, t + 0.18, 1.0, 0.08, { rasio: 2.4, indeks: 1.4, rvb: 0.3 }); },
    racik: function (t) { derau(t, 0.45, 0.07, { f: 1300, f1: 900, q: 1.6, atk: 0.04, am: 23, amAmt: 0.6 }); lonceng(2637, t + 0.4, 0.4, 0.06, { rasio: 2.76, indeks: 1.2 }); },
    cas: function (t) { derau(t, 0.015, 0.12, { f: 2600, q: 2, atk: 0.001 }); lonceng(1046, t + 0.06, 0.35, 0.08, { indeks: 0.9, rasio: 2 }); lonceng(1568, t + 0.16, 0.55, 0.09, { indeks: 0.9, rasio: 2, rvb: 0.2 }); },
    klakson: function (t) { /* klakson dua nada "tin-tin" */
      [0, 0.24].forEach(function (dl) {
        var a = ctx.createOscillator(), b = ctx.createOscillator(), sh = ctx.createWaveShaper(), bp = ctx.createBiquadFilter(), g = ctx.createGain(), t0 = t + dl;
        a.type = 'square'; b.type = 'square'; a.frequency.value = 415; b.frequency.value = 494; sh.curve = kurvaLunak(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.6;
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.09, t0 + 0.012); g.gain.setValueAtTime(0.09, t0 + 0.14); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.19);
        a.connect(sh); b.connect(sh); sh.connect(bp); bp.connect(g); keluar(g, 0.12); a.start(t0); b.start(t0); a.stop(t0 + 0.22); b.stop(t0 + 0.22);
      });
    },
    motor: function (t) { duckMusik(1.3); starter(t, 0.42, 180, 0.07, 18); mesinSekali('motor4t', t + 0.36, [[0, 14], [0.18, 30], [0.42, 58], [0.75, 22], [1.1, 14]], 1); },
    mobil_start: function (t) { duckMusik(1.6); starter(t, 0.75, 110, 0.06, 7); mesinSekali('mobil', t + 0.68, [[0, 22], [0.25, 55], [0.55, 70], [0.95, 30], [1.3, 27]], 1); },
    truk_start: function (t) { duckMusik(1.9); starter(t, 0.9, 85, 0.07, 5); mesinSekali('truk', t + 0.82, [[0, 20], [0.3, 42], [0.7, 46], [1.1, 32], [1.45, 30]], 1); derau(t + 1.9, 0.55, 0.12, { tipe: 'highpass', f: 2800, atk: 0.01, rvb: 0.15 }); },
    kapal: function (t) { duckMusik(2.6); /* klakson kapal: tiga harmoni berat + gema pelabuhan */
      [[98, 0.2], [147, 0.12], [196, 0.08]].forEach(function (h) { nada(h[0], t, 2.1, h[1], { tipe: 'sawtooth', lp: 750, q: 0.8, atk: 0.12, tahan: 1.5, vib: 4.5, vibAmt: 0.6, rvb: 0.6 }); });
      derau(t + 0.05, 1.8, 0.08, { jenis: 'brown', tipe: 'lowpass', f: 300, atk: 0.3, rvb: 0.2 });
    },
    lubang: function (t) { lubangSfx(t, 'mobil', 0.9, false); },
    makan: function (t) { for (var i = 0; i < 6; i++) { var dl = i * 0.075 + Math.random() * 0.03 + (i >= 3 ? 0.18 : 0); derau(t + dl, 0.045, 0.09 + Math.random() * 0.05, { f: 2600 + Math.random() * 3200, q: 1.3, atk: 0.002 }); derau(t + dl, 0.03, 0.05, { tipe: 'lowpass', f: 380, atk: 0.002, jenis: 'pink' }); } },
    minum: function (t) { [0, 0.34].forEach(function (dl) { derau(t + dl, 0.11, 0.09, { f: 420, q: 2.2, atk: 0.01, jenis: 'pink' }); nada(520, t + dl + 0.03, 0.07, 0.05, { f1: 980, glide: 0.05, atk: 0.004 }); nada(700, t + dl + 0.09, 0.05, 0.035, { f1: 1200, glide: 0.04, atk: 0.003 }); }); derau(t + 0.75, 0.38, 0.05, { f: 1100, q: 0.9, atk: 0.06, jenis: 'pink' }); },
    mandi: function (t) { derau(t, 1.5, 0.12, { tipe: 'bandpass', f: 3600, q: 0.45, atk: 0.12, tahan: 0.9, am: 11, amAmt: 0.25, rvb: 0.2 }); derau(t, 1.5, 0.06, { f: 900, q: 0.6, atk: 0.15, tahan: 0.9, jenis: 'pink', rvb: 0.15 }); for (var i = 0; i < 6; i++) nada(2200 + Math.random() * 2200, t + 0.2 + Math.random() * 1.1, 0.04, 0.02, { f1: 3200 + Math.random() * 1500, glide: 0.03, atk: 0.002 }); },
    wc: function (t) { derau(t, 0.08, 0.1, { f: 1500, q: 3, atk: 0.002 }); derau(t + 0.05, 1.7, 0.16, { f: 1100, f1: 260, geser: 1.5, q: 0.9, atk: 0.15, am: 4.5, amAmt: 0.45, jenis: 'pink', rvb: 0.3 }); for (var i = 0; i < 7; i++) nada(260 + Math.random() * 300, t + 0.4 + i * 0.15 + Math.random() * 0.05, 0.06, 0.04, { f1: 600 + Math.random() * 400, glide: 0.05, atk: 0.004 }); derau(t + 1.6, 1.0, 0.05, { tipe: 'highpass', f: 2500, atk: 0.2 }); },
    tidur: function (t) { [1047, 880, 784, 659].forEach(function (f, i) { lonceng(f, t + i * 0.28, 1.4, 0.06, { indeks: 0.6, rasio: 2, rvb: 0.5 }); }); },
    sapa: function (t) { [0, 0.11, 0.2].forEach(function (dl, i) { var f = [520, 680, 600][i] * (0.92 + Math.random() * 0.16); nada(f, t + dl, 0.09, 0.06, { f1: f * 1.25, glide: 0.06, atk: 0.008, vib: 28, vibAmt: 9 }); }); },
    olahraga: function (t) { derau(t, 0.3, 0.09, { f: 400, f1: 2400, q: 1.2, atk: 0.05 }); nada(2850, t + 0.32, 0.38, 0.06, { vib: 32, vibAmt: 70, atk: 0.01, tahan: 0.22, rvb: 0.2 }); },
    adzan: function (t) { duckMusik(3.4);
      var kontur = [[0, 294], [0.4, 311], [0.9, 370], [1.4, 392], [1.9, 370], [2.4, 311], [2.9, 294]];
      var os = ctx.createOscillator(), f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(), g = ctx.createGain(), mx = ctx.createGain(), lv = ctx.createOscillator(), lg = ctx.createGain();
      os.type = 'sawtooth'; kontur.forEach(function (k, i) { if (!i) os.frequency.setValueAtTime(k[1], t); else os.frequency.linearRampToValueAtTime(k[1], t + k[0]); });
      lv.frequency.value = 5.2; lg.gain.value = 4; lv.connect(lg); lg.connect(os.frequency);
      f1.type = 'bandpass'; f1.frequency.value = 720; f1.Q.value = 5; f2.type = 'bandpass'; f2.frequency.value = 1150; f2.Q.value = 6;
      os.connect(f1); os.connect(f2); f1.connect(mx); f2.connect(mx); mx.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.22, t + 0.3); g.gain.setValueAtTime(0.2, t + 2.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      keluar(g, 0.9); os.start(t); lv.start(t); os.stop(t + 3.3); lv.stop(t + 3.3);
    },
    sahur: function (t) { /* bedug + kentongan keliling */
      [0, 0.32, 0.64, 1.2, 1.52].forEach(function (dl) { nada(120, t + dl, 0.55, 0.32, { f1: 74, glide: 0.04, atk: 0.002, rvb: 0.4 }); derau(t + dl, 0.05, 0.14, { tipe: 'lowpass', f: 260, atk: 0.001, jenis: 'pink' }); });
      [0.84, 0.96, 1.08, 1.84, 1.96].forEach(function (dl) { derau(t + dl, 0.07, 0.16, { f: 1150, q: 9, atk: 0.001 }); nada(1150, t + dl, 0.08, 0.06, { atk: 0.001 }); });
    },
    ibadah: function (t) { [523, 659, 784].forEach(function (f, i) { lonceng(f, t + i * 0.06, 2.2, 0.05, { indeks: 0.5, rasio: 2, rvb: 0.7 }); }); },
    meriah: function (t) { derau(t, 0.08, 0.2, { tipe: 'highpass', f: 1200, atk: 0.001, rvb: 0.2 }); for (var i = 0; i < 10; i++) derau(t + 0.05 + Math.random() * 0.5, 0.012, 0.06, { tipe: 'highpass', f: 3000, atk: 0.001 });
      [1047, 1319, 1568, 2093].forEach(function (f, i) { marimba(f, t + 0.12 + i * 0.07, 0.14, 0.3); }); derau(t + 0.2, 0.9, 0.04, { f: 6000, q: 0.5, atk: 0.1, am: 17, amAmt: 0.8 }); },
    petir: function (t) { duckMusik(4);
      /* 1) retakan listrik: puluhan impuls pendek acak */
      for (var i = 0; i < 34; i++) { var dl = Math.pow(Math.random(), 1.6) * 0.32; derau(t + dl, 0.006 + Math.random() * 0.012, 0.3 * (1 - dl / 0.4), { tipe: 'highpass', f: 1200 + Math.random() * 2500, atk: 0.0005, rvb: 0.4 }); }
      /* 2) dentuman tekanan udara (tanpa sapuan nada) */
      derau(t + 0.02, 1.5, 0.85, { jenis: 'brown', tipe: 'lowpass', f: 280, q: 0.5, atk: 0.015, rvb: 0.6 });
      derau(t + 0.02, 0.7, 0.22, { jenis: 'pink', tipe: 'lowpass', f: 900, q: 0.5, atk: 0.01, rvb: 0.5 });
      /* 3) gemuruh bergulung dari langit */
      for (var j = 0; j < 7; j++) derau(t + 0.4 + j * 0.42 + Math.random() * 0.35, 1.6 + Math.random() * 1.0, 0.36 - j * 0.035, { jenis: 'brown', tipe: 'lowpass', f: 150 + Math.random() * 60, q: 0.5, atk: 0.35, am: 1.2 + Math.random() * 2, amAmt: 0.6, rvb: 0.7 });
    },
    gemuruh: function (t) { for (var j = 0; j < 5; j++) derau(t + j * 0.5 + Math.random() * 0.35, 2.0 + Math.random() * 0.9, 0.26 - j * 0.035, { jenis: 'brown', tipe: 'lowpass', f: 110 + Math.random() * 40, q: 0.5, atk: 0.5, am: 0.8 + Math.random() * 1.5, amAmt: 0.6, rvb: 0.7 }); }
  };
  SFX.saji = SFX.bayar; SFX.gas = SFX.motor; SFX.air = SFX.mandi; SFX.ngobrol = SFX.sapa; SFX.kapal_klakson = SFX.kapal;
  /* lubang jalan: hentakan cepat (bukan sapuan lambat) + derik bodi */
  function lubangSfx(t, tipe, berat, tanah) {
    var b = Math.max(0.35, Math.min(1.4, berat || 0.8)), isTruk = tipe === 'truk' || tipe === 'pikap', isCar = tipe === 'mobil' || isTruk;
    nada(isTruk ? 95 : isCar ? 110 : 140, t, 0.09, 0.22 * b, { f1: isTruk ? 60 : 70, glide: 0.035, atk: 0.002 });
    derau(t, 0.07, 0.16 * b, { tipe: 'lowpass', f: isCar ? 320 : 480, atk: 0.002, jenis: 'pink' });
    [0.03, 0.07, 0.12].forEach(function (dl, i) { derau(t + dl, 0.025, (isTruk ? 0.1 : 0.06) * b * (1 - i * 0.25), { f: isTruk ? 900 : 1500 + Math.random() * 800, q: 3.5, atk: 0.001 }); });
    if (tanah) for (var k = 0; k < 6; k++) derau(t + 0.02 + Math.random() * 0.15, 0.015, 0.05 * b, { tipe: 'highpass', f: 2500 + Math.random() * 2500, atk: 0.001 });
  }

  /* 1. Suara lubang jalan, suspensi & getaran bak/box truk atau mobil di jalan rusak/tanah */
  function bunyiLubang(tipe, berat, tanah) {
    if (!setelan.efek || !sudahInteraksi || !pastikanCtx()) return;
    lubangSfx(ctx.currentTime, tipe, berat, tanah);
  }

  /* 2. Sintesis Mesin Kendaraan Realistis (Pulse-Combustion + Knalpot + Ban/Ombak) */
  var _eng = null, _engLastLubang = 0;
  function buatKurvaKnalpot() {
    var n = 256, curve = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * 2.4 + 0.18 * x * x);
    }
    return curve;
  }
  function pastikanMesinNodes() {
    if (_eng || !ctx || !masterEfek) return _eng;
    pastikanNoiseBuf();
    /* P489: model letupan pembakaran — gelombang denyut pada frekuensi letupan (RPM x silinder) membangkitkan 3 resonansi knalpot/bodi */
    var os = ctx.createOscillator(); os.setPeriodicWave(gelPulse()); os.frequency.value = 12;
    var mix = ctx.createGain(), sh = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), gEng = ctx.createGain();
    var bps = [], gbs = [];
    for (var j = 0; j < 3; j++) { var bp = ctx.createBiquadFilter(), gb = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = [200, 500, 1400][j]; bp.Q.value = [2.2, 2.6, 1.2][j]; gb.gain.value = [1, 0.5, 0.15][j]; os.connect(bp); bp.connect(gb); gb.connect(mix); bps.push(bp); gbs.push(gb); }
    sh.curve = kurvaLunak(); lp.type = 'lowpass'; lp.frequency.value = 2000; gEng.gain.value = 0.0001;
    mix.connect(sh); sh.connect(lp); lp.connect(gEng); gEng.connect(masterEfek);
    /* desis mekanis/knalpot yang berdenyut mengikuti letupan */
    var exhSrc = ctx.createBufferSource(); exhSrc.buffer = _bufBrown; exhSrc.loop = true;
    var exhFlt = ctx.createBiquadFilter(); exhFlt.type = 'bandpass'; exhFlt.frequency.value = 600; exhFlt.Q.value = 0.9;
    var gExh = ctx.createGain(); gExh.gain.value = 0.0001;
    var gAm = ctx.createGain(); gAm.gain.value = 0.7; var amDepth = ctx.createGain(); amDepth.gain.value = 0.3;
    os.connect(amDepth); amDepth.connect(gAm.gain);
    exhSrc.connect(exhFlt); exhFlt.connect(gAm); gAm.connect(gExh); gExh.connect(masterEfek);
    /* dengung CVT/transmisi & motor listrik */
    var wh = ctx.createOscillator(); wh.type = 'triangle'; wh.frequency.value = 300; var gWh = ctx.createGain(); gWh.gain.value = 0.0001; var whF = ctx.createBiquadFilter(); whF.type = 'lowpass'; whF.frequency.value = 1800;
    wh.connect(whF); whF.connect(gWh); gWh.connect(masterEfek);
    /* gesekan ban / belahan air + desis cipratan air hujan / kerikil jalan tanah (P680) */
    var tireSrc = ctx.createBufferSource(); tireSrc.buffer = _bufPink; tireSrc.loop = true;
    var tireFlt = ctx.createBiquadFilter(); tireFlt.type = 'bandpass'; tireFlt.frequency.value = 340; tireFlt.Q.value = 0.7;
    var gTire = ctx.createGain(); gTire.gain.value = 0.0001;
    tireSrc.connect(tireFlt); tireFlt.connect(gTire); gTire.connect(masterEfek);
    var spraySrc = ctx.createBufferSource(); spraySrc.buffer = _bufWhite || _bufPink; spraySrc.loop = true;
    var sprayFlt = ctx.createBiquadFilter(); sprayFlt.type = 'bandpass'; sprayFlt.frequency.value = 1850; sprayFlt.Q.value = 0.85;
    var gSpray = ctx.createGain(); gSpray.gain.value = 0.0001;
    spraySrc.connect(sprayFlt); sprayFlt.connect(gSpray); gSpray.connect(masterEfek);
    os.start(); exhSrc.start(); wh.start(); tireSrc.start(); spraySrc.start();
    _eng = { os: os, bps: bps, gbs: gbs, lp: lp, gEng: gEng, exhFlt: exhFlt, gExh: gExh, amDepth: amDepth, wh: wh, gWh: gWh, tireFlt: tireFlt, gTire: gTire, sprayFlt: sprayFlt, gSpray: gSpray, tipe: '' };
    return _eng;
  }

  /* profil: rpm diam/maks, letupan per putaran, resonansi dasar (naik sedikit mengikuti rpm), volume */
  var MESIN_LOOP = {
    motor4t: { idle: 1500, max: 8500, lpr: 0.5, r: [190, 480, 1400], rN: [1.35, 1.25, 1.1], q: [2.2, 2.6, 1.2], g: [1, 0.5, 0.16], lp: [1400, 3400], vol: [0.055, 0.12], exh: 0.03, wh: 0.012 },
    motor2t: { idle: 1700, max: 9500, lpr: 1, r: [340, 860, 2300], rN: [1.3, 1.25, 1.1], q: [2.6, 3, 1.4], g: [0.85, 0.7, 0.3], lp: [2600, 5200], vol: [0.05, 0.12], exh: 0.035, wh: 0 },
    mobil:   { idle: 800, max: 6000, lpr: 2, r: [115, 330, 950], rN: [1.4, 1.3, 1.1], q: [1.8, 2.2, 1.0], g: [1, 0.42, 0.12], lp: [900, 2400], vol: [0.045, 0.1], exh: 0.025, wh: 0.004 },
    truk:    { idle: 650, max: 2600, lpr: 3, r: [85, 250, 740], rN: [1.35, 1.25, 1.1], q: [1.6, 2.0, 1.0], g: [1, 0.6, 0.2], lp: [700, 1700], vol: [0.075, 0.14], exh: 0.04, wh: 0 },
    kapal:   { idle: 500, max: 1500, lpr: 3, r: [66, 180, 500], rN: [1.3, 1.2, 1.1], q: [1.5, 1.8, 1.0], g: [1, 0.5, 0.15], lp: [520, 1100], vol: [0.08, 0.13], exh: 0.05, wh: 0 },
    motorEv: { ev: true, vol: [0.0001, 0.05] }
  };
  var _lastMesinMs = 0, _engMuted = true;
  function mesinUpdate(st) {
    var mati = function (e, tN, k) {
      e.gEng.gain.setTargetAtTime(0.0001, tN, k);
      e.gExh.gain.setTargetAtTime(0.0001, tN, k);
      e.gTire.gain.setTargetAtTime(0.0001, tN, k);
      e.gWh.gain.setTargetAtTime(0.0001, tN, k);
      if (e.gSpray) e.gSpray.gain.setTargetAtTime(0.0001, tN, k);
    };
    if (!sudahInteraksi || !ctx || !setelan.efek || document.hidden) {
      if (_eng && ctx && !_engMuted) { _engMuted = true; mati(_eng, ctx.currentTime, 0.08); }
      return;
    }
    var nowMsM = Date.now();
    if (nowMsM - _lastMesinMs < 80) return;
    _lastMesinMs = nowMsM;
    var e = pastikanMesinNodes();
    if (!e) return;
    var tNow = ctx.currentTime;
    if (!st || !st.aktif) { if (!_engMuted) { _engMuted = true; mati(e, tNow, 0.12); } return; }
    _engMuted = false;
    var tipe = st.tipe || 'motor4t';
    var kmh = Math.max(0, Number(st.kmh) || 0);
    var kondisi = st.kondisi || 'mulus';
    var terowongan = Math.max(0, Math.min(1, Number(st.terowongan) || 0));
    var kacaTerbuka = st.kacaTerbuka == null ? 1 : Math.max(0, Math.min(1, Number(st.kacaTerbuka)));
    var kabinM = (tipe === 'mobil' || tipe === 'truk' || tipe === 'pikap') ? (0.68 + 0.32 * kacaTerbuka) : 1.0;
    var standby = kmh <= 2;
    /* P660 (Tahap 6): Gema terowongan dinamis terhubung ke sendRvb bila tersedia */
    if (sendRvb && e.gEng && !e.gTunRvb) {
      try {
        e.gTunRvb = ctx.createGain();
        e.gTunRvb.gain.value = 0.0001;
        e.gEng.connect(e.gTunRvb);
        e.gExh.connect(e.gTunRvb);
        e.gTunRvb.connect(sendRvb);
      } catch (errRvb) {}
    }
    if (e.gTunRvb) {
      e.gTunRvb.gain.setTargetAtTime(standby ? 0.0001 : (0.0001 + terowongan * 0.55), tNow, 0.16);
    }
    var pf = MESIN_LOOP[tipe === 'pikap' ? 'truk' : tipe] || MESIN_LOOP.motor4t;
    if (pf.ev) {
      e.gEng.gain.setTargetAtTime(0.0001, tNow, 0.1); e.gExh.gain.setTargetAtTime(0.0001, tNow, 0.1);
      e.wh.frequency.setTargetAtTime(260 + kmh * 9, tNow, 0.1); e.gWh.gain.setTargetAtTime(standby ? 0.0001 : 0.018 + Math.min(0.03, kmh * 0.0004), tNow, 0.12);
    } else {
      /* putaran mesin realistis dengan perpindahan gigi (naik lalu turun saat ganti gigi) */
      var u;
      if (tipe === 'kapal') u = Math.min(1, kmh / 60);
      else if (tipe === 'motor4t' && st.matic !== false) u = Math.min(1, kmh < 8 ? kmh / 30 : 0.32 + (kmh - 8) / 110); /* matic CVT: rpm naik lalu stabil */
      else { var bts = tipe === 'truk' || tipe === 'pikap' ? [0, 14, 28, 45, 65, 90] : [0, 18, 36, 58, 85, 130], gi = 1; while (gi < bts.length - 1 && kmh > bts[gi]) gi++; u = Math.min(1, (kmh - bts[gi - 1]) / (bts[gi] - bts[gi - 1])) * 0.7 + 0.18 + (gi >= bts.length - 1 ? 0.12 : 0); }
      var rpm = standby ? pf.idle * (1 + Math.sin(nowMsM / 900) * 0.02) : pf.idle + (pf.max - pf.idle) * Math.max(0.08, Math.min(1, u));
      var fLet = rpm / 60 * pf.lpr, uR = (rpm - pf.idle) / (pf.max - pf.idle);
      e.os.frequency.setTargetAtTime(fLet, tNow, 0.09);
      for (var j = 0; j < 3; j++) { e.bps[j].frequency.setTargetAtTime(pf.r[j] * (1 + (pf.rN[j] - 1) * uR), tNow, 0.12); e.bps[j].Q.value = pf.q[j]; e.gbs[j].gain.setTargetAtTime(pf.g[j], tNow, 0.1); }
      e.lp.frequency.setTargetAtTime((pf.lp[0] + (pf.lp[1] - pf.lp[0]) * uR) * kabinM * (1 - terowongan * 0.22), tNow, 0.1);
      var vol = (standby ? pf.vol[0] : pf.vol[0] + (pf.vol[1] - pf.vol[0]) * Math.min(1, 0.35 + uR * 0.8)) * (1 + terowongan * 0.28);
      e.gEng.gain.setTargetAtTime(vol, tNow, 0.1);
      e.exhFlt.frequency.setTargetAtTime((500 + uR * 900) * (1 - terowongan * 0.28), tNow, 0.12);
      e.gExh.gain.setTargetAtTime(pf.exh * (standby ? 0.6 : 1 + uR) * (1 + terowongan * 0.65), tNow, 0.12);
      e.wh.frequency.setTargetAtTime(220 + uR * 900, tNow, 0.12); e.gWh.gain.setTargetAtTime(standby ? 0.0001 : pf.wh * (0.5 + uR), tNow, 0.12);
    }

    /* Gesekan ban di aspal / tanah / basah + desis cipratan air hujan, kerikil tanah & angin aerodinamis kecepatan tinggi (P680) */
    var isTanah = kondisi === 'tanah';
    var isRusak = kondisi === 'rusak' || kondisi === 'bergelombang';
    var hjM = Math.max(0, Number(st.hujan) || 0);
    var tireVol = standby ? 0.0001 : (tipe === 'kapal' ? Math.min(0.14, 0.04 + (kmh / 60) * 0.09) : Math.min(0.14, ((kmh / 100) * (isTanah ? 0.13 : isRusak ? 0.095 : 0.07) + (hjM > 0 ? 0.032 : 0)) * kabinM * (1 + terowongan * 0.55)));
    var tireFreq = tipe === 'kapal' ? (680 + kmh * 8) : isTanah ? (520 + kmh * 6) : ((hjM > 0 ? 850 + kmh * 9 : 260 + kmh * 4.5) * kabinM * (1 - terowongan * 0.25));
    e.tireFlt.frequency.setTargetAtTime(tireFreq, tNow, 0.14);
    e.gTire.gain.setTargetAtTime(tireVol, tNow, 0.14);
    if (e.gSpray && e.sprayFlt) {
      var aeroVol = kmh > 65 ? Math.min(0.042, ((kmh - 65) / 130) * 0.042) * kabinM : 0;
      var wetSprayVol = (hjM > 0 && kmh > 10 && tipe !== 'kapal') ? Math.min(0.058, (kmh / 95) * (hjM >= 2 ? 0.055 : 0.034)) * kabinM : 0;
      var mudCrunchVol = (isTanah && kmh > 8 && tipe !== 'kapal') ? Math.min(0.048, (kmh / 75) * 0.044) * kabinM : 0;
      var sprTot = standby ? 0.0001 : Math.max(0.0001, aeroVol + wetSprayVol + mudCrunchVol);
      var sprFreq = wetSprayVol > mudCrunchVol ? (2100 + kmh * 11) : isTanah ? (1350 + kmh * 8) : (980 + kmh * 6);
      e.sprayFlt.frequency.setTargetAtTime(sprFreq * (0.62 + 0.38 * kabinM), tNow, 0.16);
      e.gSpray.gain.setTargetAtTime(sprTot, tNow, 0.16);
    }

    /* Trigger realistis suara lubang jalan & getaran bak/box saat melaju di jalan rusak/bergelombang/tanah */
    var nowMs = Date.now();
    if (tipe !== 'kapal' && kmh > 6 && (isRusak || isTanah)) {
      var intervalMs = kondisi === 'tanah' ? Math.max(420, 1450 - kmh * 16) : kondisi === 'rusak' ? Math.max(520, 1700 - kmh * 17) : Math.max(1150, 2900 - kmh * 20);
      if (nowMs - _engLastLubang >= intervalMs) {
        _engLastLubang = nowMs + Math.floor(Math.random() * 480);
        bunyiLubang(tipe, (kondisi === 'rusak' || kondisi === 'tanah' ? 0.95 : 0.55) * Math.min(1.25, 0.55 + kmh / 55), isTanah);
      }
    }
  }

  /* 3. Ambient Lingkungan Kontinyu: Hujan, Angin, Lalu Lintas, Keramaian Kota/Kedai & Ombak Laut */
  var _amb = null, _lastPassMs = 0, _lastHornMs = 0, _lastChatterMs = 0;
  function pastikanAmbNodes() {
    if (_amb || !ctx || !masterEfek) return _amb;
    pastikanNoiseBuf();
    /* Layer Hujan (pink high + brown low) */
    var rHi = ctx.createBufferSource(); rHi.buffer = _bufPink; rHi.loop = true;
    var rHiF = ctx.createBiquadFilter(); rHiF.type = 'bandpass'; rHiF.frequency.value = 2600; rHiF.Q.value = 0.55;
    var rLo = ctx.createBufferSource(); rLo.buffer = _bufBrown; rLo.loop = true;
    var rLoF = ctx.createBiquadFilter(); rLoF.type = 'lowpass'; rLoF.frequency.value = 620;
    var gRain = ctx.createGain(); gRain.gain.value = 0.0001;
    rHi.connect(rHiF); rHiF.connect(gRain);
    rLo.connect(rLoF); rLoF.connect(gRain);
    gRain.connect(masterEfek);

    /* Layer Angin Kencang (bandpass pink noise + slow gust LFO) */
    var wSrc = ctx.createBufferSource(); wSrc.buffer = _bufPink; wSrc.loop = true;
    var wFlt = ctx.createBiquadFilter(); wFlt.type = 'bandpass'; wFlt.frequency.value = 420; wFlt.Q.value = 2.8;
    var wLfo = ctx.createOscillator(), wLfoG = ctx.createGain();
    wLfo.type = 'sine'; wLfo.frequency.value = 0.22; wLfoG.gain.value = 180;
    wLfo.connect(wLfoG); wLfoG.connect(wFlt.frequency);
    var gWind = ctx.createGain(); gWind.gain.value = 0.0001;
    wSrc.connect(wFlt); wFlt.connect(gWind); gWind.connect(masterEfek);

    /* Layer Lalu Lintas Jauh */
    var trSrc = ctx.createBufferSource(); trSrc.buffer = _bufBrown; trSrc.loop = true;
    var trFlt = ctx.createBiquadFilter(); trFlt.type = 'bandpass'; trFlt.frequency.value = 240; trFlt.Q.value = 0.65;
    var gTraf = ctx.createGain(); gTraf.gain.value = 0.0001;
    trSrc.connect(trFlt); trFlt.connect(gTraf); gTraf.connect(masterEfek);

    /* Layer Keramaian (murmur obrolan kedai/pasar/kota dengan formant bandpass 520-1200Hz) */
    var crSrc = ctx.createBufferSource(); crSrc.buffer = _bufPink; crSrc.loop = true;
    var crFlt = ctx.createBiquadFilter(); crFlt.type = 'bandpass'; crFlt.frequency.value = 780; crFlt.Q.value = 1.1;
    var crLfo = ctx.createOscillator(), crLfoG = ctx.createGain();
    crLfo.type = 'sine'; crLfo.frequency.value = 0.45; crLfoG.gain.value = 210;
    crLfo.connect(crLfoG); crLfoG.connect(crFlt.frequency);
    var gCrowd = ctx.createGain(); gCrowd.gain.value = 0.0001;
    crSrc.connect(crFlt); crFlt.connect(gCrowd); gCrowd.connect(masterEfek);

    /* Layer Ombak Laut (gelombang pantai & kapal berlayar) */
    var seaSrc = ctx.createBufferSource(); seaSrc.buffer = _bufBrown; seaSrc.loop = true;
    var seaFlt = ctx.createBiquadFilter(); seaFlt.type = 'lowpass'; seaFlt.frequency.value = 420;
    var seaLfo = ctx.createOscillator(), seaLfoG = ctx.createGain();
    seaLfo.type = 'sine'; seaLfo.frequency.value = 0.14; seaLfoG.gain.value = 260;
    seaLfo.connect(seaLfoG); seaLfoG.connect(seaFlt.frequency);
    var gSea = ctx.createGain(); gSea.gain.value = 0.0001;
    seaSrc.connect(seaFlt); seaFlt.connect(gSea); gSea.connect(masterEfek);

    rHi.start(); rLo.start(); wSrc.start(); wLfo.start(); trSrc.start(); crSrc.start(); crLfo.start(); seaSrc.start(); seaLfo.start();
    _amb = { rHiF: rHiF, rLoF: rLoF, gRain: gRain, wFlt: wFlt, gWind: gWind, gTraf: gTraf, gCrowd: gCrowd, gSea: gSea };
    return _amb;
  }

  var _lastAmbMs = 0, _ambMuted = true;
  function lingkunganUpdate(st) {
    if (!sudahInteraksi || !ctx || !setelan.efek || document.hidden) {
      if (_amb && ctx && !_ambMuted) {
        _ambMuted = true;
        _amb.gRain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gWind.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gTraf.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gCrowd.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gSea.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      }
      return;
    }
    var nowMs = Date.now();
    if (nowMs - _lastAmbMs < 110) return;
    _lastAmbMs = nowMs;
    _ambMuted = false;
    var a = pastikanAmbNodes();
    if (!a) return;
    var tNow = ctx.currentTime;
    st = st || {};
    var hj = Math.max(0, Number(st.hujan) || 0);
    var diRumah = !!st.diRumah;
    var diMobil = !!st.diMobil;
    var kacaTerbuka = st.kacaTerbuka == null ? 1 : Math.max(0, Math.min(1, Number(st.kacaTerbuka)));
    var terowonganA = Math.max(0, Math.min(1, Number(st.terowongan) || 0));
    var stroboA = Math.max(0, Math.min(1, Number(st.strobo) || 0));
    /* P660 (Tahap 6): Kaca mobil tertutup meredam hujan/angin/lalu lintas; dibuka makin kencang & jernih; terowongan meredam hujan */
    var kabinF = diMobil ? (0.42 + 0.58 * kacaTerbuka) : 1.0;
    var angin = Math.max(0, Math.min(1, Number(st.angin) || 0));
    var lalu = Math.max(0, Math.min(1, Number(st.laluLintas) || 0));
    var ramai = Math.max(0, Math.min(1, Number(st.keramaian) || 0));
    var laut = Math.max(0, Math.min(1, Number(st.laut) || 0));

    var rainVol = hj <= 0 ? 0.0001 : (hj >= 2 ? 0.16 : 0.092) * (diRumah ? 0.42 : kabinF) * Math.max(0.18, 1 - terowonganA * 0.78);
    a.rHiF.frequency.setTargetAtTime(diRumah ? 1250 : ((hj >= 2 ? 2900 : 2200) * (0.52 + 0.48 * kabinF)), tNow, 0.25);
    a.rLoF.frequency.setTargetAtTime(diRumah ? 360 : ((hj >= 2 ? 780 : 520) * (0.62 + 0.38 * kabinF)), tNow, 0.25);
    a.gRain.gain.setTargetAtTime(rainVol, tNow, 0.24);

    var windVol = angin <= 0.05 ? 0.0001 : (0.028 + angin * 0.12) * (diRumah ? 0.35 : kabinF);
    a.wFlt.frequency.setTargetAtTime((310 + angin * 340) * (0.65 + 0.35 * kabinF), tNow, 0.3);
    a.gWind.gain.setTargetAtTime(windVol, tNow, 0.25);

    var trafVol = lalu <= 0.05 ? 0.0001 : (0.032 + lalu * 0.068) * (diRumah ? 0.20 : kabinF) * (1 + terowonganA * 0.45);
    a.gTraf.gain.setTargetAtTime(trafVol, tNow, 0.3);

    var crowdVol = ramai <= 0.05 ? 0.0001 : (0.025 + ramai * 0.075) * (diRumah ? 0.15 : kabinF);
    a.gCrowd.gain.setTargetAtTime(crowdVol, tNow, 0.3);

    var seaVol = laut <= 0.05 ? 0.0001 : (0.04 + laut * 0.12) * (diRumah ? 0.3 : kabinF);
    a.gSea.gain.setTargetAtTime(seaVol, tNow, 0.35);

    /* Efek sirene jauh halus saat kendaraan strobo (ambulans/polisi) melintas */
    if (!diRumah && stroboA > 0.25 && (!a._lastSirenMs || nowMs - a._lastSirenMs > 22000)) {
      a._lastSirenMs = nowMs;
      try {
        var osS = ctx.createOscillator(), gS = ctx.createGain();
        osS.type = 'sine';
        osS.frequency.setValueAtTime(760, tNow);
        osS.frequency.linearRampToValueAtTime(590, tNow + 0.45);
        osS.frequency.linearRampToValueAtTime(720, tNow + 0.9);
        osS.frequency.linearRampToValueAtTime(520, tNow + 1.4);
        var volS = 0.028 * kabinF;
        gS.gain.setValueAtTime(0.0001, tNow);
        gS.gain.linearRampToValueAtTime(volS, tNow + 0.35);
        gS.gain.exponentialRampToValueAtTime(0.0001, tNow + 1.5);
        osS.connect(gS); gS.connect(masterEfek);
        osS.start(tNow); osS.stop(tNow + 1.55);
      } catch (errS) {}
    }

    /* Kendaraan melintas (Doppler whoosh + cipratan aspal basah saat hujan), klakson jalan, & riuh obrolan singkat keramaian */
    if (!diRumah && lalu >= 0.45 && laut < 0.5) {
      if (nowMs - _lastPassMs > 3800 + Math.random() * 4800) {
        _lastPassMs = nowMs;
        mainNoise('pink', 0.68, 'bandpass', 580 + Math.random() * 240, 165, 1.25, 0.092 * lalu * kabinF, 0, 0.20);
        if (hj > 0) {
          /* Desis cipratan ban mobil NPC yang melintas di aspal basah */
          mainNoise('white', 0.52, 'bandpass', 2400 + Math.random() * 700, 1100, 1.1, 0.042 * lalu * kabinF, 0.06, 0.16);
        }
      }
      if (nowMs - _lastHornMs > 10000 + Math.random() * 13000) {
        _lastHornMs = nowMs;
        var klTruk = Math.random() < 0.28;
        if (klTruk) {
          mainNada(50, 0.38, 'sawtooth', 0.06 * lalu * kabinF, 0, masterEfek);
          mainNada(55, 0.38, 'sawtooth', 0.055 * lalu * kabinF, 0, masterEfek);
        } else {
          mainNada(69, 0.09, 'triangle', 0.065 * lalu * kabinF, 0, masterEfek);
          mainNada(73, 0.09, 'triangle', 0.06 * lalu * kabinF, 0.13, masterEfek);
        }
      }
    }
    if (!diRumah && ramai >= 0.4 && nowMs - _lastChatterMs > 5200 + Math.random() * 6500) {
      _lastChatterMs = nowMs;
      /* Gelas/sendok kedai atau riuh orang sekitar */
      mainNada(86 + Math.floor(Math.random() * 6), 0.06, 'sine', 0.045 * ramai * kabinF, 0, masterEfek);
      mainNada(91 + Math.floor(Math.random() * 5), 0.05, 'sine', 0.035 * ramai * kabinF, 0.09, masterEfek);
    }
  }

  /* Efek suara tindakan di dalam game */
  function bunyi(jenis) {
    if (!setelan.efek) return;
    if (!pastikanCtx()) return;
    pastikanNoiseBuf();
    if (SFX[jenis]) { try { SFX[jenis](ctx.currentTime + 0.005); } catch (eS) {} return; } /* P489: SFX baru */
    if (jenis === 'tap') {
      mainNada(76, 0.055, 'sine', 0.14, 0, masterEfek);
    } else if (jenis === 'racik') {
      mainNoise('pink', 0.12, 'bandpass', 1800, 900, 1.4, 0.12, 0, 0.01);
      mainNada(67, 0.07, 'triangle', 0.14, 0, masterEfek);
      mainNada(72, 0.09, 'triangle', 0.14, 0.05, masterEfek);
    } else if (jenis === 'bayar' || jenis === 'saji') {
      mainNada(79, 0.11, 'triangle', 0.25, 0, masterEfek);
      mainNada(84, 0.24, 'sine', 0.28, 0.08, masterEfek);
    } else if (jenis === 'beli') {
      mainNada(72, 0.09, 'triangle', 0.22, 0, masterEfek);
      mainNada(76, 0.11, 'triangle', 0.22, 0.07, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.14, masterEfek);
    } else if (jenis === 'buka') {
      mainNada(72, 0.14, 'triangle', 0.22, 0, masterEfek);
      mainNada(76, 0.14, 'triangle', 0.22, 0.09, masterEfek);
      mainNada(79, 0.16, 'triangle', 0.24, 0.18, masterEfek);
      mainNada(84, 0.32, 'sine', 0.26, 0.27, masterEfek);
    } else if (jenis === 'tutup') {
      mainNada(79, 0.15, 'sine', 0.2, 0, masterEfek);
      mainNada(76, 0.15, 'sine', 0.2, 0.11, masterEfek);
      mainNada(72, 0.3, 'triangle', 0.22, 0.22, masterEfek);
    } else if (jenis === 'pesan') {
      mainNada(81, 0.1, 'sine', 0.22, 0, masterEfek);
      mainNada(88, 0.18, 'sine', 0.22, 0.09, masterEfek);
    } else if (jenis === 'salah') {
      mainNada(52, 0.12, 'sawtooth', 0.14, 0, masterEfek);
      mainNada(48, 0.18, 'sawtooth', 0.14, 0.09, masterEfek);
    } else if (jenis === 'motor' || jenis === 'gas') {
      /* Starter elektrik + tarikan gas mesin motor realistis ("cek-cek-BRUUM!") */
      duckMusik(0.85);
      var tM = ctx.currentTime;
      mainNoise('white', 0.09, 'bandpass', 2200, 1200, 2.2, 0.16, 0, 0.005);
      mainNoise('brown', 0.55, 'bandpass', 210, 420, 1.5, 0.26, 0.06, 0.04);
      var oscM = ctx.createOscillator(), oscM2 = ctx.createOscillator(), flt = ctx.createBiquadFilter(), gM = ctx.createGain();
      oscM.type = 'sawtooth'; oscM2.type = 'triangle';
      oscM.frequency.setValueAtTime(52, tM + 0.05);
      oscM.frequency.exponentialRampToValueAtTime(148, tM + 0.26);
      oscM.frequency.exponentialRampToValueAtTime(86, tM + 0.62);
      oscM2.frequency.setValueAtTime(104, tM + 0.05);
      oscM2.frequency.exponentialRampToValueAtTime(296, tM + 0.26);
      oscM2.frequency.exponentialRampToValueAtTime(172, tM + 0.62);
      flt.type = 'lowpass'; flt.frequency.setValueAtTime(520, tM);
      gM.gain.setValueAtTime(0.001, tM + 0.04);
      gM.gain.linearRampToValueAtTime(0.28, tM + 0.10);
      gM.gain.exponentialRampToValueAtTime(0.001, tM + 0.64);
      oscM.connect(flt); oscM2.connect(flt); flt.connect(gM); gM.connect(masterEfek);
      oscM.start(tM + 0.04); oscM2.start(tM + 0.04); oscM.stop(tM + 0.66); oscM2.stop(tM + 0.66);
    } else if (jenis === 'kapal' || jenis === 'kapal_klakson') {
      /* Suara klakson kapal laut berat ("TUUUUT!") + deburan ombak haluan */
      duckMusik(1.8);
      var tKp = ctx.currentTime;
      [110, 146.8, 220].forEach(function (fk, idx) {
        var oK = ctx.createOscillator(), fK = ctx.createBiquadFilter(), gK = ctx.createGain();
        oK.type = idx === 0 ? 'sawtooth' : 'triangle';
        oK.frequency.setValueAtTime(fk, tKp);
        oK.frequency.linearRampToValueAtTime(fk * 0.98, tKp + 1.35);
        fK.type = 'lowpass'; fK.frequency.value = 620;
        gK.gain.setValueAtTime(0.001, tKp);
        gK.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.13, tKp + 0.12);
        gK.gain.setValueAtTime(idx === 0 ? 0.20 : 0.12, tKp + 1.05);
        gK.gain.exponentialRampToValueAtTime(0.0008, tKp + 1.45);
        oK.connect(fK); fK.connect(gK); gK.connect(masterEfek);
        oK.start(tKp); oK.stop(tKp + 1.5);
      });
      mainNoise('brown', 1.2, 'lowpass', 380, 180, 0.9, 0.22, 0.05, 0.15);
    } else if (jenis === 'mobil_start') {
      /* Suara starter & deruman mesin mobil halus */
      var tC = ctx.currentTime;
      var oC = ctx.createOscillator(), fC = ctx.createBiquadFilter(), gC = ctx.createGain();
      oC.type = 'sawtooth';
      oC.frequency.setValueAtTime(40, tC);
      oC.frequency.exponentialRampToValueAtTime(94, tC + 0.28);
      oC.frequency.exponentialRampToValueAtTime(54, tC + 0.68);
      fC.type = 'lowpass'; fC.frequency.setValueAtTime(240, tC);
      gC.gain.setValueAtTime(0.001, tC);
      gC.gain.linearRampToValueAtTime(0.22, tC + 0.08);
      gC.gain.exponentialRampToValueAtTime(0.001, tC + 0.72);
      oC.connect(fC); fC.connect(gC); gC.connect(masterEfek);
      oC.start(tC); oC.stop(tC + 0.75);
      mainNoise('pink', 0.22, 'bandpass', 620, 380, 1.5, 0.12, 0, 0.02);
    } else if (jenis === 'truk_start') {
      /* Suara starter truk diesel + rem angin (pssshh!) */
      var tT = ctx.currentTime;
      var oT = ctx.createOscillator(), fT = ctx.createBiquadFilter(), gT = ctx.createGain();
      oT.type = 'sawtooth';
      oT.frequency.setValueAtTime(30, tT);
      oT.frequency.exponentialRampToValueAtTime(64, tT + 0.35);
      oT.frequency.exponentialRampToValueAtTime(42, tT + 0.82);
      fT.type = 'lowpass'; fT.frequency.setValueAtTime(190, tT);
      gT.gain.setValueAtTime(0.001, tT);
      gT.gain.linearRampToValueAtTime(0.28, tT + 0.1);
      gT.gain.exponentialRampToValueAtTime(0.001, tT + 0.85);
      oT.connect(fT); fT.connect(gT); gT.connect(masterEfek);
      oT.start(tT); oT.stop(tT + 0.9);
      mainNoise('white', 0.28, 'highpass', 2200, 1400, 0.8, 0.14, 0.38, 0.02);
    } else if (jenis === 'lubang') {
      bunyiLubang('mobil', 0.9, false);
    } else if (jenis === 'klakson') {
      /* Klakson motor/mobil Indonesia "tin-tin!" */
      [0, 0.14].forEach(function (dl) {
        mainNada(69, 0.09, 'square', 0.11, dl, masterEfek);
        mainNada(73, 0.09, 'triangle', 0.12, dl, masterEfek);
      });
    } else if (jenis === 'order') {
      mainNada(79, 0.1, 'triangle', 0.28, 0, masterEfek);
      mainNada(84, 0.1, 'triangle', 0.28, 0.09, masterEfek);
      mainNada(88, 0.22, 'sine', 0.30, 0.18, masterEfek);
    } else if (jenis === 'makan') {
      /* Suara kunyahan renyah & sendok makan alami */
      [0, 0.16, 0.34].forEach(function (dl) {
        mainNoise('white', 0.065, 'bandpass', 1450 + Math.random() * 450, 720, 1.8, 0.14, dl, 0.006);
      });
      mainNada(88, 0.05, 'sine', 0.08, 0.06, masterEfek);
    } else if (jenis === 'minum') {
      /* Suara meneguk minuman: gluk-gluk-ahhh */
      [0, 0.22].forEach(function (dl) {
        var tDr = ctx.currentTime + dl;
        var oDr = ctx.createOscillator(), gDr = ctx.createGain();
        oDr.type = 'sine';
        oDr.frequency.setValueAtTime(240, tDr);
        oDr.frequency.exponentialRampToValueAtTime(520, tDr + 0.08);
        oDr.frequency.exponentialRampToValueAtTime(190, tDr + 0.15);
        gDr.gain.setValueAtTime(0.001, tDr);
        gDr.gain.linearRampToValueAtTime(0.18, tDr + 0.03);
        gDr.gain.exponentialRampToValueAtTime(0.001, tDr + 0.16);
        oDr.connect(gDr); gDr.connect(masterEfek);
        oDr.start(tDr); oDr.stop(tDr + 0.18);
      });
      mainNoise('pink', 0.26, 'bandpass', 1100, 650, 1.8, 0.09, 0.42, 0.04);
    } else if (jenis === 'mandi' || jenis === 'air') {
      /* Suara guyuran air / shower segar */
      mainNoise('white', 0.55, 'bandpass', 2400, 1500, 0.7, 0.16, 0, 0.05);
      mainNoise('pink', 0.48, 'bandpass', 950, 620, 0.9, 0.12, 0.08, 0.04);
    } else if (jenis === 'wc') {
      /* Suara siram air toilet */
      mainNoise('pink', 0.72, 'bandpass', 1400, 420, 0.8, 0.16, 0, 0.06);
      mainNoise('brown', 0.68, 'lowpass', 380, 160, 1.0, 0.14, 0.06, 0.06);
    } else if (jenis === 'tidur') {
      mainNada(76, 0.28, 'sine', 0.18, 0, masterEfek);
      mainNada(72, 0.32, 'sine', 0.16, 0.2, masterEfek);
      mainNada(67, 0.45, 'sine', 0.15, 0.42, masterEfek);
    } else if (jenis === 'cas') {
      mainNada(72, 0.08, 'sine', 0.2, 0, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.08, masterEfek);
    } else if (jenis === 'ciuman') {
      /* P252 (Poin 2): Suara kecupan bibir alami ("muach" lembut + helaan napas hangat) */
      var tK = ctx.currentTime;
      [0, 0.34].forEach(function (dl) {
        /* Suction lip-pop realistis */
        mainNoise('white', 0.045, 'bandpass', 1600, 3200, 3.8, 0.22, dl, 0.004);
        var oK = ctx.createOscillator(), gK = ctx.createGain();
        oK.type = 'sine';
        oK.frequency.setValueAtTime(340, tK + dl);
        oK.frequency.exponentialRampToValueAtTime(1180, tK + dl + 0.045);
        gK.gain.setValueAtTime(0.001, tK + dl);
        gK.gain.linearRampToValueAtTime(0.16, tK + dl + 0.014);
        gK.gain.exponentialRampToValueAtTime(0.001, tK + dl + 0.055);
        oK.connect(gK); gK.connect(masterEfek);
        oK.start(tK + dl); oK.stop(tK + dl + 0.065);
        /* Hembusan napas lembut hangat */
        mainNoise('pink', 0.22, 'bandpass', 880, 560, 2.2, 0.10, dl + 0.05, 0.04);
      });
    } else if (jenis === 'foreplay') {
      /* P252 (Poin 2): Suara napas hangat pelan, gesekan lembut sprei, & kecupan halus */
      mainNoise('pink', 0.38, 'bandpass', 760, 520, 2.6, 0.12, 0, 0.08);
      mainNoise('white', 0.24, 'bandpass', 1450, 920, 1.4, 0.06, 0.18, 0.06);
      mainNoise('white', 0.04, 'bandpass', 1800, 3100, 3.6, 0.15, 0.42, 0.004);
      mainNoise('pink', 0.42, 'bandpass', 690, 460, 2.4, 0.13, 0.52, 0.09);
      /* Detak jantung hangat pelan */
      var tF = ctx.currentTime;
      [0.05, 0.28].forEach(function (dl, idx) {
        var oF = ctx.createOscillator(), gF = ctx.createGain();
        oF.type = 'sine'; oF.frequency.setValueAtTime(idx ? 54 : 66, tF + dl);
        oF.frequency.exponentialRampToValueAtTime(34, tF + dl + 0.11);
        gF.gain.setValueAtTime(0.001, tF + dl); gF.gain.linearRampToValueAtTime(0.18, tF + dl + 0.02); gF.gain.exponentialRampToValueAtTime(0.001, tF + dl + 0.13);
        oF.connect(gF); gF.connect(masterEfek); oF.start(tF + dl); oF.stop(tF + dl + 0.15);
      });
    } else if (jenis === 'hb') {
      /* P252 (Poin 2): Suara intim realistis — ritme napas hangat, derit kasur/sprei halus & detak jantung */
      var tH = ctx.currentTime;
      /* 2 siklus ritme napas hangat + desahan halus (formant voice-like filter) */
      [0, 0.85].forEach(function (dl, idx) {
        /* Tarik/hembus napas lembut */
        mainNoise('pink', 0.42, 'bandpass', idx ? 820 : 680, idx ? 520 : 440, 3.2, 0.14, dl, 0.08);
        /* Vokal desah halus bernada lembut (formant rendah-menengah) */
        var oV = ctx.createOscillator(), fV = ctx.createBiquadFilter(), gV = ctx.createGain();
        oV.type = 'triangle';
        oV.frequency.setValueAtTime(idx ? 295 : 235, tH + dl + 0.05);
        oV.frequency.linearRampToValueAtTime(idx ? 245 : 195, tH + dl + 0.36);
        fV.type = 'bandpass'; fV.frequency.setValueAtTime(idx ? 920 : 720, tH + dl + 0.05); fV.Q.value = 3.5;
        gV.gain.setValueAtTime(0.0001, tH + dl + 0.05);
        gV.gain.linearRampToValueAtTime(0.065, tH + dl + 0.14);
        gV.gain.exponentialRampToValueAtTime(0.0001, tH + dl + 0.38);
        oV.connect(fV); fV.connect(gV); gV.connect(masterEfek);
        oV.start(tH + dl + 0.05); oV.stop(tH + dl + 0.42);
        /* Gesekan sprei & derit lembut kasur */
        mainNoise('pink', 0.18, 'bandpass', 1250, 720, 1.3, 0.055, dl + 0.25, 0.03);
        mainNoise('brown', 0.12, 'bandpass', 210, 150, 3.6, 0.09, dl + 0.32, 0.015);
      });
      /* Detak jantung lembut */
      [0.08, 0.30, 0.92, 1.14].forEach(function (dl, idx) {
        var oH = ctx.createOscillator(), gH = ctx.createGain();
        oH.type = 'sine'; oH.frequency.setValueAtTime(idx % 2 ? 55 : 68, tH + dl);
        oH.frequency.exponentialRampToValueAtTime(34, tH + dl + 0.11);
        gH.gain.setValueAtTime(0.001, tH + dl); gH.gain.linearRampToValueAtTime(0.17, tH + dl + 0.02); gH.gain.exponentialRampToValueAtTime(0.001, tH + dl + 0.13);
        oH.connect(gH); gH.connect(masterEfek); oH.start(tH + dl); oH.stop(tH + dl + 0.15);
      });
    } else if (jenis === 'sapa' || jenis === 'ngobrol') {
      /* Suara percakapan/sapaan karakter singkat ramah */
      var tSp = ctx.currentTime;
      [0, 0.13].forEach(function (dl, i) {
        var oS = ctx.createOscillator(), fS = ctx.createBiquadFilter(), gS = ctx.createGain();
        oS.type = 'triangle';
        oS.frequency.setValueAtTime(i ? 260 : 210, tSp + dl);
        oS.frequency.linearRampToValueAtTime(i ? 305 : 245, tSp + dl + 0.09);
        fS.type = 'bandpass'; fS.frequency.value = 950; fS.Q.value = 2.4;
        gS.gain.setValueAtTime(0.001, tSp + dl);
        gS.gain.linearRampToValueAtTime(0.09, tSp + dl + 0.02);
        gS.gain.exponentialRampToValueAtTime(0.001, tSp + dl + 0.10);
        oS.connect(fS); fS.connect(gS); gS.connect(masterEfek);
        oS.start(tSp + dl); oS.stop(tSp + dl + 0.12);
      });
    } else if (jenis === 'olahraga') {
      mainNada(74, 0.08, 'triangle', 0.2, 0, masterEfek);
      mainNada(79, 0.09, 'triangle', 0.22, 0.08, masterEfek);
      mainNada(83, 0.16, 'sine', 0.22, 0.16, masterEfek);
    } else if (jenis === 'adzan') {
      var tA = ctx.currentTime;
      var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), fA = ctx.createBiquadFilter(), gA = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'triangle';
      o1.frequency.setValueAtTime(293.66, tA);
      o1.frequency.linearRampToValueAtTime(311.13, tA + 0.35);
      o1.frequency.linearRampToValueAtTime(369.99, tA + 0.85);
      o1.frequency.linearRampToValueAtTime(392.00, tA + 1.35);
      o1.frequency.linearRampToValueAtTime(369.99, tA + 1.85);
      o1.frequency.linearRampToValueAtTime(311.13, tA + 2.35);
      o2.frequency.setValueAtTime(587.33, tA);
      o2.frequency.linearRampToValueAtTime(622.25, tA + 0.35);
      o2.frequency.linearRampToValueAtTime(739.99, tA + 0.85);
      o2.frequency.linearRampToValueAtTime(783.99, tA + 1.35);
      o2.frequency.linearRampToValueAtTime(739.99, tA + 1.85);
      o2.frequency.linearRampToValueAtTime(622.25, tA + 2.35);
      fA.type = 'bandpass'; fA.frequency.setValueAtTime(760, tA); fA.Q.value = 2.6;
      gA.gain.setValueAtTime(0.001, tA);
      gA.gain.linearRampToValueAtTime(0.28, tA + 0.35);
      gA.gain.setValueAtTime(0.26, tA + 1.55);
      gA.gain.exponentialRampToValueAtTime(0.0008, tA + 2.85);
      o1.connect(fA); o2.connect(fA); fA.connect(gA); gA.connect(masterEfek);
      o1.start(tA); o2.start(tA); o1.stop(tA + 2.9); o2.stop(tA + 2.9);
    } else if (jenis === 'sahur') {
      var tS = ctx.currentTime;
      [0, 0.24, 0.48, 0.92, 1.16].forEach(function (dl) {
        var ob = ctx.createOscillator(), gb = ctx.createGain();
        ob.type = 'sine';
        ob.frequency.setValueAtTime(118, tS + dl);
        ob.frequency.exponentialRampToValueAtTime(44, tS + dl + 0.14);
        gb.gain.setValueAtTime(0.32, tS + dl);
        gb.gain.exponentialRampToValueAtTime(0.001, tS + dl + 0.18);
        ob.connect(gb); gb.connect(masterEfek);
        ob.start(tS + dl); ob.stop(tS + dl + 0.2);
      });
      [0.64, 0.76, 1.34, 1.46, 1.58].forEach(function (dl) {
        mainNada(86, 0.05, 'triangle', 0.22, dl, masterEfek);
      });
    } else if (jenis === 'ibadah') {
      [62, 66, 69, 74].forEach(function (nd, idx) { mainNada(nd, 0.45, 'sine', 0.16, idx * 0.09, masterEfek); });
    } else if (jenis === 'meriah') {
      [72, 76, 79, 84, 88].forEach(function (nd, idx) { mainNada(nd, 0.25, 'triangle', 0.2, idx * 0.06, masterEfek); });
    } else if (jenis === 'petir') {
      /* P252 (Poin 3): SAMBARAN PETIR NYATA — 100% atmospheric shockwave & rolling echo (BUKAN oscillator sine kentut!) */
      /* 1) Ledakan kilatan listrik awal (sharp crack/snap 0–140ms) */
      mainNoise('white', 0.075, 'highpass', 1400, 620, 0.7, 0.42, 0, 0.002);
      mainNoise('white', 0.18, 'bandpass', 2200, 480, 0.9, 0.34, 0.018, 0.004);
      /* 2) Dentuman tekanan udara utama (broadband brown/pink lowpass burst 0.03–1.25s) */
      mainNoise('brown', 1.25, 'lowpass', 460, 72, 0.85, 0.56, 0.025, 0.022);
      mainNoise('pink', 0.85, 'bandpass', 210, 88, 0.75, 0.32, 0.06, 0.04);
      /* 3) Pantulan gema gemuruh langit bergulung tidak beraturan (0.55–4.1s) */
      mainNoise('brown', 1.55, 'lowpass', 240, 64, 0.9, 0.36, 0.52, 0.18);
      mainNoise('pink', 1.15, 'lowpass', 320, 82, 0.8, 0.22, 1.08, 0.14);
      mainNoise('brown', 2.15, 'lowpass', 165, 52, 0.85, 0.28, 1.55, 0.32);
    } else if (jenis === 'gemuruh') {
      /* P252 (Poin 3): Gemuruh awan petir jauh yang dalam, bergulung & realistis (3.2s) */
      mainNoise('brown', 1.8, 'lowpass', 185, 62, 0.8, 0.26, 0, 0.35);
      mainNoise('pink', 1.35, 'lowpass', 240, 78, 0.75, 0.14, 0.48, 0.25);
      mainNoise('brown', 2.0, 'lowpass', 140, 48, 0.85, 0.22, 1.15, 0.42);
    }
  }


  /* P489: render offline sebuah SFX menjadi sampel (untuk pengujian & pratinjau) */
  function renderUji(jenis, detik, selesai) {
    var OAC = g.OfflineAudioContext || g.webkitOfflineAudioContext; if (!OAC) return selesai(null);
    var sr = 44100, oc = new OAC(1, Math.floor(sr * (detik || 3)), sr), simpan = { ctx: ctx, me: masterEfek, rv: sendRvb, bd: _bufDerau, gp: _gelPulse };
    ctx = oc; masterEfek = oc.createGain(); masterEfek.gain.value = 1; var lim = oc.createDynamicsCompressor(); masterEfek.connect(lim); lim.connect(oc.destination);
    _bufDerau = {}; _gelPulse = null; sendRvb = null; buatReverb(lim);
    try { (SFX[jenis] || function () {})(0.02); } catch (e) {}
    var oc2 = oc; ctx = simpan.ctx; masterEfek = simpan.me; sendRvb = simpan.rv; _bufDerau = simpan.bd; _gelPulse = simpan.gp;
    oc2.startRendering().then(function (buf) { selesai(buf.getChannelData(0)); });
  }


  function renderMesinUji(tipe, kmh, detik, selesai) {
    var OAC = g.OfflineAudioContext || g.webkitOfflineAudioContext; if (!OAC) return selesai(null);
    var sr = 44100, oc = new OAC(1, Math.floor(sr * (detik || 2)), sr), sv = { ctx: ctx, me: masterEfek, eng: _eng, w: _bufWhite, p: _bufPink, b: _bufBrown, gp: _gelPulse, si: sudahInteraksi, ef: setelan.efek, lm: _lastMesinMs };
    ctx = oc; masterEfek = oc.createGain(); masterEfek.connect(oc.destination); _eng = null; _bufWhite = _bufPink = _bufBrown = null; _gelPulse = null; sudahInteraksi = true; setelan.efek = true; _lastMesinMs = 0;
    var hid = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden');
    try { mesinUpdate({ aktif: true, tipe: tipe, kmh: kmh, kondisi: 'mulus' }); } catch (e) { console.log('mesin uji', e); }
    ctx = sv.ctx; masterEfek = sv.me; _eng = sv.eng; _bufWhite = sv.w; _bufPink = sv.p; _bufBrown = sv.b; _gelPulse = sv.gp; sudahInteraksi = sv.si; setelan.efek = sv.ef; _lastMesinMs = sv.lm;
    oc.startRendering().then(function (buf) { selesai(buf.getChannelData(0)); });
  }

  function aturMusik(nyala) {
    setelan.musik = !!nyala;
    simpanSetelan();
    pastikanCtx();
    if (masterMusik && ctx) {
      masterMusik.gain.setValueAtTime(setelan.musik ? VOL_MUSIK : 0, ctx.currentTime);
    }
    if (setelan.musik) {
      sudahInteraksi = true;
      mulaiLoop();
    } else if (timerMusik) {
      clearTimeout(timerMusik);
      timerMusik = null;
    }
    return setelan.musik;
  }

  function aturEfek(nyala) {
    setelan.efek = !!nyala;
    simpanSetelan();
    pastikanCtx();
    if (masterEfek && ctx) {
      masterEfek.gain.setValueAtTime(setelan.efek ? VOL_EFEK : 0, ctx.currentTime);
    }
    if (setelan.efek) bunyi('tap');
    return setelan.efek;
  }

  function aktifkanSaatSentuh() {
    if (sudahInteraksi) return;
    sudahInteraksi = true;
    pastikanCtx();
    if (setelan.musik) mulaiLoop();
  }

  ['pointerdown', 'click', 'keydown'].forEach(function (ev) {
    g.addEventListener(ev, aktifkanSaatSentuh, { passive: true });
  });

  var _lastKacaSfx = 0;
  function klikKabin(nyala) {
    if (!setelan.efek || !sudahInteraksi) return;
    var c = pastikanCtx(); if (!c || !masterEfek) return;
    var t0 = c.currentTime;
    var osc = c.createOscillator(), gn = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(nyala === false ? 540 : 880, t0);
    osc.frequency.exponentialRampToValueAtTime(nyala === false ? 260 : 480, t0 + 0.032);
    gn.gain.setValueAtTime(0.08, t0);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.038);
    osc.connect(gn); gn.connect(masterEfek);
    osc.start(t0); osc.stop(t0 + 0.045);
  }
  function desirKaca() {
    if (!setelan.efek || !sudahInteraksi) return;
    var now = Date.now();
    if (now - _lastKacaSfx < 110) return;
    _lastKacaSfx = now;
    var c = pastikanCtx(); if (!c || !masterEfek) return;
    var t0 = c.currentTime;
    var osc = c.createOscillator(), flt = c.createBiquadFilter(), gn = c.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(145, t0);
    osc.frequency.linearRampToValueAtTime(168, t0 + 0.09);
    flt.type = 'bandpass'; flt.frequency.value = 420; flt.Q.value = 2.2;
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(0.036, t0 + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.105);
    osc.connect(flt); flt.connect(gn); gn.connect(masterEfek);
    osc.start(t0); osc.stop(t0 + 0.115);
  }

  g.KK_SUARA = {
    suasana: suasana,
    bunyi: bunyi,
    mesinUpdate: mesinUpdate,
    lingkunganUpdate: lingkunganUpdate,
    bunyiLubang: bunyiLubang,
    klikKabin: klikKabin,
    desirKaca: desirKaca,
    _sfx: SFX, _render: renderUji, _renderMesin: renderMesinUji,
    aturMusik: aturMusik,
    aturEfek: aturEfek,
    musikOn: function () { return setelan.musik; },
    efekOn: function () { return setelan.efek; },
    suasanaAktif: function () { return suasanaAktif; }
  };
})(window);
