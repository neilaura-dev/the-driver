/* motor_desain.js — P81: Desain 100% Kode Asli untuk SEMUA 65 Model Motor (Dealer, Agen Bekas, Garasi, Mangkal, & Narik 100% Identik + Animasi Live) */
(function (g) {
  'use strict';

  function geserHex(hex, delta) {
    var s = String(hex || '#dc2626').replace('#', '');
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    var r = Math.max(0, Math.min(255, parseInt(s.substr(0, 2), 16) + delta));
    var gr = Math.max(0, Math.min(255, parseInt(s.substr(2, 2), 16) + delta));
    var b = Math.max(0, Math.min(255, parseInt(s.substr(4, 2), 16) + delta));
    return '#' + ('0' + r.toString(16)).slice(-2) + ('0' + gr.toString(16)).slice(-2) + ('0' + b.toString(16)).slice(-2);
  }

  /* ---------- 1. ARCHETYPE DESAIN ASLI MOTOR (VIEWBOX 0..150 x 0..86, HADAP KANAN) ----------
     Semua proporsi & kurva Bezier dibuat menyerupai wujud asli:
     skutik, vario, aerox, retro, vespa, vespa946, maxi, adv, ev, bebek, ayago, trail, klasik, naked, sport, superbike, cruiser */
  var ARCH = {
    skutik: {
      body: 'M 22,42 L 62,45 L 70,61 L 96,61 L 103,32 C 110,33 119,37 121,44 L 114,62 L 42,62 Z',
      seat: 'M 25,40 C 38,36 58,37 66,43 L 64,47 L 25,44 Z',
      headCap: 'M 97,22 C 102,20 110,21 112,26 L 110,33 L 98,32 Z',
      fender: 'M 102,51 C 112,48 122,50 127,56 L 122,58 C 116,54 108,53 103,55 Z',
      deck: [65, 57, 36, 6], fork: [115, 63, 104, 30], shock: [35, 62, 42, 45], exhaust: [22, 57, 56, 63],
      wb: 36, wf: 115, wy: 64, wr: 15, head: [115, 38, 7, 7], tail: [19, 41, 5, 6], mirror: [102, 16], gaya: 'skutik'
    },
    vario: {
      body: 'M 15,39 L 58,42 L 68,58 L 98,58 L 104,27 C 115,29 126,35 127,45 L 118,61 L 39,61 Z',
      seat: 'M 19,37 C 36,32 56,34 65,41 L 62,45 L 19,41 Z',
      headCap: 'M 97,20 L 113,22 L 111,29 L 98,28 Z',
      visor: 'M 107,21 L 118,23 L 114,14 L 105,16 Z',
      fender: 'M 102,49 C 112,46 124,49 129,56 L 123,58 C 117,53 109,52 103,54 Z',
      deck: [64, 57, 38, 6], fork: [116, 63, 104, 29], shock: [35, 62, 42, 44], exhaust: [20, 55, 58, 63],
      wb: 36, wf: 116, wy: 64, wr: 15.5, head: [119, 39, 8, 5.5], drl: 'M 113,34 L 124,37', tail: [14, 38, 5, 5.5], mirror: [101, 15], gaya: 'skutik'
    },
    aerox: {
      body: 'M 13,36 C 28,38 50,41 64,44 L 76,52 L 96,49 L 107,26 C 119,29 128,36 129,46 L 119,60 L 42,59 Z',
      seat: 'M 17,34 C 34,29 58,33 68,41 L 64,45 L 17,38 Z',
      headCap: 'M 98,20 L 114,23 L 111,29 L 98,28 Z',
      visor: 'M 108,21 L 119,23 L 117,14 L 107,16 Z',
      fender: 'M 103,49 C 113,46 125,49 130,56 L 124,58 C 118,53 110,52 104,54 Z',
      fork: [117, 63, 106, 29], shock: [34, 62, 40, 42], tabungShock: true, exhaust: [18, 52, 56, 63],
      wb: 36, wf: 117, wy: 64, wr: 16, head: [120, 39, 8, 5.5], drl: 'M 114,34 L 125,37', tail: [12, 35, 5, 5], mirror: [103, 15], gaya: 'maxi'
    },
    retro: {
      body: 'M 22,50 C 20,38 34,34 58,38 L 68,61 L 96,61 L 100,32 C 111,32 120,38 119,49 L 114,62 L 38,62 Z',
      seat: 'M 25,38 C 38,34 58,35 67,41 L 64,45 L 25,43 Z',
      headCap: 'M 97,22 C 103,19 112,21 114,27 C 113,32 104,33 98,31 Z',
      fender: 'M 102,52 C 112,48 122,50 126,57 L 120,59 C 115,55 108,54 103,56 Z',
      deck: [64, 57, 36, 6], fork: [114, 64, 105, 30], shock: [36, 62, 42, 46], exhaust: [22, 58, 54, 63],
      wb: 37, wf: 114, wy: 65, wr: 14, roundHead: [116, 28, 5], tail: [19, 44, 5, 6], seatCol: '#6b4226', mirror: [102, 16], gaya: 'skutik'
    },
    vespa: {
      body: 'M 18,52 C 16,36 32,33 60,39 L 70,62 L 96,62 L 98,30 C 110,30 119,38 117,50 L 112,63 L 36,63 Z',
      seat: 'M 23,37 C 38,33 58,35 68,41 L 65,45 L 23,43 Z',
      headCap: 'M 95,22 C 102,19 112,20 115,27 C 114,32 104,33 96,31 Z',
      fender: 'M 100,52 C 111,47 123,49 127,57 L 120,60 C 114,55 107,54 101,56 Z',
      deck: [65, 58, 34, 5], fork: [114, 65, 104, 30], shock: [36, 63, 42, 46], exhaust: [22, 58, 54, 63],
      wb: 36, wf: 114, wy: 65, wr: 14, roundHead: [115, 27, 5.2], chromeLis: true, tail: [16, 44, 5, 6.5], seatCol: '#5c3a21', mirror: [102, 15], gaya: 'skutik'
    },
    vespa946: {
      body: 'M 20,48 C 24,38 42,36 62,43 L 72,62 L 97,62 L 99,30 C 110,30 119,38 117,50 L 112,63 L 40,63 Z',
      seat: 'M 28,34 C 42,33 58,36 67,41 L 64,44 C 52,40 38,39 28,39 Z',
      headCap: 'M 96,21 C 103,19 112,20 115,27 L 111,31 L 97,30 Z',
      fender: 'M 101,51 C 111,47 123,49 127,57 L 120,59 Z',
      fork: [114, 65, 104, 30], shock: [38, 63, 45, 48], exhaust: [24, 58, 54, 63],
      wb: 36, wf: 114, wy: 65, wr: 14, roundHead: [115, 27, 5], chromeLis: true, tail: [19, 44, 5, 5], seatCol: '#7c2d12', mirror: [102, 15], gaya: 'skutik'
    },
    maxi: {
      body: 'M 14,43 L 64,45 L 78,55 L 98,51 L 108,29 C 120,31 130,38 130,49 L 121,63 L 36,63 Z',
      seat: 'M 18,40 C 36,34 58,36 70,45 L 66,49 L 18,45 Z',
      visor: 'M 104,28 L 118,31 L 112,13 L 102,16 Z',
      fender: 'M 104,50 C 114,47 126,49 131,56 L 124,58 Z',
      fork: [119, 63, 108, 30], shock: [33, 62, 40, 44], tabungShock: true, exhaust: [16, 54, 58, 63],
      wb: 34, wf: 119, wy: 64, wr: 15.5, head: [122, 41, 8, 6.5], drl: 'M 116,35 L 128,39', tail: [12, 41, 6, 6], mirror: [105, 18], gaya: 'maxi'
    },
    adv: {
      body: 'M 14,40 L 62,43 L 76,53 L 98,49 L 106,27 C 119,29 129,36 130,46 L 120,61 L 38,61 Z',
      seat: 'M 18,38 C 36,33 58,35 69,43 L 65,47 L 18,42 Z',
      visor: 'M 103,26 L 116,28 L 110,8 L 100,11 Z',
      fender: 'M 105,46 C 116,44 128,47 132,53 L 125,55 Z',
      fork: [120, 62, 108, 28], shock: [34, 61, 40, 42], tabungShock: true, exhaust: [16, 51, 56, 62],
      wb: 34, wf: 120, wy: 63, wr: 16, head: [122, 38, 8, 6], drl: 'M 116,33 L 128,37', tail: [12, 39, 5, 6], mirror: [104, 15], gaya: 'maxi'
    },
    ev: {
      body: 'M 22,42 L 62,44 L 70,60 L 98,60 L 104,30 C 113,31 121,37 121,46 L 114,61 L 40,61 Z',
      seat: 'M 25,39 C 39,36 58,37 67,43 L 64,46 L 25,43 Z',
      headCap: 'M 98,21 L 113,23 L 111,30 L 99,29 Z',
      fender: 'M 103,50 C 113,47 123,50 127,56 L 121,58 Z',
      deck: [65, 56, 36, 6], fork: [115, 63, 105, 29], shock: [35, 62, 41, 45], ev: true,
      wb: 36, wf: 115, wy: 64, wr: 14.5, head: [116, 37, 7, 5], drl: 'M 111,33 L 121,35', tail: [19, 41, 5, 5], mirror: [102, 16], gaya: 'skutik'
    },
    bebek: {
      body: 'M 20,43 L 64,45 L 78,54 L 94,46 L 102,30 L 116,34 L 112,54 L 84,60 L 42,56 Z',
      seat: 'M 24,40 C 40,37 59,38 68,43 L 66,46 L 24,44 Z',
      headCap: 'M 97,22 L 112,24 L 110,31 L 98,30 Z',
      fender: 'M 103,47 C 113,44 124,47 128,53 L 122,55 Z',
      fork: [117, 63, 104, 29], shock: [34, 62, 40, 44], exhaust: [18, 56, 64, 63], engine: [66, 52, 22, 13],
      wb: 35, wf: 117, wy: 64, wr: 16, head: [108, 25, 6, 5.5], tail: [18, 42, 5, 5.5], mirror: [102, 16], gaya: 'skutik'
    },
    ayago: {
      body: 'M 16,39 L 62,43 L 86,44 L 100,40 L 106,54 L 78,59 L 40,51 Z',
      seat: 'M 21,37 C 38,35 58,37 68,42 L 65,45 L 21,41 Z',
      headCap: 'M 102,24 L 118,28 L 114,37 L 101,34 Z',
      fender: 'M 104,47 C 114,44 125,47 129,53 L 123,55 Z',
      fork: [118, 63, 105, 25], shock: [52, 58, 58, 44], exhaust: [18, 54, 66, 62], engine: [72, 48, 22, 16],
      wb: 34, wf: 118, wy: 64, wr: 16, head: [114, 28, 6.5, 6], tail: [14, 38, 5, 5], mirror: [104, 17], gaya: 'klasik'
    },
    trail: {
      body: 'M 12,34 L 54,38 L 76,34 L 104,32 L 108,45 L 82,51 L 46,45 Z',
      seat: 'M 22,34 L 74,35 L 74,40 L 22,39 Z',
      headCap: 'M 98,21 L 112,24 L 110,33 L 98,31 Z',
      fender: 'M 104,35 C 116,34 128,36 135,40 L 129,42 C 121,39 112,39 104,40 Z',
      fork: [120, 61, 103, 22], shock: [48, 56, 56, 40], exhaust: [16, 40, 60, 48], engine: [66, 45, 24, 16],
      wb: 33, wf: 120, wy: 62, wr: 17.5, rim: 'spoke', head: [108, 24, 6, 6], tail: [11, 33, 4.5, 4], mirror: [101, 14], gaya: 'trail'
    },
    /* P499: motor petualang besar (bukan skuter): rangka trail, velg palang, kaca tinggi */
    petualang: {
      body: 'M 12,34 L 54,38 L 76,34 L 104,32 L 108,45 L 82,51 L 46,45 Z',
      seat: 'M 22,35 C 40,33 60,34 74,37 L 74,41 L 22,40 Z',
      fork: [121, 62, 104, 24], shock: [48, 56, 56, 40], exhaust: [16, 40, 60, 48], engine: [64, 44, 28, 18],
      wb: 33, wf: 121, wy: 62, wr: 17.5, rim: 'alloy', head: [108, 24, 6, 6], tail: [11, 33, 4.5, 4], mirror: [101, 14], gaya: 'trail'
    },
    klasik: {
      body: 'M 64,34 C 72,27 94,27 102,34 L 100,45 L 66,45 Z',
      seat: 'M 24,38 L 68,38 L 68,45 L 24,45 Z',
      fender: 'M 104,47 C 114,44 125,47 129,53 L 123,55 Z',
      fork: [118, 63, 103, 26], shock: [35, 62, 42, 44], exhaust: [16, 60, 74, 63], engine: [62, 45, 28, 18],
      wb: 35, wf: 118, wy: 64, wr: 16, rim: 'spoke', roundHead: [111, 31, 5.5], seatCol: '#3e2723', tail: [20, 40, 5, 5], mirror: [101, 17], gaya: 'klasik'
    },
    naked: {
      body: 'M 16,35 L 54,42 L 66,31 C 78,27 98,29 108,39 L 102,52 L 64,52 L 42,46 Z',
      seat: 'M 22,35 L 64,40 L 62,45 L 20,39 Z',
      headCap: 'M 105,28 L 118,32 L 115,40 L 104,37 Z',
      fender: 'M 105,47 C 115,44 126,47 130,54 L 124,56 Z',
      fork: [119, 63, 105, 27], usdGold: true, shock: [52, 57, 60, 44], exhaust: [22, 54, 66, 62], engine: [64, 46, 28, 17],
      wb: 34, wf: 119, wy: 64, wr: 16, head: [114, 31, 6, 6], tail: [14, 34, 5, 4.5], mirror: [104, 19], gaya: 'sport'
    },
    sport: {
      body: 'M 11,31 C 28,34 46,39 58,41 C 66,30 82,25 98,28 C 112,30 124,33 130,38 C 127,47 122,55 117,59 L 69,59 C 56,55 46,48 38,42 L 11,35 Z',
      seat: 'M 17,31 C 32,33 48,37 62,41 L 59,45 C 45,42 30,38 15,35 Z',
      visor: 'M 102,30 L 125,35 C 120,24 114,20 105,21 L 100,25 Z',
      fender: 'M 106,48 C 116,45 127,48 131,55 L 124,57 Z',
      fork: [120, 63, 109, 32], usdGold: true, shock: [52, 57, 60, 44], exhaust: [18, 50, 66, 61],
      wb: 33, wf: 120, wy: 64, wr: 16, head: [121, 38, 8, 4.5], tail: [10, 31, 5, 3.8], mirror: [110, 20], gaya: 'sport'
    },
    superbike: {
      body: 'M 9,28 C 28,32 48,38 60,40 C 68,28 84,23 102,26 C 116,29 128,33 134,38 C 130,49 124,57 119,61 L 67,61 C 54,56 44,48 35,40 L 9,32 Z',
      seat: 'M 15,29 C 32,32 48,36 62,40 L 59,44 C 44,41 28,37 13,33 Z',
      visor: 'M 104,29 L 128,35 C 122,22 115,18 106,19 L 101,23 Z',
      fender: 'M 107,48 C 118,45 129,48 133,55 L 126,57 Z',
      winglet: [120, 41, 12, 3.2],
      fork: [121, 63, 110, 31], usdGold: true, shock: [52, 57, 60, 43], exhaust: [16, 48, 66, 60],
      wb: 32, wf: 121, wy: 64, wr: 16.5, head: [124, 38, 9, 4.2], tail: [8, 28, 5, 3.6], mirror: [112, 19], gaya: 'sport'
    },
    cruiser: {
      body: 'M 56,41 C 64,29 94,28 106,39 C 106,46 102,51 98,53 L 58,53 Z',
      seat: 'M 25,45 C 38,43 52,44 62,48 L 59,53 C 46,51 34,51 24,50 Z',
      fender: 'M 108,49 C 118,46 129,48 133,55 L 127,57 Z',
      fork: [123, 63, 102, 28], shock: [46, 60, 56, 48], exhaust: [20, 46, 86, 52], engine: [58, 47, 34, 18],
      wb: 34, wf: 123, wy: 64, wr: 16.5, head: [111, 34, 8, 5.5], tail: [22, 45, 5, 4.5], mirror: [100, 21], gaya: 'klasik'
    }
  };

  /* ---------- 2. SPESIFIKASI PER MODEL (SEMUA 65 MOTOR DI N.motor + MOTOR BEKAS) ---------- */
  var SPEK = {
    dazz:        { a: 'skutik',    w: '#dc2626' },
    revo:        { a: 'bebek',     w: '#1f2937', livery: '#dc2626' },
    mio:         { a: 'skutik',    w: '#2563eb', livery: '#facc15' },
    beat:        { a: 'skutik',    w: '#dc2626', livery: '#f8fafc' },
    gear:        { a: 'skutik',    w: '#0ea5e9', livery: '#1e293b' },
    supra:       { a: 'bebek',     w: '#18181b', livery: '#ef4444' },
    scoopy:      { a: 'retro',     w: '#f5f0e6', rimCol: '#c9a654' },
    vario:       { a: 'vario',     w: '#b91c1c', livery: '#f8fafc' },
    mxking:      { a: 'ayago',     w: '#1d4ed8', livery: '#facc15' },
    icon:        { a: 'ev',        w: '#f8fafc', livery: '#38bdf8' },
    aerox:       { a: 'aerox',     w: '#1e3a8a', livery: '#38bdf8', rimCol: '#f97316' },
    vario160:    { a: 'vario',     w: '#1f2937', livery: '#d4a843', rimCol: '#c9a654' },
    vario160_27: { a: 'vario',     w: '#0f172a', livery: '#d4a843', rimCol: '#c9a654' },
    nmax:        { a: 'maxi',      w: '#1f2937', rimCol: '#c9a654' },
    nmaxturbo:   { a: 'maxi',      w: '#4a3f35', livery: '#d4a843', rimCol: '#c9a654' },
    nmax_27:     { a: 'maxi',      w: '#1e293b', livery: '#38bdf8', rimCol: '#c9a654' },
    pcx160:      { a: 'maxi',      w: '#f8fafc', rimCol: '#c9a654' },
    pcxroadsync: { a: 'maxi',      w: '#7f1d1d', rimCol: '#c9a654' },
    pcx160_28:   { a: 'maxi',      w: '#e2e8f0', livery: '#38bdf8', rimCol: '#c9a654' },
    nex2:        { a: 'skutik',    w: '#334155', livery: '#38bdf8' },
    address:     { a: 'skutik',    w: '#1e293b', livery: '#cbd5e1' },
    genio:       { a: 'retro',     w: '#27272a', seatCol: '#6b4226' },
    fazzio:      { a: 'retro',     w: '#38bdf8', seatCol: '#1f2937' },
    lexi155:     { a: 'vario',     w: '#334155', livery: '#94a3b8' },
    filano:      { a: 'retro',     w: '#d6d3d1', seatCol: '#6b4226', rimCol: '#94a3b8' },
    stylo160:    { a: 'retro',     w: '#14532d', seatCol: '#78350f', rimCol: '#c9a654' },
    adv160:      { a: 'adv',       w: '#991b1b', livery: '#18181b', rimCol: '#c9a654' },
    vespa:       { a: 'vespa',     w: '#f8fafc' },
    vespasprint: { a: 'vespa',     w: '#eab308', seatCol: '#18181b', rimCol: '#18181b' },
    vespagts:    { a: 'vespa',     w: '#334155', livery: '#facc15', seatCol: '#18181b' },
    vespa946:    { a: 'vespa946',  w: '#f5f0e1', livery: '#15803d', rimCol: '#d4a843' },
    xmax250:     { a: 'maxi',      w: '#374151', livery: '#d4a843', rimCol: '#c9a654' },
    forza250:    { a: 'maxi',      w: '#1e293b', livery: '#cbd5e1', rimCol: '#c9a654' },
    aeroxalpha:  { a: 'aerox',     w: '#dc2626', livery: '#f8fafc', rimCol: '#d4a843' },
    em1e:        { a: 'ev',        w: '#e2e8f0', livery: '#0ea5e9' },
    cuve:        { a: 'ev',        w: '#1e293b', livery: '#38bdf8' },
    alvacervo:   { a: 'aerox',     w: '#f97316', livery: '#18181b', ev: true },
    satriafu:    { a: 'ayago',     w: '#1d4ed8', livery: '#ef4444' },
    cb150r:      { a: 'naked',     w: '#991b1b', livery: '#18181b' },
    klx150:      { a: 'trail',     w: '#16a34a', livery: '#f8fafc' },
    w175:        { a: 'klasik',    w: '#14532d', livery: '#d4a843' },
    f1zr:        { a: 'ayago',     w: '#2563eb', livery: '#f8fafc' },
    satria120:   { a: 'ayago',     w: '#dc2626', livery: '#18181b' },
    rxking135:   { a: 'klasik',    w: '#facc15', livery: '#18181b' },
    rxking:      { a: 'klasik',    w: '#18181b', livery: '#dc2626' },
    crf150l:     { a: 'trail',     w: '#dc2626', livery: '#f8fafc', usdGold: true },
    wr155r:      { a: 'trail',     w: '#1d4ed8', livery: '#f8fafc' },
    gsxr150:     { a: 'sport',     w: '#2563eb', livery: '#facc15' },
    cbr150:      { a: 'sport',     w: '#dc2626', livery: '#1e293b' },
    r15:         { a: 'sport',     w: '#1d4ed8', livery: '#0f172a' },
    r15m:        { a: 'sport',     w: '#cbd5e1', livery: '#1d4ed8' },
    mt25:        { a: 'naked',     w: '#1e293b', livery: '#06b6d4', rimCol: '#06b6d4' },
    cbr250:      { a: 'sport',     w: '#dc2626', livery: '#18181b' },
    cbr250sp:    { a: 'sport',     w: '#b91c1c', livery: '#f8fafc', rimCol: '#c9a654' },
    ninja250:    { a: 'sport',     w: '#16a34a', livery: '#f8fafc' },
    r25:         { a: 'sport',     w: '#1d4ed8', livery: '#f8fafc' },
    zx25r:       { a: 'sport',     w: '#16a34a', livery: '#18181b' },
    zx25rr:      { a: 'superbike', w: '#22c55e', livery: '#f8fafc' },
    zx4rr:       { a: 'superbike', w: '#16a34a', livery: '#facc15' },
    zx6r:        { a: 'superbike', w: '#16a34a', livery: '#f8fafc' },
    zx10r:       { a: 'superbike', w: '#15803d', livery: '#f8fafc' },
    harleysport: { a: 'cruiser',   w: '#18181b', livery: '#d97706', rimCol: '#c9a654' },
    r1m:         { a: 'superbike', w: '#cbd5e1', livery: '#1d4ed8' },
    cbr1000:     { a: 'superbike', w: '#dc2626', livery: '#1d4ed8', rimCol: '#c9a654' },
    h2:          { a: 'superbike', w: '#18181b', livery: '#22c55e', trellis: '#22c55e' },
    s1000rr:     { a: 'superbike', w: '#f8fafc', livery: '#dc2626', livery2: '#1d4ed8' },
    panigalev4:  { a: 'superbike', w: '#dc2626', livery: '#18181b' },
    /* P85 (Fase D): Sepeda Listrik, Motor Listrik 2020+, & Skutik Baru */
    sepedalistrik_df7:   { a: 'ev',     w: '#ef4444', livery: '#f8fafc', rimCol: '#94a3b8' },
    sepedalistrik_selis: { a: 'retro',  w: '#0ea5e9', livery: '#f8fafc', ev: true },
    sepedalistrik_groza: { a: 'ev',     w: '#10b981', livery: '#1e293b', rimCol: '#94a3b8' },
    viar_q1:             { a: 'retro',  w: '#f8fafc', livery: '#0284c7', ev: true },
    gesits_g1:           { a: 'vario',  w: '#dc2626', livery: '#1e293b', ev: true },
    volta_401:           { a: 'skutik', w: '#1e293b', livery: '#22c55e', ev: true },
    alva_one:            { a: 'maxi',   w: '#38bdf8', livery: '#0f172a', ev: true },
    polytron_foxr:       { a: 'maxi',   w: '#b91c1c', livery: '#18181b', ev: true },
    adv150:              { a: 'adv',    w: '#7f1d1d', livery: '#18181b', rimCol: '#c9a654' },
    burgman125:          { a: 'maxi',   w: '#475569', livery: '#cbd5e1', rimCol: '#94a3b8' }
  };

  /* P137: ciri khas motor populer */
  var CIRI_MOTOR = {
    beat: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#f8fafc' }, scoopy: { headStyle: 'bulat', tailStyle: 'pill' }, vario: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#1f2937' }, vario160: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#1f2937' },
    mio: { headStyle: 'sipit', tailStyle: 'strip' }, gear: { headStyle: 'sipit', tailStyle: 'strip' }, genio: { headStyle: 'bulat', tailStyle: 'pill' }, fazzio: { headStyle: 'bulat', tailStyle: 'pill' }, filano: { headStyle: 'bulat', tailStyle: 'pill' }, stylo160: { headStyle: 'bulat', tailStyle: 'pill' },
    aerox: { headStyle: 'tajam', tailStyle: 'T' }, aeroxalpha: { headStyle: 'tajam', tailStyle: 'T' }, nmax: { headStyle: 'tajam', tailStyle: 'T' }, nmaxturbo: { headStyle: 'tajam', tailStyle: 'T' }, nmax_27: { headStyle: 'tajam', tailStyle: 'T' },
    pcx160: { headStyle: 'sipit', tailStyle: 'strip' }, pcxroadsync: { headStyle: 'sipit', tailStyle: 'strip' }, pcx160_28: { headStyle: 'sipit', tailStyle: 'strip' },
    adv160: { headStyle: 'tajam', tailStyle: 'strip' }, adv150: { headStyle: 'tajam', tailStyle: 'strip' }, xmax250: { headStyle: 'tajam', tailStyle: 'T' }, forza250: { headStyle: 'tajam', tailStyle: 'strip' },
    vespa: { headStyle: 'bulat', tailStyle: 'pill' }, vespasprint: { headStyle: 'bulat', tailStyle: 'pill' }, vespagts: { headStyle: 'bulat', tailStyle: 'pill' }, vespa946: { headStyle: 'bulat', tailStyle: 'pill' },
    revo: { headStyle: 'sipit', tailStyle: 'pill' }, supra: { headStyle: 'sipit', tailStyle: 'pill' },
    cb150r: { headStyle: 'tajam', tailStyle: 'strip' }, mt25: { headStyle: 'tajam', tailStyle: 'strip' }, klx150: { headStyle: 'tajam', tailStyle: 'pill' }, crf150l: { headStyle: 'tajam', tailStyle: 'pill' }, wr155r: { headStyle: 'tajam', tailStyle: 'pill' },
    gsxr150: { headStyle: 'tajam', tailStyle: 'strip' }, cbr150: { headStyle: 'tajam', tailStyle: 'strip' }, r15: { headStyle: 'tajam', tailStyle: 'strip' }, r15m: { headStyle: 'tajam', tailStyle: 'strip' }, cbr250: { headStyle: 'tajam', tailStyle: 'strip' }, cbr250sp: { headStyle: 'tajam', tailStyle: 'strip' },
    ninja250: { headStyle: 'tajam', tailStyle: 'strip' }, r25: { headStyle: 'tajam', tailStyle: 'strip' }, zx25r: { headStyle: 'tajam', tailStyle: 'strip' }, zx25rr: { headStyle: 'tajam', tailStyle: 'strip' }, zx4rr: { headStyle: 'tajam', tailStyle: 'strip' }, zx6r: { headStyle: 'tajam', tailStyle: 'strip' }, zx10r: { headStyle: 'tajam', tailStyle: 'strip' }, r1m: { headStyle: 'tajam', tailStyle: 'strip' }, cbr1000: { headStyle: 'tajam', tailStyle: 'strip' }, s1000rr: { headStyle: 'tajam', tailStyle: 'strip' }, panigalev4: { headStyle: 'tajam', tailStyle: 'strip' }, h2: { headStyle: 'tajam', tailStyle: 'strip' }
  };
  Object.keys(CIRI_MOTOR).forEach(function (k) { if (SPEK[k]) Object.keys(CIRI_MOTOR[k]).forEach(function (p) { SPEK[k][p] = CIRI_MOTOR[k][p]; }); });

  /* P138: tahap 3 — sisa model motor */
  var CIRI_MOTOR3 = {
    dazz: { headStyle: 'bulat', tailStyle: 'pill' }, mxking: { headStyle: 'sipit', tailStyle: 'pill' }, satriafu: { headStyle: 'tajam', tailStyle: 'pill' }, rxking: { headStyle: 'bulat', tailStyle: 'pill' }, w175: { headStyle: 'bulat', tailStyle: 'pill' }, harleysport: { headStyle: 'bulat', tailStyle: 'pill' },
    vario160_27: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#1f2937' }, nex2: { headStyle: 'sipit', tailStyle: 'strip' }, address: { headStyle: 'sipit', tailStyle: 'strip' }, lexi155: { headStyle: 'tajam', tailStyle: 'strip' }, burgman125: { headStyle: 'tajam', tailStyle: 'strip' },
    alvacervo: { headStyle: 'tajam', tailStyle: 'T' }, icon: { headStyle: 'bulat', tailStyle: 'pill', aksen: '#38bdf8' }, em1e: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }, cuve: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' },
    sepedalistrik_df7: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }, sepedalistrik_selis: { headStyle: 'bulat', tailStyle: 'pill' }, sepedalistrik_groza: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' },
    viar_q1: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }, gesits_g1: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }, volta_401: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }, alva_one: { headStyle: 'tajam', tailStyle: 'T', aksen: '#22c55e' }, polytron_foxr: { headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' }
  };
  Object.keys(CIRI_MOTOR3).forEach(function (k) { if (SPEK[k]) Object.keys(CIRI_MOTOR3[k]).forEach(function (p) { SPEK[k][p] = CIRI_MOTOR3[k][p]; }); });

  /* P221: tambahan 21 motor (harian, sport, listrik), memakai bentuk vektor yang sama dengan motor lain */
  var MOTOR_P221 = {
    beatstreet:   { a: 'skutik', w: '#18181b', livery: '#f97316', headStyle: 'sipit', tailStyle: 'strip', aksen: '#f8fafc' },
    vario150:     { a: 'vario',  w: '#1d4ed8', livery: '#f8fafc', headStyle: 'sipit', tailStyle: 'strip', aksen: '#1f2937' },
    cb150verza:   { a: 'naked',  w: '#18181b', livery: '#f97316', headStyle: 'tajam', tailStyle: 'pill' },
    sonic150:     { a: 'ayago',  w: '#dc2626', livery: '#f8fafc', headStyle: 'tajam', tailStyle: 'pill' },
    supragtr:     { a: 'ayago',  w: '#111827', livery: '#ef4444', headStyle: 'tajam', tailStyle: 'pill' },
    mt15:         { a: 'naked',  w: '#0e7490', livery: '#1e293b', rimCol: '#06b6d4', headStyle: 'tajam', tailStyle: 'strip' },
    jupiter:      { a: 'bebek',  w: '#2563eb', livery: '#f8fafc', headStyle: 'sipit', tailStyle: 'pill' },
    vega:         { a: 'bebek',  w: '#dc2626', livery: '#18181b', headStyle: 'sipit', tailStyle: 'pill' },
    xride:        { a: 'skutik', w: '#16a34a', livery: '#facc15', headStyle: 'tajam', tailStyle: 'strip' },
    freego:       { a: 'skutik', w: '#e2e8f0', livery: '#2563eb', headStyle: 'bulat', tailStyle: 'pill' },
    miosoul:      { a: 'skutik', w: '#f97316', livery: '#18181b', headStyle: 'sipit', tailStyle: 'strip' },
    dtracker:     { a: 'trail',  w: '#16a34a', livery: '#f8fafc', headStyle: 'tajam', tailStyle: 'pill' },
    gsxs150:      { a: 'naked',  w: '#2563eb', livery: '#f8fafc', headStyle: 'tajam', tailStyle: 'strip' },
    smash:        { a: 'bebek',  w: '#1f2937', livery: '#3b82f6', headStyle: 'sipit', tailStyle: 'pill' },
    ntorq:        { a: 'skutik', w: '#1e3a8a', livery: '#facc15', headStyle: 'tajam', tailStyle: 'strip' },
    apache:       { a: 'naked',  w: '#dc2626', livery: '#18181b', headStyle: 'tajam', tailStyle: 'strip' },
    imperiale:    { a: 'klasik', w: '#7f1d1d', livery: '#d4a843', headStyle: 'bulat', tailStyle: 'pill' },
    unitedt1800:  { a: 'retro',  w: '#f8fafc', livery: '#0ea5e9', ev: true, headStyle: 'bulat', tailStyle: 'pill', aksen: '#22c55e' },
    polytron_foxs:{ a: 'vario',  w: '#1e293b', livery: '#38bdf8', ev: true, headStyle: 'sipit', tailStyle: 'strip', aksen: '#22c55e' },
    smoot_tempur: { a: 'retro',  w: '#d6d3d1', livery: '#15803d', ev: true, headStyle: 'bulat', tailStyle: 'pill', seatCol: '#6b4226' },
    yadea_g5:     { a: 'maxi',   w: '#0ea5e9', livery: '#f8fafc', ev: true, headStyle: 'tajam', tailStyle: 'T', aksen: '#22c55e' },
    /* P339: Tambahan Katalog Motor 2018–2020 */
    mio_s18:      { a: 'skutik', w: '#f8fafc', livery: '#0ea5e9', headStyle: 'sipit', tailStyle: 'pill' },
    nex2cross:    { a: 'skutik', w: '#18181b', livery: '#22c55e', headStyle: 'tajam', tailStyle: 'strip' },
    lexi125:      { a: 'vario',  w: '#1f2937', livery: '#cbd5e1', headStyle: 'sipit', tailStyle: 'strip' },
    pcx150:       { a: 'maxi',   w: '#f8fafc', livery: '#94a3b8', headStyle: 'sipit', tailStyle: 'strip' },
    vespalx125:   { a: 'vespa',  w: '#dc2626', seatCol: '#18181b', headStyle: 'bulat', tailStyle: 'pill' },
    lambrettav200:{ a: 'vespa',  w: '#f97316', livery: '#18181b', seatCol: '#18181b', headStyle: 'sipit', tailStyle: 'strip' },
    monkey125:    { a: 'klasik', w: '#facc15', livery: '#f8fafc', usdGold: true, headStyle: 'bulat', tailStyle: 'pill' },
    supercub125:  { a: 'bebek',  w: '#1d4ed8', livery: '#f8fafc', seatCol: '#991b1b', headStyle: 'bulat', tailStyle: 'pill' },
    niu_nqi:      { a: 'retro',  w: '#18181b', livery: '#dc2626', ev: true, headStyle: 'bulat', tailStyle: 'pill' },
    w175tr:       { a: 'trail',  w: '#f8fafc', livery: '#16a34a', headStyle: 'bulat', tailStyle: 'pill' },
    w175cafe:     { a: 'klasik', w: '#facc15', livery: '#18181b', headStyle: 'bulat', tailStyle: 'pill' },
    xsr155:       { a: 'klasik', w: '#cbd5e1', livery: '#18181b', usdGold: true, headStyle: 'bulat', tailStyle: 'pill' },
    gsx250_katana:{ a: 'sport',  w: '#18181b', livery: '#dc2626', headStyle: 'tajam', tailStyle: 'strip' },
    versysx250:   { a: 'petualang',    w: '#16a34a', livery: '#18181b', headStyle: 'tajam', tailStyle: 'pill' },
    crf250rally:  { a: 'trail',  w: '#dc2626', livery: '#f8fafc', usdGold: true, headStyle: 'bulat', tailStyle: 'pill' },
    bmw_g310r:    { a: 'naked',  w: '#f8fafc', livery: '#1d4ed8', usdGold: true, headStyle: 'tajam', tailStyle: 'strip' },
    rebel500:     { a: 'cruiser',w: '#18181b', livery: '#334155', headStyle: 'bulat', tailStyle: 'pill' },
    cbr500r:      { a: 'sport',  w: '#dc2626', livery: '#18181b', headStyle: 'tajam', tailStyle: 'strip' },
    ninja650_20:  { a: 'sport',  w: '#16a34a', livery: '#18181b', headStyle: 'tajam', tailStyle: 'strip' },
    cbr650r:      { a: 'superbike', w: '#b91c1c', livery: '#18181b', usdGold: true, headStyle: 'tajam', tailStyle: 'strip' },
    mt09_19:      { a: 'naked',  w: '#334155', livery: '#f97316', rimCol: '#f97316', headStyle: 'tajam', tailStyle: 'strip' },
    z900rs:       { a: 'klasik', w: '#7c2d12', livery: '#f59e0b', usdGold: true, headStyle: 'bulat', tailStyle: 'pill' },
    tmaxdx:       { a: 'maxi',   w: '#1e293b', livery: '#d4a843', rimCol: '#c9a654', headStyle: 'tajam', tailStyle: 'T' },
    scrambler800: { a: 'klasik', w: '#facc15', livery: '#18181b', usdGold: true, headStyle: 'bulat', tailStyle: 'pill' },
    monster821:   { a: 'naked',  w: '#dc2626', livery: '#18181b', trellis: '#dc2626', headStyle: 'bulat', tailStyle: 'strip' },
    africatwin20: { a: 'petualang',  w: '#dc2626', livery: '#1d4ed8', usdGold: true, rimCol: '#d4a843', headStyle: 'tajam', tailStyle: 'strip' },
    r1250gs:      { a: 'petualang',    w: '#cbd5e1', livery: '#1d4ed8', usdGold: true, rimCol: '#d4a843', headStyle: 'tajam', tailStyle: 'strip' },
    goldwing19:   { a: 'cruiser',   w: '#7f1d1d', livery: '#d4a843', rimCol: '#cbd5e1', headStyle: 'tajam', tailStyle: 'strip' },
    /* P550: Katalog Motor Indonesia 2000–2020 */
    kharisma:     { a: 'bebek',     w: '#1d4ed8', livery: '#cbd5e1', headStyle: 'bebek', tailStyle: 'pill' },
    shogun125:    { a: 'bebek',     w: '#dc2626', livery: '#18181b', headStyle: 'tajam', tailStyle: 'pill' },
    mio_sporty:   { a: 'skutik',    w: '#dc2626', livery: '#f8fafc', headStyle: 'bulat', tailStyle: 'pill' },
    vario110:     { a: 'skutik',    w: '#1e293b', livery: '#dc2626', headStyle: 'tajam', tailStyle: 'pill' },
    beat_karbu:   { a: 'skutik',    w: '#ec4899', livery: '#f8fafc', headStyle: 'tajam', tailStyle: 'pill' },
    spin125:      { a: 'skutik',    w: '#1d4ed8', livery: '#cbd5e1', headStyle: 'tajam', tailStyle: 'pill' },
    spacy110:     { a: 'skutik',    w: '#f8fafc', livery: '#dc2626', headStyle: 'bulat', tailStyle: 'pill' },
    xeon125:      { a: 'skutik',    w: '#facc15', livery: '#18181b', headStyle: 'tajam', tailStyle: 'strip' },
    thunder125:   { a: 'klasik',    w: '#1d4ed8', livery: '#cbd5e1', headStyle: 'bulat', tailStyle: 'pill' },
    megapro:      { a: 'naked',     w: '#18181b', livery: '#dc2626', headStyle: 'bulat', tailStyle: 'pill' },
    tiger200:     { a: 'klasik',    w: '#991b1b', livery: '#d4a843', headStyle: 'bulat', tailStyle: 'pill' },
    vixion_old:   { a: 'naked',     w: '#b91c1c', livery: '#18181b', headStyle: 'tajam', tailStyle: 'pill' },
    byson150:     { a: 'naked',     w: '#334155', livery: '#f97316', headStyle: 'tajam', tailStyle: 'pill' },
    scorpio225:   { a: 'klasik',    w: '#18181b', livery: '#94a3b8', headStyle: 'bulat', tailStyle: 'pill' },
    ninja150rr:   { a: 'sport',     w: '#16a34a', livery: '#f8fafc', headStyle: 'tajam', tailStyle: 'pill' },
    suzuki_nexcross: { a: 'skutik', w: '#facc15', livery: '#18181b', headStyle: 'tajam', tailStyle: 'pill' },
    vespa_s125:   { a: 'retro',     w: '#f97316', livery: '#18181b', headStyle: 'bulat', tailStyle: 'pill' },
    kawasaki_klx230: { a: 'trail',  w: '#16a34a', livery: '#18181b', headStyle: 'tajam', tailStyle: 'pill' },
    benelli_pe250:{ a: 'cruiser',   w: '#18181b', livery: '#94a3b8', rimCol: '#cbd5e1', headStyle: 'bulat', tailStyle: 'pill' },
    royal_classic350:{ a: 'klasik', w: '#365314', livery: '#d4a843', rimCol: '#cbd5e1', headStyle: 'bulat', tailStyle: 'pill' }
  };
  Object.keys(MOTOR_P221).forEach(function (k) { SPEK[k] = MOTOR_P221[k]; });

  function ambilSpek(id) {
    var bid = String(id || 'beat').replace(/-bekas$/, '');
    var s = SPEK[bid] || { a: 'skutik', w: '#dc2626' };
    var base = ARCH[s.a] || ARCH.skutik;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    Object.keys(s).forEach(function (k) { if (s[k] !== undefined) out[k] = s[k]; });
    out.bid = bid;
    return out;
  }

  /* ---------- P137: ciri khas per model motor (bentuk lampu depan/belakang, aksen panel) ---------- */
  function ciriMotor(sp) {
    var o = [], INK = '#0f172a', hs = sp.headStyle, ts = sp.tailStyle, h = sp.head, tl = sp.tail;
    if (h && hs) {
      var hx = h[0], hy = h[1], hw = h[2], hh = h[3];
      if (hs === 'sipit') o.push({ k: 'p', d: 'M ' + (hx - 1) + ',' + (hy + hh * 0.7) + ' L ' + (hx + hw + 1) + ',' + (hy - 0.5) + ' L ' + (hx + hw + 2) + ',' + (hy + hh * 0.45) + ' L ' + hx + ',' + (hy + hh + 0.5) + ' Z', f: '#e0f2fe', s: INK, w: 0.55 });
      else if (hs === 'tajam') o.push({ k: 'p', d: 'M ' + (hx - 1) + ',' + (hy + hh) + ' L ' + (hx + hw * 0.5) + ',' + (hy - 1) + ' L ' + (hx + hw + 2) + ',' + (hy + hh * 0.35) + ' L ' + (hx + hw) + ',' + (hy + hh + 1) + ' Z', f: '#e0f2fe', s: INK, w: 0.55 });
      else if (hs === 'bulat') o.push({ k: 'c', x: hx + hw / 2 + 1, y: hy + hh / 2, r: Math.max(hw, hh) / 2 + 1.5, f: '#fff7d6', s: INK, w: 0.65 });
    }
    if (tl && ts) {
      var tx = tl[0], ty = tl[1], tw = tl[2], th = tl[3];
      if (ts === 'strip') o.push({ k: 'r', x: tx - 3, y: ty + 1, w: tw + 3, h: 2.4, f: '#ef4444', s: INK, sw: 0.45 });
      else if (ts === 'T') { o.push({ k: 'r', x: tx - 3, y: ty, w: tw + 3, h: 2.2, f: '#ef4444', s: INK, sw: 0.45 }); o.push({ k: 'r', x: tx - 1, y: ty, w: 2.4, h: th + 2, f: '#ef4444', s: INK, sw: 0.45 }); }
      else if (ts === 'pill') o.push({ k: 'p', d: 'M ' + (tx - 2) + ',' + (ty + 3) + ' L ' + (tx + tw) + ',' + ty + ' L ' + (tx + tw) + ',' + (ty + th) + ' L ' + (tx - 2) + ',' + (ty + th - 1) + ' Z', f: '#ef4444', s: INK, w: 0.5 });
    }
    if (sp.aksen) o.push({ k: 'p', d: sp.aksenPath || 'M 99,34 L 105,31 L 113,58 L 101,58 Z', f: sp.aksen, s: 'none', w: 0, a: 0.92 });
    return o;
  }
  function lukisMotorCanvas(cx, list) {
    list.forEach(function (s) {
      if (s.k === 'p') { parsePath(cx, s.d); cx.globalAlpha = s.a || 1; cx.fillStyle = s.f; cx.fill(); cx.globalAlpha = 1; if (s.w) { cx.strokeStyle = s.s; cx.lineWidth = s.w; cx.stroke(); } }
      else if (s.k === 'c') { cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, Math.PI * 2); cx.fillStyle = s.f; cx.fill(); cx.strokeStyle = s.s; cx.lineWidth = s.w; cx.stroke(); }
      else if (s.k === 'r') { cx.fillStyle = s.f; cx.fillRect(s.x, s.y, s.w, s.h); cx.strokeStyle = s.s; cx.lineWidth = s.sw; cx.strokeRect(s.x, s.y, s.w, s.h); }
    });
  }
  function lukisMotorSvg(list) {
    var h = '';
    list.forEach(function (s) {
      if (s.k === 'p') h += '<path d="' + s.d + '" fill="' + s.f + '"' + (s.a ? ' opacity="' + s.a + '"' : '') + (s.w ? ' stroke="' + s.s + '" stroke-width="' + s.w + '" stroke-linejoin="round"' : '') + '/>';
      else if (s.k === 'c') h += '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.r + '" fill="' + s.f + '" stroke="' + s.s + '" stroke-width="' + s.w + '"/>';
      else if (s.k === 'r') h += '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" fill="' + s.f + '" stroke="' + s.s + '" stroke-width="' + s.sw + '"/>';
    });
    return h;
  }

  /* ---------- 3. P179: PERAKIT MOTOR REALISTIS — satu daftar bentuk untuk SVG (dealer/garasi) & canvas (jalan) ---------- */
  var KELUARGA = { skutik: 'step', vario: 'step', retro: 'step', ev: 'step', vespa: 'step', vespa946: 'step', aerox: 'maxi', maxi: 'maxi', adv: 'maxi', bebek: 'bebek', ayago: 'bebek' };
  function lg(x1, y1, x2, y2, st) { return { g: 'l', x1: x1, y1: y1, x2: x2, y2: y2, st: st }; }
  function rg(x, y, r, st) { return { g: 'r', x: x, y: y, r: r, st: st }; }
  function P(d, f, s, w, a) { return { k: 'p', d: d, f: f, s: s || 'none', w: w || 0, a: a }; }
  function C(x, y, r, f, s, w) { return { k: 'c', x: x, y: y, r: r, f: f, s: s || 'none', w: w || 0 }; }
  function L(x1, y1, x2, y2, s, w) { return { k: 'l', x1: x1, y1: y1, x2: x2, y2: y2, s: s, w: w }; }
  function n1(v) { return Math.round(v * 10) / 10; }
  /* bentuk path dari daftar perintah: ['M',x,y,'L',x,y,'C',x,y,x,y,x,y,'Z'] */
  function D(cmd) {
    var out = [], i = 0;
    while (i < cmd.length) {
      var c = cmd[i++];
      if (c === 'Z') { out.push('Z'); continue; }
      var n = c === 'C' ? 6 : 2, seg = [];
      for (var j = 0; j < n; j++) seg.push(n1(cmd[i++]));
      var pts = []; for (var k = 0; k < seg.length; k += 2) pts.push(seg[k] + ',' + seg[k + 1]);
      out.push(c + ' ' + pts.join(' '));
    }
    return out.join(' ');
  }
  var KROM = ['#f8fafc', '#cbd5e1', '#64748b'];
  function cat(w) { return lg(0, 16, 0, 66, [[0, geserHex(w, 74)], [0.22, geserHex(w, 30)], [0.46, w], [0.58, geserHex(w, -22)], [0.76, geserHex(w, -46)], [1, geserHex(w, -72)]]); }

  function rodaOps(x, y, r, rot, rimCol, wire, rem, jenisRem, kasar) {
    var o = [], col = rimCol || '#9ca3af';
    o.push(C(x, y, r + 0.85, '#090b0f'));
    o.push(C(x, y, r, rg(x - r * 0.2, y - r * 0.3, r, [[0, '#3b4048'], [0.72, '#17191e'], [1, '#060708']])));
    /* P498: tapak ban (alur di tepi ban, kotak tebal untuk ban dual-purpose) */
    for (var tp = 0; tp < 22; tp++) {
      var at = rot + tp * Math.PI * 2 / 22, ca = Math.cos(at), sa = Math.sin(at);
      if (kasar) o.push(L(x + ca * r * 0.86, y + sa * r * 0.86, x + ca * (r + 0.7), y + sa * (r + 0.7), '#0a0b0d', 1.8));
      else o.push(L(x + ca * r * 0.9, y + sa * r * 0.9, x + ca * r * 0.99, y + sa * r * 0.99, 'rgba(255,255,255,0.07)', 0.6));
    }
    o.push(C(x, y, r * 0.88, 'none', 'rgba(255,255,255,0.08)', r * 0.07));
    o.push(P(D(['M', x - r * 0.8, y - r * 0.38, 'C', x - r * 0.6, y - r * 0.8, x - r * 0.1, y - r * 0.95, x + r * 0.25, y - r * 0.86]), 'none', 'rgba(255,255,255,0.18)', 0.8));
    o.push(C(x, y, r * 0.72, 'none', lg(x - r, y - r, x + r, y + r, [[0, geserHex(col, 50)], [0.5, col], [1, geserHex(col, -50)]]), r * 0.09));
    o.push(C(x, y, r * 0.66, '#1c2027'));
    o.push(C(x, y, r * 0.75, 'none', 'rgba(255,255,255,0.55)', 0.35));
    if (rem === 'disc') {
      o.push(C(x, y, r * 0.48, lg(x - r * 0.4, y - r * 0.4, x + r * 0.4, y + r * 0.4, [[0, '#e5e7eb'], [1, '#6b7280']]), '#4b5563', 0.5));
      for (var h = 0; h < 10; h++) {
        var ah = rot * 0.5 + h * Math.PI / 5;
        o.push(C(x + Math.cos(ah) * r * 0.39, y + Math.sin(ah) * r * 0.39, Math.max(0.42, r * 0.04), '#374151'));
        o.push(C(x + Math.cos(ah + 0.31) * r * 0.32, y + Math.sin(ah + 0.31) * r * 0.32, Math.max(0.36, r * 0.032), '#374151'));
      }
      o.push(C(x, y, r * 0.27, lg(x - r * 0.2, y - r * 0.2, x + r * 0.2, y + r * 0.2, [[0, '#78716c'], [1, '#27272a']]), '#52525b', 0.4));
      for (var rb = 0; rb < 5; rb++) { var ab = rot * 0.5 + rb * Math.PI * 0.4; o.push(C(x + Math.cos(ab) * r * 0.22, y + Math.sin(ab) * r * 0.22, Math.max(0.35, r * 0.03), '#d4d4d8')); }
    } else if (rem === 'drum' || rem === 'hub') {
      o.push(C(x, y, r * (rem === 'hub' ? 0.5 : 0.34), lg(x - r * 0.3, y - r * 0.3, x + r * 0.3, y + r * 0.3, [[0, '#9ca3af'], [1, '#374151']]), '#27272a', 0.5));
      if (rem === 'hub') o.push(C(x, y, r * 0.38, 'none', '#22c55e', 0.6));
    }
    if (wire) {
      for (var s = 0; s < 18; s++) {
        var a = rot + s * Math.PI * 2 / 18, a2 = a + (s % 2 ? 0.55 : -0.55);
        o.push(L(x + Math.cos(a) * r * 0.14, y + Math.sin(a) * r * 0.14, x + Math.cos(a2) * r * 0.68, y + Math.sin(a2) * r * 0.68, '#d4d4d8', 0.45));
      }
    } else {
      var spk = lg(x - r * 0.5, y - r * 0.6, x + r * 0.4, y + r * 0.6, [[0, geserHex(col, 45)], [1, geserHex(col, -35)]]);
      for (var j = 0; j < 5; j++) {
        var b = rot + j * Math.PI * 0.4 - Math.PI / 2;
        [-0.2, 0.2].forEach(function (sp) {
          var ao = b + sp, ri = r * 0.17, ro = r * 0.67;
          o.push(P(D(['M', x + Math.cos(b - 0.16) * ri, y + Math.sin(b - 0.16) * ri, 'L', x + Math.cos(ao - 0.07) * ro, y + Math.sin(ao - 0.07) * ro, 'L', x + Math.cos(ao + 0.07) * ro, y + Math.sin(ao + 0.07) * ro, 'L', x + Math.cos(b + 0.16) * ri, y + Math.sin(b + 0.16) * ri, 'Z']), spk, 'rgba(15,23,42,0.5)', 0.35));
        });
      }
    }
    o.push(C(x, y, r * 0.15, lg(x - 2, y - 2, x + 2, y + 2, [[0, KROM[0]], [1, KROM[2]]]), '#1f2937', 0.4));
    o.push(C(x + Math.cos(rot + 2.4) * r * 0.64, y + Math.sin(rot + 2.4) * r * 0.64, Math.max(0.42, r * 0.036), '#cbd5e1'));
    if (rem === 'disc') {
      o.push(P(D(['M', x + r * 0.2, y - r * 0.58, 'C', x + r * 0.44, y - r * 0.6, x + r * 0.58, y - r * 0.44, x + r * 0.6, y - r * 0.2, 'L', x + r * 0.42, y - r * 0.18, 'C', x + r * 0.4, y - r * 0.32, x + r * 0.32, y - r * 0.4, x + r * 0.18, y - r * 0.42, 'Z']), jenisRem || '#b91c1c', '#3f0d0d', 0.4));
      o.push(C(x + r * 0.42, y - r * 0.46, Math.max(0.55, r * 0.048), '#e5e7eb', '#27272a', 0.25));
      o.push(C(x + r * 0.50, y - r * 0.30, Math.max(0.55, r * 0.048), '#e5e7eb', '#27272a', 0.25));
    }
    return o;
  }

  function mesinOps(E, sirip) {
    var x = E[0], y = E[1], w = E[2], h = E[3], o = [];
    var abu = lg(x, y, x + w * 0.4, y + h, [[0, '#d1d5db'], [0.45, '#9ca3af'], [1, '#4b5563']]);
    o.push(P(D(['M', x, y + h * 0.35, 'C', x, y + h * 0.1, x + w * 0.15, y, x + w * 0.35, y, 'L', x + w * 0.72, y, 'C', x + w * 0.9, y, x + w, y + h * 0.25, x + w, y + h * 0.5, 'C', x + w, y + h * 0.85, x + w * 0.85, y + h, x + w * 0.6, y + h, 'L', x + w * 0.25, y + h, 'C', x + w * 0.08, y + h, x, y + h * 0.8, x, y + h * 0.35, 'Z']), abu, '#27272a', 0.7));
    o.push(C(x + w * 0.3, y + h * 0.58, h * 0.27, lg(x, y, x + w * 0.5, y + h, [[0, '#e5e7eb'], [1, '#6b7280']]), '#3f3f46', 0.5));
    o.push(C(x + w * 0.3, y + h * 0.58, h * 0.1, '#52525b'));
    if (sirip) {
      var cx0 = x + w * 0.62, cy0 = y - h * 0.05;
      o.push(P(D(['M', cx0, cy0 + h * 0.15, 'L', cx0 + w * 0.32, cy0 - h * 0.45, 'L', cx0 + w * 0.48, cy0 - h * 0.3, 'L', cx0 + w * 0.26, cy0 + h * 0.4, 'Z']), lg(cx0, cy0 - h * 0.5, cx0 + w * 0.5, cy0 + h * 0.4, [[0, '#a1a1aa'], [1, '#3f3f46']]), '#27272a', 0.6));
      for (var f = 0; f < 5; f++) { var t = 0.18 + f * 0.16; o.push(L(cx0 + w * 0.32 * t + w * 0.04, cy0 + h * 0.15 - h * 0.6 * t, cx0 + w * 0.32 * t + w * 0.2, cy0 + h * 0.15 - h * 0.6 * t + h * 0.18, '#e4e4e7', 0.55)); }
      /* P502: tutup kepala silinder + cop busi */
      var kx = cx0 + w * 0.36, ky = cy0 - h * 0.42;
      o.push(P(D(['M', kx - 2, ky + 1, 'L', kx + 5, ky - 1.5, 'L', kx + 6.5, ky + 1.5, 'L', kx - 0.5, ky + 4, 'Z']), lg(0, ky - 2, 0, ky + 4, [[0, '#f4f4f5'], [1, '#71717a']]), '#3f3f46', 0.4));
      o.push(L(kx + 4, ky + 2.5, kx + 8, ky + 5.5, '#111317', 1.4));
      o.push(C(kx + 8.4, ky + 5.8, 0.9, '#b91c1c'));
    }
    /* P502: baut tutup magnet & kopling, tutup oli, tutup gir depan, tuas persneling */
    var ccx = x + w * 0.3, ccy = y + h * 0.58, rr = h * 0.27;
    for (var bt = 0; bt < 6; bt++) { var ab = bt * Math.PI / 3; o.push(C(ccx + Math.cos(ab) * rr * 0.78, ccy + Math.sin(ab) * rr * 0.78, 0.45, '#3f3f46')); }
    o.push(C(x + w * 0.66, y + h * 0.62, h * 0.2, lg(0, y + h * 0.4, 0, y + h * 0.85, [[0, '#e5e7eb'], [1, '#71717a']]), '#52525b', 0.4));
    o.push(C(x + w * 0.66, y + h * 0.62, h * 0.07, '#a1a1aa'));
    o.push(C(x + w * 0.5, y + h * 0.2, 0.9, '#facc15', '#713f12', 0.3));
    o.push(P(D(['M', x - 1, y + h * 0.45, 'L', x + w * 0.12, y + h * 0.42, 'L', x + w * 0.14, y + h * 0.72, 'L', x - 1, y + h * 0.75, 'Z']), '#27272a', '#0b0c0e', 0.3));
    o.push(L(x + w * 0.2, y + h * 0.95, x + w * 0.42, y + h * 1.08, '#3f3f46', 0.9));
    o.push(L(x + w * 0.38, y + h * 1.06, x + w * 0.46, y + h * 1.06, '#18181b', 1.6));
    return o;
  }

  function knalpotOps(sp, header) {
    var e = sp.exhaust, o = [];
    if (!e) return o;
    var x1 = e[0], y1 = e[1], x2 = e[2], y2 = e[3];
    if (header) o.push(P(D(['M', header[0], header[1], 'C', header[0] - 2, y2 + 2, x2 + 6, y2 + 1, x2, y2]), 'none', '#52525b', 2.4));
    o.push(L(x2, y2, x1 + 4, y1, '#1f2937', 6));
    o.push(L(x2 - 3, y2 - 0.6, x1 + 10, y1 - 0.4, lg(x1, y1 - 3, x1, y1 + 3, KROM.map(function (c, i) { return [i / 2, c]; })), 3.4));
    o.push(C(x1 + 2, y1, 2.6, '#0b0b0b', '#a1a1aa', 0.8));
    /* P502: pelindung panas berlubang, cincin las, ujung krom berlapis */
    var hx1 = x2 + (x1 - x2) * 0.25, hy1 = y2 + (y1 - y2) * 0.25, hx2 = x2 + (x1 - x2) * 0.72, hy2 = y2 + (y1 - y2) * 0.72;
    o.push(P(D(['M', hx1, hy1 - 2.6, 'L', hx2, hy2 - 2.8, 'L', hx2 + 0.6, hy2 - 0.6, 'L', hx1 + 0.6, hy1 - 0.4, 'Z']), lg(0, Math.min(hy1, hy2) - 3, 0, Math.max(hy1, hy2), [[0, '#3f434a'], [1, '#111317']]), '#0b0c0e', 0.4));
    for (var lb = 0; lb < 5; lb++) { var u = 0.15 + lb * 0.17; o.push(C(hx1 + (hx2 - hx1) * u, hy1 + (hy2 - hy1) * u - 1.5, 0.45, '#6b7280')); }
    o.push(C(x2 - 1, y2 - 0.3, 1.6, 'none', '#a1a1aa', 0.6));
    o.push(C(x1 + 2, y1, 1.6, '#1f2937', '#e5e7eb', 0.6));
    o.push(C(x1 + 1.6, y1 - 0.4, 0.6, 'rgba(255,255,255,0.7)'));
    return o;
  }

  var _panelCat = [];
  function tutupOps(sp, d, w, o) {
    _panelCat.push(d);
    /* bodi cat metalik studio + kilap cakrawala kontras + tepi halus (tanpa garis kartun cokelat) */
    o.push(P(d, cat(w), '#0f172a', 0.78));
    o.push({ k: 'g', clip: d, ops: [
      { k: 'r', x: 0, y: 0, w: 150, h: 86, f: lg(0, 14, 0, 70, [[0, 'rgba(255,255,255,0.42)'], [0.24, 'rgba(255,255,255,0.06)'], [0.48, 'rgba(255,255,255,0.18)'], [0.56, 'rgba(2,6,23,0.14)'], [0.76, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.36)']]) },
      P(D(['M', 42, 0, 'L', 56, 0, 'L', 34, 86, 'L', 20, 86, 'Z']), 'rgba(255,255,255,0.11)')
    ] });
  }

  /* ---------- P498: PERAKIT MATIK PREMIUM (skutik, maxi, adventure, listrik) ----------
     Bentuk orisinal (bukan tiruan model pabrikan): bodi berlapis dua warna, garis karakter tajam, jok bertingkat berjahit,
     lampu LED di sayap depan, dasbor digital, spion bersudut, hugger + plat nomor, shock berpegas, CVT berusuk, dek berkaret. */
  function angkaPath(d) { return (String(d || '').match(/-?\d+\.?\d*/g) || []).map(parseFloat); }
  function rakitMatik(sp, w, rot) {
    var B = sp.wb, F = sp.wf, Y = sp.wy, R = sp.wr, o = [], clips = [];
    var fam = KELUARGA[sp.a] || 'step', mx = fam === 'maxi', adv = sp.a === 'adv', ev = !!sp.ev;
    var rimCol = sp.rimCol || '#a1a1aa', INK = '#1c1512', HITAM = '#1b1e24';
    var hs = sp.headStyle || (mx ? 'tajam' : 'sipit');
    var nS = angkaPath(sp.seat), xs = [], ys = [];
    for (var i = 0; i + 1 < nS.length; i += 2) { xs.push(nS[i]); ys.push(nS[i + 1]); }
    if (!xs.length) { xs = [25, 66]; ys = [36, 47]; }
    var sx0 = Math.min.apply(null, xs), sx1 = Math.max.apply(null, xs), syT = Math.min.apply(null, ys), syB = Math.max.apply(null, ys), sL = sx1 - sx0;
    var fk = sp.fork || [F, Y, F - 11, Y - 34], fx = fk[2], fy = fk[3];
    var tx = sp.tail ? sp.tail[0] - 2 : sx0 - 8, tY = sp.tail ? sp.tail[1] : syT + 5;
    var xd = sp.deck ? sp.deck[0] : sx1, yd = sp.deck ? sp.deck[1] : Y - 7;
    var bawah = mx ? '#23262d' : geserHex(w, -78);
    var bawahG = lg(0, Y - 20, 0, Y - 4, [[0, geserHex(bawah, 25)], [1, geserHex(bawah, -25)]]);
    var krom = lg(0, -4, 0, 4, KROM.map(function (c, k) { return [k / 2, c]; }));

    /* --- lapis belakang: shock berpegas, spakbor dalam --- */
    var sh = sp.shock || [B - 1, Y - 2, B + 6, Y - 19];
    var s0x = B + 3, s0y = Y - 4, s1x = B + (mx ? 10 : 12), s1y = Math.min(Y - 19, sh[3] + 2);
    o.push(L(s0x, s0y, s1x, s1y, '#2a2d33', 3.4));
    var nCoil = 7, warnaPer = sp.tabungShock ? '#eab308' : '#dc2626';
    for (var c = 0; c < nCoil; c++) {
      var u0 = 0.18 + c * 0.1, u1 = u0 + 0.05, px0 = s0x + (s1x - s0x) * u0, py0 = s0y + (s1y - s0y) * u0, px1 = s0x + (s1x - s0x) * u1, py1 = s0y + (s1y - s0y) * u1;
      o.push(L(px0 - 2, py0 + 0.6, px1 + 2, py1 - 0.6, warnaPer, 1.1));
    }
    if (sp.tabungShock) o.push(P(D(['M', s1x - 1, s1y + 2, 'L', s1x + 4, s1y + 1, 'L', s1x + 5, s1y + 5, 'L', s1x, s1y + 6, 'Z']), lg(0, s1y, 0, s1y + 6, [[0, '#fde68a'], [1, '#a16207']]), '#3f3f46', 0.4));
    var spakB = D(['M', B - R * 0.9, Y - R * 0.5, 'C', B - R * 0.65, Y - R * 1.15, B + R * 0.35, Y - R * 1.22, B + R * 0.8, Y - R * 0.92, 'L', B + R * 0.62, Y - R * 0.74, 'C', B + R * 0.2, Y - R * 1.02, B - R * 0.5, Y - R * 0.98, B - R * 0.72, Y - R * 0.42, 'Z']);
    o.push(P(spakB, '#14161a')); clips.push(spakB);

    /* --- roda --- */
    o = o.concat(rodaOps(B, Y, R, rot, rimCol, false, ev ? 'hub' : (mx ? 'disc' : 'drum'), null, adv));
    o = o.concat(rodaOps(F, Y, R, rot, rimCol, false, 'disc', sp.caliper, adv));

    /* --- penggerak: CVT berusuk + boks filter udara, atau motor listrik di tromol --- */
    if (!ev) {
      var cE = B + (mx ? 38 : 33);
      var fil = D(['M', B + 6, Y - 12, 'L', B + 8, Y - 18, 'L', cE - 8, Y - 18, 'L', cE - 5, Y - 12, 'Z']);
      o.push(P(fil, lg(0, Y - 18, 0, Y - 12, [[0, '#3a3e46'], [1, '#15171b']]), '#0b0c0e', 0.5));
      var cvP = D(['M', B - 6, Y - 1, 'C', B - 6, Y - 8, B - 1, Y - 12, B + 8, Y - 12, 'L', cE - 4, Y - 11.5, 'C', cE + 2, Y - 11, cE + 3, Y - 4, cE - 1, Y - 1.5, 'L', B + 10, Y + 4.5, 'C', B + 1, Y + 5, B - 6, Y + 3, B - 6, Y - 1, 'Z']);
      o.push(P(cvP, lg(0, Y - 12, 0, Y + 5, [[0, '#e4e4e7'], [0.42, '#a1a1aa'], [0.5, '#3f3f46'], [1, '#18181b']]), '#27272a', 0.6)); clips.push(cvP);
      o.push({ k: 'g', clip: cvP, ops: [P(D(['M', B - 6, Y - 4.2, 'L', cE + 4, Y - 6.5, 'L', cE + 4, Y + 6, 'L', B - 6, Y + 6, 'Z']), 'rgba(15,17,21,0.55)')] });
      for (var rb = 0; rb < 5; rb++) o.push(L(B + 11 + rb * 4.2, Y - 10.5, B + 8.5 + rb * 4.2, Y - 3.5, 'rgba(39,39,42,0.6)', 0.8));
      o.push(P(D(['M', B + 6, Y - 5.5, 'L', B + 15, Y - 6.2, 'L', B + 15, Y - 3.6, 'L', B + 6, Y - 2.9, 'Z']), '#3f3f46', '#a1a1aa', 0.4));
      o.push(C(B, Y - 0.5, 3.8, lg(B - 3, Y - 4, B + 3, Y + 3, [[0, '#fafafa'], [1, '#52525b']]), '#3f3f46', 0.5));
      o.push(C(B, Y - 0.5, 1.4, '#27272a'));
      o.push(L(cE - 4, Y - 4, cE + 1, Y + 1, '#18181b', 1.6));
    } else {
      o.push(P(D(['M', B, Y - 3, 'L', B + 26, Y - 8, 'L', B + 27, Y - 3, 'L', B + 1, Y + 2.5, 'Z']), lg(0, Y - 8, 0, Y + 3, [[0, '#4b5563'], [1, '#111827']]), '#0b0c0e', 0.5));
      o.push(C(B, Y, R * 0.42, 'none', '#38bdf8', 0.9));
    }

    /* --- garpu depan: tabung hitam bawah, pipa krom atas, kaliper --- */
    o.push(L(F, Y, fx, fy, '#1d2026', 4.4));
    var ku = 0.42, kx = F + (fx - F) * ku, ky = Y + (fy - Y) * ku;
    o.push(L(kx, ky, fx + 0.4, fy + 1, lg(fx - 3, 0, fx + 3, 0, [[0, KROM[2]], [0.45, KROM[0]], [1, KROM[2]]]), 2.3));
    o.push(L(F + (fx - F) * 0.1, Y + (fy - Y) * 0.1, kx, ky, '#2c3038', 3.6));
    o.push(L(F + (fx - F) * 0.12 - 1, Y + (fy - Y) * 0.12, kx - 1, ky, 'rgba(255,255,255,0.18)', 0.7));

    /* --- bodi belakang dua warna dengan garis karakter --- */
    var rear = mx
      ? D(['M', tx, tY, 'C', tx + 12, tY - 1, sx0 + sL * 0.4, syB - 4, sx1, syB - 2, 'L', sx1 + 3, syB + 2, 'C', sx1 + 2, Y - 11, B + 28, Y - 9, B + 8, Y - 10, 'C', B - 8, Y - 11, tx + 6, tY + 10, tx - 1, tY + 4, 'Z'])
      : D(['M', tx, tY, 'C', tx + 10, tY + 0.5, sx0 + sL * 0.4, syB - 4, sx1, syB - 2.5, 'L', sx1 + 4, yd - 5, 'C', sx1 + 5, yd - 2, sx1 + 3, yd, xd, yd + 0.5, 'C', B + 24, Y - 7.5, B + 8, Y - 9.5, B - 6, Y - 11, 'C', tx + 6, Y - 12, tx + 2, tY + 8, tx - 1, tY + 3.5, 'Z']);
    tutupOps(sp, rear, w, o); clips.push(rear);
    var crease = D(['M', tx + 1, tY + 4, 'C', B - 6, Y - 17.5, B + 12, Y - 15, sx1 + 4, Y - 11, 'L', sx1 + 8, Y + 6, 'L', tx - 6, Y + 6, 'Z']);
    o.push({ k: 'g', clip: rear, ops: [P(crease, bawahG), P(D(['M', tx + 1, tY + 4, 'C', B - 6, Y - 17.5, B + 12, Y - 15, sx1 + 4, Y - 11]), 'none', 'rgba(255,255,255,0.55)', 0.7)] });
    o.push(P(D(['M', tx + 4, tY + 1.2, 'C', B - 4, syB - 2, B + 16, syB - 1, sx1 - 2, syB + 1]), 'none', 'rgba(255,255,255,0.45)', 0.7));
    if (sp.livery) o.push(P(D(['M', tx + 5, tY + 2.4, 'C', B - 4, Y - 21, B + 14, Y - 18.5, sx1 + 2, Y - 13.5, 'L', sx1 + 1, Y - 12, 'C', B + 12, Y - 16, B - 5, Y - 18.6, tx + 5, tY + 3.8, 'Z']), sp.livery, 'none', 0, 0.95));
    if (sp.livery2) o.push(P(D(['M', B + 4, Y - 19.2, 'C', B + 14, Y - 18.6, B + 22, Y - 17, sx1 - 2, Y - 14.5]), 'none', sp.livery2, 1.1, 0.95));
    /* kisi ventilasi bersudut di depan bodi */
    var vx = mx ? sx1 - 6 : sx1 - 4, vy = mx ? Y - 17 : Y - 15;
    o.push(P(D(['M', vx, vy, 'L', vx + 7, vy - 1.5, 'L', vx + 6, vy + 2.5, 'L', vx - 1, vy + 3.2, 'Z']), '#0f1115', '#3a3d44', 0.4));
    for (var vk = 0; vk < 3; vk++) o.push(L(vx + 1 + vk * 2, vy + 2.6, vx + 2 + vk * 2, vy - 0.6, '#4b5058', 0.5));
    /* pijakan boncenger lipat */
    o.push(P(D(['M', B + 17, Y - 12.5, 'L', B + 23, Y - 13.2, 'L', B + 23, Y - 11.6, 'L', B + 17, Y - 11, 'Z']), '#1f2227', '#0b0c0e', 0.3));

    /* --- hugger + plat nomor + sein belakang --- */
    var hug = D(['M', tx + 6, tY + 6, 'L', tx - 1, tY + 7.5, 'L', tx - 6, tY + 16, 'L', tx - 3.5, tY + 17, 'L', tx + 1.5, tY + 10, 'L', tx + 8, tY + 9, 'Z']);
    o.push(P(hug, '#15171b', '#0b0c0e', 0.4));
    o.push(P(D(['M', tx - 10, tY + 11.5, 'L', tx - 3, tY + 12.6, 'L', tx - 4, tY + 18.6, 'L', tx - 11, tY + 17.4, 'Z']), '#0b0c0e', '#e5e7eb', 0.6));
    o.push(L(tx - 9, tY + 14.6, tx - 4.5, tY + 15.3, 'rgba(229,231,235,0.7)', 0.6));
    o.push(P(D(['M', tx + 1, tY + 6.6, 'L', tx - 2.5, tY + 6.4, 'L', tx - 2.8, tY + 8, 'L', tx + 0.6, tY + 8.2, 'Z']), '#f59e0b', '#7c2d12', 0.3));

    /* --- pegangan belakang (grab rail) --- */
    o.push(P(D(['M', sx0 + sL * 0.22, syB - 2.2, 'C', sx0 + 2, syB - 3.4, tx + 4, tY - 1.6, tx + 0.5, tY + 0.4]), 'none', '#1f2227', 2));
    o.push(P(D(['M', sx0 + sL * 0.22, syB - 2.8, 'C', sx0 + 2, syB - 4, tx + 4, tY - 2.2, tx + 0.5, tY - 0.2]), 'none', 'rgba(255,255,255,0.22)', 0.5));

    /* --- lampu belakang LED --- */
    o.push(P(D(['M', tx - 2, tY + 0.4, 'L', tx + 6, tY - 0.8, 'L', tx + 6.4, tY + 1.8, 'L', tx - 1.4, tY + 3.4, 'Z']), lg(0, tY - 1, 0, tY + 3.4, [[0, '#fca5a5'], [0.45, '#ef4444'], [1, '#7f1d1d']]), '#450a0a', 0.4));
    o.push(L(tx - 0.6, tY + 1.6, tx + 5.6, tY + 0.5, '#fee2e2', 0.6));
    if (sp.tailStyle === 'T') o.push(P(D(['M', tx - 1.6, tY + 2.4, 'L', tx + 0.6, tY + 2.1, 'L', tx + 0.2, tY + 6.5, 'L', tx - 1.8, tY + 6.4, 'Z']), '#dc2626', '#450a0a', 0.3));

    /* --- terowongan (maxi) / dek kaki berkaret (skutik) --- */
    if (mx) {
      var tun = D(['M', sx1 + 1, syB - 2.5, 'C', sx1 + 6, Y - 19, sx1 + 10, Y - 21, sx1 + 18, Y - 21, 'C', F - 30, Y - 21.5, F - 23, Y - 26, F - 18, Y - 31, 'L', F - 16, Y - 9, 'L', sx1 + 3, Y - 9, 'Z']);
      tutupOps(sp, tun, w, o); clips.push(tun);
      o.push({ k: 'g', clip: tun, ops: [P(D(['M', sx1, Y - 15, 'C', sx1 + 14, Y - 17.5, F - 28, Y - 18, F - 14, Y - 21, 'L', F - 10, Y, 'L', sx1, Y, 'Z']), bawahG)] });
      o.push(P(D(['M', sx1 + 4, Y - 19.5, 'C', sx1 + 14, Y - 21.6, F - 30, Y - 22, F - 20, Y - 29]), 'none', 'rgba(255,255,255,0.45)', 0.7));
      var lantai = D(['M', sx1 + 2, Y - 9.5, 'L', F - 16, Y - 9.5, 'L', F - 13.5, Y - 3, 'L', sx1 + 4, Y - 2.5, 'Z']);
      o.push(P(lantai, lg(0, Y - 10, 0, Y - 2, [[0, '#2f333a'], [1, '#101215']]), '#0b0c0e', 0.6)); clips.push(lantai);
      o.push(L(sx1 + 3, Y - 9.6, F - 16, Y - 9.6, 'rgba(255,255,255,0.25)', 0.6));
    } else {
      var dek = D(['M', xd, yd - 1, 'L', F - 16, Y - 9, 'L', F - 14, Y - 3, 'L', xd + 2, Y - 2, 'Z']);
      o.push(P(dek, lg(0, Y - 9, 0, Y - 2, [[0, geserHex(bawah, 15)], [1, geserHex(bawah, -40)]]), '#0b0c0e', 0.7)); clips.push(dek);
      o.push(P(D(['M', xd + 1, yd - 1.2, 'L', F - 16.5, Y - 9.2, 'L', F - 16.2, Y - 8, 'L', xd + 1.2, yd + 0.2, 'Z']), '#2a2d33'));
      for (var mt = 0; mt < 6; mt++) { var mxx = xd + 4 + mt * ((F - 20 - xd) / 6); o.push(L(mxx, yd - 0.9, mxx + 2.5, yd - 0.9, '#55595f', 0.5)); }
    }

    /* --- sayap dalam (leg shield) bertekstur --- */
    var inn = D(['M', F - 23, Y - 8, 'C', F - 24, Y - 20, F - 22, Y - 29, F - 16, Y - 34, 'L', F - 13.5, Y - 30, 'L', F - 16.5, Y - 7, 'Z']);
    o.push(P(inn, lg(F - 24, 0, F - 14, 0, [[0, '#1a1d22'], [1, '#30343b']]), '#0b0c0e', 0.5));
    o.push(C(F - 19.5, Y - 23, 1.3, '#0b0c0e', '#6b7280', 0.4));
    o.push(L(F - 21.5, Y - 15, F - 17.5, Y - 15.6, 'rgba(255,255,255,0.12)', 0.6));

    /* --- sayap depan (apron) berhidung tajam --- */
    var nz = mx ? 8 : 5;
    var apr = D(['M', F - 17, Y - 7, 'L', F - 14, Y - 30, 'C', F - 13, Y - 35, fx - 4, fy + 1, fx, fy - 1, 'C', fx + 5, fy - 1.5, F + nz - 2, Y - 32, F + nz, Y - 26, 'C', F + nz + 1, Y - 22, F + nz - 2, Y - 19, F + 1, Y - 18, 'C', F - 4, Y - 17, F - 9, Y - 13, F - 11, Y - 7, 'Z']);
    tutupOps(sp, apr, w, o); clips.push(apr);
    o.push({ k: 'g', clip: apr, ops: [P(D(['M', F - 20, Y - 15, 'C', F - 8, Y - 17, F + 2, Y - 20, F + nz + 4, Y - 21, 'L', F + nz + 4, Y, 'L', F - 20, Y, 'Z']), bawahG)] });
    o.push(P(D(['M', F - 12.5, Y - 31, 'C', F - 11, Y - 35, fx - 2, fy, fx + 1, fy - 0.5]), 'none', 'rgba(255,255,255,0.5)', 0.8));
    if (sp.aksen || sp.livery) o.push(P(D(['M', F - 12, Y - 28, 'L', F - 9.5, Y - 29.5, 'L', F - 2, Y - 18.5, 'L', F - 4.8, Y - 17.8, 'Z']), sp.aksen || sp.livery, 'none', 0, 0.95));
    /* garnis tengah gelap + lampu LED di hidung */
    o.push(P(D(['M', F - 3, Y - 25.5, 'L', F + nz - 1, Y - 24, 'L', F + nz - 2.5, Y - 19.4, 'L', F - 4, Y - 19.6, 'Z']), '#121419', '#30343b', 0.4));
    if (hs === 'bulat') {
      o.push(C(F + nz - 3.2, Y - 27.4, 3.4, KROM[1], '#475569', 0.5));
      o.push(C(F + nz - 3.2, Y - 27.4, 2.6, rg(F + nz - 2.5, Y - 28.2, 3, [[0, '#ffffff'], [0.55, '#fef9c3'], [1, '#eab308']])));
    } else if (hs === 'tajam') {
      o.push(P(D(['M', F - 4, Y - 29.2, 'L', F + nz - 0.5, Y - 27.4, 'L', F + nz, Y - 25.6, 'L', F - 3, Y - 26.6, 'Z']), lg(0, Y - 29, 0, Y - 25.6, [[0, '#ffffff'], [1, '#bae6fd']]), '#0f172a', 0.5));
      o.push(P(D(['M', F - 1, Y - 24.8, 'L', F + nz - 1.5, Y - 23.6, 'L', F + nz - 2, Y - 22.4, 'L', F - 0.6, Y - 23.2, 'Z']), '#e0f2fe', '#0f172a', 0.4));
    } else {
      o.push(P(D(['M', F - 3, Y - 28.6, 'L', F + nz - 0.5, Y - 27.2, 'L', F + nz - 0.2, Y - 25.8, 'L', F - 2.4, Y - 26.6, 'Z']), lg(0, Y - 28.6, 0, Y - 25.8, [[0, '#ffffff'], [1, '#bae6fd']]), '#0f172a', 0.5));
    }
    o.push(L(F - 7, Y - 23, F + nz - 3, Y - 21.2, ev ? '#7dd3fc' : '#f0f9ff', 0.9));
    o.push(P(D(['M', F - 9.5, Y - 21.6, 'L', F - 6.5, Y - 21.2, 'L', F - 7, Y - 19.6, 'L', F - 10, Y - 20, 'Z']), '#f59e0b', '#7c2d12', 0.3));

    /* --- spakbor depan ramping --- */
    var spakD = D(['M', F - R * 0.85, Y - R * 0.62, 'C', F - R * 0.5, Y - R * 1.18, F + R * 0.6, Y - R * 1.2, F + R * 1.02, Y - R * 0.7, 'L', F + R * 0.84, Y - R * 0.6, 'C', F + R * 0.42, Y - R * 1.0, F - R * 0.4, Y - R * 1.0, F - R * 0.66, Y - R * 0.52, 'Z']);
    tutupOps(sp, spakD, w, o); clips.push(spakD);
    o.push({ k: 'g', clip: spakD, ops: [P(D(['M', F + R * 0.25, Y - R * 1.3, 'L', F + R * 1.2, Y - R * 1.3, 'L', F + R * 1.2, Y, 'L', F + R * 0.45, Y, 'Z']), bawah)] });

    /* --- batok setang: dasbor digital, setang, tuas rem, spion bersudut --- */
    var hc = D(['M', fx - 12, fy - 1, 'C', fx - 10, fy - 7, fx - 2, fy - 9.5, fx + 5, fy - 7.5, 'L', fx + 7.5, fy - 3, 'C', fx + 6, fy + 1, fx - 5, fy + 2.5, fx - 12, fy + 1.5, 'Z']);
    o.push(L(fx - 9, fy - 4, fx - 17, fy - 6.2, '#111317', 2.6));
    o.push(L(fx - 15, fy - 5.6, fx - 18, fy - 6.4, '#3a3d44', 2.8));
    o.push(L(fx - 10, fy - 6.4, fx - 17, fy - 8.6, '#6b7280', 0.6));
    tutupOps(sp, hc, w, o); clips.push(hc);
    o.push({ k: 'g', clip: hc, ops: [P(D(['M', fx - 14, fy - 0.5, 'L', fx + 9, fy - 2.5, 'L', fx + 9, fy + 4, 'L', fx - 14, fy + 4, 'Z']), HITAM)] });
    o.push(P(D(['M', fx - 9, fy - 5, 'L', fx - 2.5, fy - 7.6, 'L', fx - 1.4, fy - 5.2, 'L', fx - 7.8, fy - 2.8, 'Z']), lg(0, fy - 8, 0, fy - 3, [[0, '#1e293b'], [1, '#020617']]), '#475569', 0.4));
    o.push(L(fx - 7.6, fy - 4.4, fx - 3, fy - 6.2, ev ? '#38bdf8' : '#22d3ee', 0.6));
    if (mx || adv) {
      var tinggi = adv ? 26 : 19;
      o.push(P(D(['M', fx + 6, fy - 5, 'C', fx + 5, fy - 12, fx + 1, fy - tinggi + 3, fx - 3, fy - tinggi, 'L', fx - 6, fy - tinggi + 1, 'C', fx - 4, fy - 14, fx - 1, fy - 9, fx - 1, fy - 6, 'Z']), lg(0, fy - tinggi, 0, fy - 4, [[0, 'rgba(203,213,225,0.55)'], [1, 'rgba(15,23,42,0.85)']]), '#475569', 0.6));
      o.push(L(fx - 4.4, fy - tinggi + 2, fx + 2, fy - 8, 'rgba(255,255,255,0.35)', 0.6));
    }
    if (adv) o.push(P(D(['M', fx - 18, fy - 5, 'C', fx - 21, fy - 8, fx - 21, fy - 11, fx - 18, fy - 11.5, 'L', fx - 16, fy - 9, 'L', fx - 15.5, fy - 6.5, 'Z']), '#1f2227', '#0b0c0e', 0.4));
    var mxr = fx - (mx ? 8 : 6), myr = fy - (mx ? 16 : 15);
    o.push(L(fx - 6, fy - 7.5, mxr, myr + 1.5, '#16181c', 0.9));
    o.push(P(D(['M', mxr - 4.5, myr - 1, 'C', mxr - 4, myr - 4, mxr + 2.5, myr - 4.5, mxr + 3, myr - 1.6, 'C', mxr + 3.2, myr + 0.8, mxr - 1, myr + 2.4, mxr - 3.6, myr + 1.6, 'Z']), '#15171b', '#3f434a', 0.4));
    o.push(P(D(['M', mxr - 3.4, myr - 0.6, 'C', mxr - 3, myr - 2.8, mxr + 1.6, myr - 3.2, mxr + 2, myr - 1.6]), 'none', 'rgba(148,163,184,0.8)', 0.6));
    if (!(mx || adv)) o.push(P(D(['M', fx + 5.2, fy - 6.8, 'L', fx + 8, fy - 5.4, 'L', fx + 7.6, fy - 3.8, 'L', fx + 5, fy - 4.6, 'Z']), '#f59e0b', '#7c2d12', 0.3));

    /* --- jok bertingkat berjahit (posisi tetap sama dengan rangka pose pengendara) --- */
    var sCol = sp.seatCol || '#1c1c1e';
    var seat = mx
      ? D(['M', sx0 - 2, syT + 4.5, 'C', sx0, syT, sx0 + sL * 0.3, syT - 1, sx0 + sL * 0.4, syT + 1, 'L', sx0 + sL * 0.46, syT + 4.2, 'C', sx0 + sL * 0.6, syT + 4.4, sx1 - 8, syT + 4, sx1 - 4, syT + 2, 'C', sx1 - 1, syT + 1.5, sx1 + 2, syT + 5, sx1 + 2, syT + 9, 'L', sx1, syB - 1.5, 'C', sx0 + sL * 0.5, syB - 2.5, sx0 + 4, syB - 3.5, sx0 - 2, syB - 4.5, 'Z'])
      : D(['M', sx0 - 3, syT + 4.5, 'C', sx0 - 1, syT + 0.5, sx0 + sL * 0.3, syT - 0.5, sx0 + sL * 0.42, syT + 1.5, 'C', sx0 + sL * 0.55, syT + 3.2, sx1 - 9, syT + 3.4, sx1 - 4, syT + 3.6, 'C', sx1, syT + 4, sx1 + 2.5, syT + 6.5, sx1 + 2, syT + 9.5, 'L', sx1, syB - 2, 'C', sx0 + sL * 0.5, syB - 3, sx0 + 4, syB - 4, sx0 - 3, syB - 4.6, 'Z']);
    o.push(P(seat, lg(0, syT - 1, 0, syB, [[0, geserHex(sCol, 55)], [0.35, geserHex(sCol, 18)], [0.7, sCol], [1, geserHex(sCol, -30)]]), '#070708', 0.7));
    o.push({ k: 'g', clip: seat, ops: [
      P(D(['M', sx0 - 2, syT + 3.4, 'C', sx0, syT + 0.4, sx0 + sL * 0.3, syT, sx0 + sL * 0.42, syT + 2.4, 'C', sx0 + sL * 0.55, syT + 4.2, sx1 - 9, syT + 4.4, sx1 - 2, syT + 4.8]), 'none', 'rgba(255,255,255,0.28)', 0.6),
      P(D(['M', sx0 + sL * 0.43, syT + 1.6, 'L', sx0 + sL * 0.47, syB - 2.6]), 'none', 'rgba(0,0,0,0.55)', 0.7),
      P(D(['M', sx0, syB - 5.4, 'C', sx0 + sL * 0.4, syB - 4.6, sx1 - 6, syB - 3.6, sx1 + 1, syB - 2.8]), 'none', sp.jahit || 'rgba(239,68,68,0.55)', 0.4)
    ] });

    o._mudClips = clips;
    return o;
  }

  /* ---------- P499: PERAKIT MOTOR BEBEK / SPORT / NAKED / TRAIL / KLASIK / CRUISER / PETUALANG ----------
     Bentuk orisinal berbasis kelas: rangka, blok mesin bersirip atau radiator, tangki berlekuk, fairing, buritan lancip,
     knalpot sesuai gaya, rantai & gir, lengan ayun, LED, spion, sein, plat nomor. Jangkar jok & setang tetap (pose pengendara). */
  function rakitLaki(sp, w, rot) {
    var B = sp.wb, F = sp.wf, Y = sp.wy, R = sp.wr, o = [], clips = [], a = sp.a;
    var faired = a === 'sport' || a === 'superbike', bebek = a === 'bebek', ayago = a === 'ayago', trail = a === 'trail', klasik = a === 'klasik', cruiser = a === 'cruiser', naked = a === 'naked', pet = a === 'petualang';
    var cair = faired || naked || pet || (trail && sp.bid !== 'dtracker');
    var nS = angkaPath(sp.seat), xs = [], ys = [];
    for (var i = 0; i + 1 < nS.length; i += 2) { xs.push(nS[i]); ys.push(nS[i + 1]); }
    var sx0 = Math.min.apply(null, xs), sx1 = Math.max.apply(null, xs), syT = Math.min.apply(null, ys), syB = Math.max.apply(null, ys), sL = sx1 - sx0;
    var fk = sp.fork || [F, Y, F - 12, Y - 34], fx = fk[2], fy = fk[3];
    var tx = sp.tail ? sp.tail[0] - 1 : sx0 - 6, tY = sp.tail ? sp.tail[1] : syT + 2;
    var E = sp.engine || (faired ? [B + 32, Y - 22, 28, 18] : [B + 31, Y - 20, 27, 17]);
    var ex = E[0], ey = E[1], ew = E[2], eh = E[3];
    var PV = [ex - 1, ey + eh * 0.62];
    var rimCol = sp.rimCol || (klasik || cruiser || trail ? '#d4d4d8' : '#a1a1aa');
    var wire = sp.rim === 'spoke' || klasik || (trail && sp.rim !== 'alloy');
    var HIT = '#16181d', abuMesin = lg(ex, ey, ex + ew * 0.4, ey + eh, [[0, '#e5e7eb'], [0.5, '#9ca3af'], [1, '#3f3f46']]);
    var mesinGelap = faired || naked || pet ? lg(ex, ey, ex, ey + eh, [[0, '#4b5058'], [1, '#121418']]) : abuMesin;
    var krom = lg(0, -3, 0, 3, KROM.map(function (c, k) { return [k / 2, c]; }));
    var gelapW = geserHex(w, -70);

    /* --- shock belakang --- */
    var kembar = klasik || cruiser || bebek || ayago;
    if (kembar) {
      var s0 = [B + 2, Y - 4], s1 = [sx0 + sL * 0.38, syB - 1];
      o.push(L(s0[0], s0[1], s1[0], s1[1], '#2a2d33', 3.2));
      for (var c = 0; c < 7; c++) { var u = 0.15 + c * 0.1, px = s0[0] + (s1[0] - s0[0]) * u, py = s0[1] + (s1[1] - s0[1]) * u; o.push(L(px - 1.8, py + 0.8, px + 1.8, py - 0.8, klasik || cruiser ? '#e5e7eb' : '#dc2626', 1)); }
    } else {
      o.push(L(PV[0] - 2, PV[1] - 5, sx0 + sL * 0.62, syB + 1, '#2a2d33', 3.4));
      o.push(L(PV[0] - 3, PV[1] - 6.5, sx0 + sL * 0.62 + 1, syB + 0.4, sp.tabungShock || faired ? '#eab308' : '#dc2626', 1.4));
    }
    /* --- knalpot --- */
    var hx0 = ex + ew * 0.78, hy0 = ey + eh * 0.25;
    if (trail || pet) {
      o.push(P(D(['M', hx0, hy0, 'C', hx0 + 2, ey + eh + 3, ex - 2, ey + eh + 2, ex - 6, ey + eh - 4, 'L', sx0 + sL * 0.5, syB + 4]), 'none', '#6b7280', 2.2));
      var mf = D(['M', sx0 + sL * 0.55, syB + 1.5, 'L', sx0 - 2, syB - 1.5, 'L', sx0 - 3, syB + 3.5, 'L', sx0 + sL * 0.52, syB + 6.5, 'Z']);
      o.push(P(mf, lg(0, syB - 2, 0, syB + 7, [[0, '#e5e7eb'], [0.5, '#9ca3af'], [1, '#3f3f46']]), '#27272a', 0.6));
      o.push(P(D(['M', sx0 + sL * 0.3, syB, 'L', sx0 + sL * 0.52, syB + 1.6, 'L', sx0 + sL * 0.5, syB + 5, 'L', sx0 + sL * 0.3, syB + 4, 'Z']), '#1f2227'));
    } else if (klasik || cruiser || bebek || ayago) {
      var mY = Y - (cruiser ? 9 : 6);
      o.push(P(D(['M', hx0, hy0, 'C', hx0 + 3, ey + eh + 2, ex + ew * 0.3, mY + 1, ex - 4, mY]), 'none', klasik || cruiser ? krom : '#52525b', 2.4));
      var mf2 = D(['M', ex - 2, mY - 2.2, 'L', B - (cruiser ? 2 : 6), mY - 4.6, 'C', B - 10, mY - 4.8, B - 10, mY - 0.4, B - (cruiser ? 2 : 6), mY + 0.2, 'L', ex - 2, mY + 2.2, 'Z']);
      o.push(P(mf2, klasik || cruiser ? lg(0, mY - 5, 0, mY + 2, [[0, '#ffffff'], [0.4, '#cbd5e1'], [1, '#475569']]) : lg(0, mY - 5, 0, mY + 2, [[0, '#4b5563'], [1, '#111827']]), '#27272a', 0.5));
      o.push(C(B - 8.5, mY - 2.2, 1.4, '#0b0b0b'));
    } else {
      o.push(P(D(['M', hx0, hy0, 'C', hx0 + 3, ey + eh + 3, ex + ew * 0.5, Y - 4, ex + 2, Y - 6]), 'none', '#71717a', 2.4));
      var my2 = faired ? Y - 13 : Y - 12;
      var mf3 = D(['M', ex + 4, Y - 7, 'L', ex - 10, my2 - 3, 'L', ex - 16, my2 - 6.5, 'L', ex - 18, my2 - 1.5, 'L', ex - 10, my2 + 2.5, 'L', ex + 3, Y - 3, 'Z']);
      o.push(P(mf3, lg(0, my2 - 6, 0, Y - 3, [[0, '#4b5058'], [0.5, '#1f2227'], [1, '#0b0c0e']]), '#0b0c0e', 0.5));
      o.push(P(D(['M', ex - 17.5, my2 - 5.6, 'L', ex - 15, my2 - 4.6, 'L', ex - 16, my2 - 1.6, 'L', ex - 17.6, my2 - 2.2, 'Z']), '#d4d4d8'));
    }
    /* --- roda --- */
    o = o.concat(rodaOps(B, Y, R, rot, rimCol, wire, bebek || ayago || klasik ? 'drum' : 'disc', null, trail || pet));
    o = o.concat(rodaOps(F, Y, R, rot, rimCol, wire, 'disc', sp.caliper || (sp.usdGold ? '#d4a843' : '#b91c1c'), trail || pet));
    /* --- gir, rantai, lengan ayun --- */
    o.push(C(B, Y, R * 0.42, 'none', '#71717a', 1.5));
    o.push(L(PV[0] + 4, PV[1] - 2.5, B, Y - R * 0.42, '#3f3f46', 0.9));
    o.push(L(PV[0] + 4, PV[1] + 2.5, B, Y + R * 0.42, '#3f3f46', 0.9));
    var swA = D(['M', PV[0] + 1, PV[1] - 3, 'L', B + 1, Y - 2.6, 'L', B + 1, Y + 2.4, 'L', PV[0] + 1, PV[1] + 3.2, 'Z']);
    o.push(P(swA, lg(0, PV[1] - 3, 0, PV[1] + 3, faired || naked ? [[0, '#d4d4d8'], [1, '#52525b']] : [[0, '#52525b'], [1, '#111317']]), '#111317', 0.5));
    o.push(C(PV[0] + 1, PV[1], 1.6, '#27272a', '#71717a', 0.4));
    if (bebek || ayago) o.push(P(D(['M', PV[0] + 6, PV[1] - 4.5, 'L', B + 6, Y - 6, 'L', B + 6, Y - 1.5, 'L', PV[0] + 6, PV[1] + 0.5, 'Z']), '#1f2227', '#0b0c0e', 0.4));
    /* --- rangka --- */
    var rgk = sp.trellis || (trail ? '#d4d4d8' : klasik || cruiser ? '#111317' : '#2a2d33');
    if (!bebek) {
      o.push(L(PV[0], PV[1] - 5, fx - 4, fy + 6, rgk, 2.4));
      o.push(L(ex + ew * 0.9, ey + 1, fx - 3, fy + 9, rgk, 2));
      o.push(L(PV[0], PV[1] - 5, sx0 + 4, syB - 1, rgk, 1.6));
    } else {
      o.push(P(D(['M', PV[0], PV[1] - 4, 'C', ex + 10, ey - 4, fx - 10, fy + 14, fx - 3, fy + 7]), 'none', '#2a2d33', 3));
    }
    /* --- mesin: blok engkol + silinder (sirip / berpendingin cairan) --- */
    var bl = D(['M', ex, ey + eh * 0.42, 'C', ex, ey + eh * 0.12, ex + ew * 0.18, ey + eh * 0.02, ex + ew * 0.4, ey + eh * 0.05, 'L', ex + ew * 0.86, ey + eh * 0.22, 'C', ex + ew * 1.02, ey + eh * 0.38, ex + ew, ey + eh * 0.8, ex + ew * 0.8, ey + eh, 'L', ex + ew * 0.2, ey + eh, 'C', ex + ew * 0.04, ey + eh, ex, ey + eh * 0.75, ex, ey + eh * 0.42, 'Z']);
    o.push(P(bl, mesinGelap, '#18181b', 0.6)); clips.push(bl);
    o.push(C(ex + ew * 0.28, ey + eh * 0.6, eh * 0.26, lg(ex, ey + eh * 0.3, ex + ew * 0.4, ey + eh, [[0, '#f4f4f5'], [1, '#71717a']]), '#3f3f46', 0.5));
    o.push(C(ex + ew * 0.28, ey + eh * 0.6, eh * 0.1, '#3f3f46'));
    if (bebek || ayago) {
      var cy0 = ey + eh * 0.15;
      var cyl = D(['M', ex + ew * 0.5, cy0, 'L', ex + ew * 1.25, cy0 + 1, 'L', ex + ew * 1.25, cy0 + eh * 0.55, 'L', ex + ew * 0.55, cy0 + eh * 0.6, 'Z']);
      o.push(P(cyl, abuMesin, '#27272a', 0.5));
      for (var fn = 0; fn < 4; fn++) o.push(L(ex + ew * (0.7 + fn * 0.14), cy0 + 1, ex + ew * (0.7 + fn * 0.14), cy0 + eh * 0.56, '#52525b', 0.6));
    } else if (cruiser) {
      [[0.2, -0.5], [0.62, 0.45]].forEach(function (cc) {
        var bx = ex + ew * cc[0], ang = cc[1];
        var cyl2 = D(['M', bx, ey + 2, 'L', bx + 9, ey + 2, 'L', bx + 9 + ang * 10, ey - 12, 'L', bx + ang * 10, ey - 12, 'Z']);
        o.push(P(cyl2, abuMesin, '#27272a', 0.5));
        for (var fz = 0; fz < 5; fz++) o.push(L(bx + ang * (2 + fz * 2) - 1, ey - 1 - fz * 2.2, bx + 10 + ang * (2 + fz * 2), ey - 1 - fz * 2.2, '#52525b', 0.6));
      });
    } else {
      var tilt = faired || naked ? 5 : 3;
      var cyl3 = D(['M', ex + ew * 0.44, ey + 2, 'L', ex + ew * 0.88, ey + eh * 0.24, 'L', ex + ew * 0.88 + tilt, ey - eh * 0.32, 'L', ex + ew * 0.44 + tilt, ey - eh * 0.42, 'Z']);
      o.push(P(cyl3, cair ? lg(0, ey - eh * 0.4, 0, ey + 2, [[0, '#6b7280'], [1, '#1f2227']]) : abuMesin, '#27272a', 0.5));
      if (!cair) for (var fq = 0; fq < 5; fq++) { var yy = ey + 1 - fq * eh * 0.09; o.push(L(ex + ew * 0.42 + fq * tilt * 0.18, yy, ex + ew * 0.92 + fq * tilt * 0.18, yy + 1.2, '#d4d4d8', 0.7)); }
      else {
        var rx = ex + ew * 0.95 + tilt;
        var rad = D(['M', rx, ey - eh * 0.6, 'L', rx + 4, ey - eh * 0.55, 'L', rx + 2.5, ey + eh * 0.5, 'L', rx - 1.5, ey + eh * 0.45, 'Z']);
        o.push(P(rad, '#111317', '#3f434a', 0.5));
        for (var rk = 0; rk < 5; rk++) o.push(L(rx + 0.2 - rk * 0.25, ey - eh * 0.5 + rk * eh * 0.22, rx + 3.2 - rk * 0.25, ey - eh * 0.46 + rk * eh * 0.22, '#3f434a', 0.4));
      }
    }
    /* tuas gigi + footstep pengendara & boncenger */
    o.push(L(ex + ew * 0.45, ey + eh * 0.85, ex + ew * 0.75, ey + eh * 0.95, '#3f3f46', 1));
    o.push(P(D(['M', ex + ew * 0.18, ey + eh * 0.72, 'L', ex + ew * 0.44, ey + eh * 0.78, 'L', ex + ew * 0.42, ey + eh * 0.92, 'L', ex + ew * 0.16, ey + eh * 0.86, 'Z']), '#1f2227', '#0b0c0e', 0.3));
    o.push(L(sx0 + sL * 0.45, syB + 6, sx0 + sL * 0.6, syB + 6.5, '#2a2d33', 1.6));

    /* --- buritan (tail) & spakbor belakang --- */
    var tail;
    if (klasik || cruiser) {
      var fd = D(['M', B + R * 0.55, Y - R * 1.05, 'C', B + R * 0.1, Y - R * 1.35, B - R * 0.9, Y - R * 1.2, B - R * 1.15, Y - R * 0.4, 'L', B - R * 0.9, Y - R * 0.35, 'C', B - R * 0.7, Y - R * 0.95, B, Y - R * 1.12, B + R * 0.45, Y - R * 0.88, 'Z']);
      tutupOps(sp, fd, w, o); clips.push(fd);
      o.push(L(B - R * 0.2, Y - R * 1.12, B - R * 0.5, Y - R * 0.5, '#d4d4d8', 1.2));
      tail = D(['M', sx0 - 2, syB - 1, 'L', sx0 + sL * 0.6, syB, 'L', sx0 + sL * 0.55, syB + 5, 'L', sx0 + 2, syB + 4, 'Z']);
      o.push(P(tail, '#1f2227', '#0b0c0e', 0.4));
      o.push(P(D(['M', sx0 + sL * 0.15, syB + 1, 'L', sx0 + sL * 0.42, syB + 1.6, 'L', sx0 + sL * 0.4, syB + 7, 'L', sx0 + sL * 0.14, syB + 6.5, 'Z']), cat(w), '#2a1d1b', 0.6));
    } else {
      o.push(P(D(['M', B - R * 0.85, Y - R * 0.55, 'C', B - R * 0.55, Y - R * 1.15, B + R * 0.35, Y - R * 1.2, B + R * 0.75, Y - R * 0.95, 'L', B + R * 0.55, Y - R * 0.8, 'C', B + R * 0.2, Y - R * 1.02, B - R * 0.45, Y - R * 0.98, B - R * 0.65, Y - R * 0.45, 'Z']), '#14161a'));
      tail = trail || pet
        ? D(['M', tx - 1, tY + 1, 'L', sx1 - 4, syB - 2, 'L', sx1 - 2, syB + 5, 'C', sx0 + sL * 0.6, syB + 6, sx0 + 6, syB + 4, tx + 2, tY + 5, 'Z'])
        : D(['M', tx - 2, tY - 0.5, 'C', sx0 + 4, syT + 1, sx0 + sL * 0.5, syB - 2, sx1 + 1, syB - 0.5, 'L', sx1 + 2, syB + 4, 'C', sx0 + sL * 0.6, syB + 5, sx0 + 8, syB + 4, tx + 2, tY + 4.5, 'Z']);
      tutupOps(sp, tail, w, o); clips.push(tail);
      o.push({ k: 'g', clip: tail, ops: [P(D(['M', tx - 4, tY + 3.2, 'C', sx0 + 6, syB + 1.6, sx0 + sL * 0.6, syB + 2.2, sx1 + 4, syB + 2.4, 'L', sx1 + 4, syB + 9, 'L', tx - 4, syB + 9, 'Z']), gelapW)] });
      if (sp.livery) o.push(P(D(['M', tx + 2, tY + 1.4, 'C', sx0 + 8, syB - 1.6, sx0 + sL * 0.5, syB - 0.4, sx1 - 2, syB + 0.6]), 'none', sp.livery, 1.4, 0.95));
      if (trail || pet) o.push(P(D(['M', sx0 + sL * 0.2, syB + 1, 'L', sx0 + sL * 0.48, syB + 1.6, 'L', sx0 + sL * 0.44, syB + 9, 'L', sx0 + sL * 0.24, syB + 8, 'Z']), '#f8fafc', '#94a3b8', 0.4));
    }
    /* --- jok berjahit --- */
    var sCol = sp.seatCol || '#1c1c1e';
    var jok = faired
      ? D(['M', sx0 - 1, syT + 0.5, 'C', sx0 + 4, syT - 1, sx0 + sL * 0.32, syT + 0.4, sx0 + sL * 0.38, syT + 2.2, 'L', sx0 + sL * 0.46, syT + 3.4, 'C', sx0 + sL * 0.7, syT + 4.6, sx1 - 4, syT + 5.6, sx1 + 1, syT + 6.2, 'L', sx1, syB + 0.4, 'C', sx0 + sL * 0.5, syB - 1, sx0 + 6, syT + 5, sx0 - 1, syT + 3.4, 'Z'])
      : cruiser
        ? D(['M', sx0, syT + 3, 'C', sx0 + 2, syT - 1, sx0 + sL * 0.4, syT - 0.5, sx0 + sL * 0.55, syT + 2, 'C', sx0 + sL * 0.7, syT + 3.5, sx1 - 2, syT + 1, sx1 + 1, syT + 4, 'L', sx1, syB, 'L', sx0 + 2, syB - 0.6, 'Z'])
        : D(['M', sx0 - 2, syT + 2.2, 'C', sx0, syT - 0.4, sx0 + sL * 0.35, syT - 0.2, sx0 + sL * 0.5, syT + 0.8, 'C', sx0 + sL * 0.7, syT + 1.8, sx1 - 4, syT + 2, sx1 + 1, syT + 3.6, 'L', sx1, syB - 0.6, 'C', sx0 + sL * 0.5, syB - 2, sx0 + 4, syB - 2.6, sx0 - 2, syB - 3.2, 'Z']);
    o.push(P(jok, lg(0, syT - 1, 0, syB, [[0, geserHex(sCol, 55)], [0.35, geserHex(sCol, 18)], [0.7, sCol], [1, geserHex(sCol, -30)]]), '#070708', 0.7));
    o.push({ k: 'g', clip: jok, ops: [P(D(['M', sx0 - 1, syT + 1.4, 'C', sx0 + 2, syT, sx0 + sL * 0.35, syT + 0.6, sx0 + sL * 0.5, syT + 1.8, 'C', sx0 + sL * 0.7, syT + 2.8, sx1 - 4, syT + 3, sx1 + 1, syT + 4.6]), 'none', 'rgba(255,255,255,0.28)', 0.6)] });
    if (klasik) o.push(P(D(['M', sx0 + 2, syB - 1.2, 'C', sx0 + sL * 0.4, syB - 0.6, sx1 - 6, syB - 0.6, sx1 - 1, syB - 1.4]), 'none', 'rgba(255,255,255,0.35)', 0.4));

    /* --- bebek & ayago: sayap depan + bodi tengah; lainnya: tangki berlekuk --- */
    if (bebek || ayago) {
      var bd2 = bebek
        ? D(['M', sx1 - 2, syB - 1, 'C', sx1 + 6, syB + 2, ex + ew * 0.5, ey - 3, ex + ew, ey - 4, 'C', fx - 16, ey - 6, fx - 10, fy + 10, fx - 4, fy + 2,
            'C', fx + 4, fy, F + 1, Y - 31, F + 3, Y - 26, 'C', F + 3, Y - 21, F - 1, Y - 18, F - 6, Y - 16, 'C', F - 12, Y - 14, ex + ew + 6, Y - 9, ex + ew - 2, Y - 8,
            'C', ex + ew * 0.5, ey + 2, sx1 + 8, syB + 7, sx1 - 2, syB + 5, 'Z'])
        : D(['M', sx1 - 3, syB - 1, 'C', sx1 + 4, syT - 1, fx - 16, fy + 1, fx - 4, fy + 1, 'C', fx + 4, fy, F + 1, Y - 31, F + 3, Y - 26,
            'C', F + 3, Y - 21, F - 1, Y - 18, F - 6, Y - 16, 'C', F - 12, Y - 14, ex + ew + 6, Y - 10, ex + ew - 2, Y - 9,
            'C', ex + ew * 0.5, ey + 1, sx1 + 8, syB + 7, sx1 - 2, syB + 5, 'Z']);
      tutupOps(sp, bd2, w, o); clips.push(bd2);
      o.push({ k: 'g', clip: bd2, ops: [
        P(D(['M', sx1 - 4, syB + 3, 'C', ex + ew * 0.5, ey + 0.5, ex + ew + 4, Y - 12, F - 6, Y - 17, 'C', F, Y - 19, F + 4, Y - 21, F + 8, Y - 22, 'L', F + 8, Y, 'L', sx1 - 4, Y, 'Z']), gelapW),
        P(D(['M', F - 16, fy + 8, 'L', F - 12, fy + 6, 'L', F - 14, Y - 16, 'L', F - 18, Y - 15, 'Z']), 'rgba(0,0,0,0.28)')
      ] });
      o.push(P(D(['M', fx - 2, fy + 4.5, 'C', fx + 5, fy + 3, F, Y - 30, F + 2, Y - 26.5]), 'none', 'rgba(255,255,255,0.5)', 0.8));
      if (sp.livery) o.push(P(D(['M', sx1 + 1, syB + 1.5, 'C', ex + ew * 0.4, ey - 1.5, ex + ew + 2, ey - 3, fx - 12, fy + 12, 'L', fx - 10, fy + 14, 'C', ex + ew + 2, ey - 1, ex + ew * 0.4, ey + 0.5, sx1 + 1, syB + 3.5, 'Z']), sp.livery, 'none', 0, 0.95));
      if (ayago) o.push(C(sx1 + (fx - sx1) * 0.4, syT + 1, 1.3, '#27272a', '#a1a1aa', 0.4));
    } else {
      var tTop = Math.min(syT - (faired ? 2 : 3), fy + (klasik || cruiser ? 2 : 4));
      var tank = D(['M', sx1 - 4, syT + 3, 'C', sx1 - 1, tTop + 2, sx1 + 6, tTop, sx1 + (fx - sx1) * 0.45, tTop - 0.4, 'C', fx - 10, tTop, fx - 4, fy + 2, fx - 3, fy + 6, 'L', fx - 8, fy + 13, 'C', sx1 + (fx - sx1) * 0.6, fy + 15, sx1 + 6, syB + 3, sx1 - 2, syB + 1, 'Z']);
      if (klasik || cruiser) tank = D(['M', sx1 - 3, syT + 3, 'C', sx1, tTop + 1, sx1 + 8, tTop - 1, sx1 + (fx - sx1) * 0.5, tTop - 1, 'C', fx - 6, tTop, fx - 3, fy + 4, fx - 5, fy + 9, 'C', fx - 12, fy + 13, sx1 + 8, syB + 2, sx1 - 2, syB, 'Z']);
      tutupOps(sp, tank, w, o); clips.push(tank);
      o.push(P(D(['M', sx1 + 2, tTop + 2.4, 'C', sx1 + 10, tTop + 0.8, fx - 12, tTop + 1, fx - 6, fy + 4]), 'none', 'rgba(255,255,255,0.6)', 0.8));
      if (klasik || cruiser) {
        o.push(P(D(['M', sx1 + (fx - sx1) * 0.32, tTop + 5, 'C', sx1 + (fx - sx1) * 0.45, tTop + 3.4, sx1 + (fx - sx1) * 0.62, tTop + 3.6, sx1 + (fx - sx1) * 0.7, tTop + 5.4, 'C', sx1 + (fx - sx1) * 0.6, tTop + 8.4, sx1 + (fx - sx1) * 0.42, tTop + 8.4, sx1 + (fx - sx1) * 0.32, tTop + 5, 'Z']), lg(0, tTop + 3, 0, tTop + 9, [[0, '#ffffff'], [1, '#94a3b8']]), '#475569', 0.4));
      } else {
        o.push({ k: 'g', clip: tank, ops: [P(D(['M', sx1 - 4, fy + 9, 'C', sx1 + 14, fy + 6, fx - 16, fy + 7, fx, fy + 6, 'L', fx, fy + 20, 'L', sx1 - 4, fy + 20, 'Z']), gelapW)] });
        if (sp.livery) o.push(P(D(['M', sx1 + 3, tTop + 5, 'C', sx1 + 12, tTop + 3.5, fx - 14, tTop + 4, fx - 7, fy + 6.5]), 'none', sp.livery, 1.8, 0.95));
        o.push(C(fx - 13, tTop + 1.2, 1.4, '#27272a', '#a1a1aa', 0.4));
      }
      /* sayap radiator (naked/trail/petualang) */
      if (naked || trail || pet) {
        var shr = D(['M', fx - 6, fy + 6, 'L', fx - 1, fy + 10, 'L', ex + ew + 6, ey + 4, 'L', ex + ew - 2, ey - 2, 'L', fx - 12, fy + 12, 'Z']);
        tutupOps(sp, shr, w, o); clips.push(shr);
        o.push(P(D(['M', fx - 7, fy + 9.5, 'L', ex + ew + 2, ey + 1.6]), 'none', sp.livery || 'rgba(0,0,0,0.45)', 1.2));
      }
    }
    /* --- fairing penuh (sport / superbike) --- */
    if (faired) {
      var nzx = F + (a === 'superbike' ? 11 : 8), nzy = Y - 27;
      var fr = D(['M', fx - 1, fy + 1.5, 'C', fx + 6, fy + 0.5, nzx - 4, nzy - 3, nzx, nzy, 'C', nzx - 0.5, nzy + 6, F - 1, Y - 16, F - 5, Y - 12.5,
        'C', F - 12, Y - 9, ex + ew * 0.95, Y - 6, ex + ew * 0.55, Y - 5.5, 'L', ex + ew * 0.3, ey + eh * 0.45, 'C', ex + ew * 0.5, ey + 1, fx - 14, fy + 15, fx - 8, fy + 12, 'Z']);
      tutupOps(sp, fr, w, o); clips.push(fr);
      o.push({ k: 'g', clip: fr, ops: [
        P(D(['M', ex + ew * 0.2, Y - 10.5, 'C', ex + ew, Y - 12.5, F - 8, Y - 16, nzx + 4, nzy + 6, 'L', nzx + 4, Y, 'L', ex, Y, 'Z']), gelapW),
        P(D(['M', ex + ew * 0.3, ey + eh * 0.45, 'C', ex + ew * 0.55, ey + 2, fx - 16, fy + 16, fx - 9, fy + 12.5, 'L', fx - 7, fy + 14.5, 'C', fx - 15, fy + 18, ex + ew * 0.62, ey + 4, ex + ew * 0.42, ey + eh * 0.6, 'Z']), 'rgba(0,0,0,0.35)')
      ] });
      for (var sl = 0; sl < 3; sl++) o.push(L(ex + ew * (0.82 + sl * 0.12), ey + eh * 0.05 + sl * 0.4, ex + ew * (1.02 + sl * 0.12), ey - eh * 0.18 + sl * 0.4, '#0b0c0e', 0.9));
      o.push(P(D(['M', fx + 1, fy + 3.5, 'C', fx + 8, fy + 2.5, nzx - 6, nzy - 1, nzx - 1, nzy + 0.4]), 'none', 'rgba(255,255,255,0.55)', 0.8));
      if (sp.livery) o.push(P(D(['M', ex + ew * 0.45, Y - 10, 'C', ex + ew * 1.2, Y - 13.5, F - 8, Y - 18.5, nzx - 2, nzy + 3]), 'none', sp.livery, 1.8, 0.95));
      if (sp.livery2) o.push(P(D(['M', ex + ew * 0.5, Y - 8, 'C', ex + ew * 1.2, Y - 11.5, F - 8, Y - 16.5, nzx - 3, nzy + 5.5]), 'none', sp.livery2, 1.2, 0.95));
      if (sp.winglet) o.push(P(D(['M', F - 6, Y - 22, 'L', F + 4, Y - 24, 'L', F + 3, Y - 21.5, 'L', F - 6, Y - 20, 'Z']), '#0b0c0e'));
      o.push(P(D(['M', fx, fy + 0.5, 'C', fx + 2, fy - 6, fx + 6, fy - 9, fx + 10, fy - 10, 'L', nzx - 4, nzy - 3, 'C', fx + 8, fy - 2, fx + 4, fy + 1, fx, fy + 0.5, 'Z']), lg(0, fy - 10, 0, fy + 1, [[0, 'rgba(203,213,225,0.6)'], [1, 'rgba(15,23,42,0.85)']]), '#475569', 0.5));
      o.push(P(D(['M', nzx - 7, nzy + 1.6, 'L', nzx - 0.5, nzy + 0.6, 'L', nzx - 1, nzy + 2.4, 'L', nzx - 7.5, nzy + 3.2, 'Z']), '#e0f2fe', '#0f172a', 0.4));
      o.push(L(nzx - 9, nzy + 4.6, nzx - 2, nzy + 3.4, '#f0f9ff', 0.7));
    }
    /* --- garpu depan --- */
    o.push(L(F, Y, fx, fy, '#1a1c21', 4.6));
    var ku = sp.usdGold ? 0.55 : 0.42, kx = F + (fx - F) * ku, ky = Y + (fy - Y) * ku;
    if (sp.usdGold) o.push(L(F + (fx - F) * 0.08, Y + (fy - Y) * 0.08, kx, ky, lg(fx - 3, 0, fx + 3, 0, [[0, '#fef3c7'], [0.5, '#e8b84a'], [1, '#a16207']]), 3.2));
    else o.push(L(kx, ky, fx + 0.4, fy + 1, lg(fx - 3, 0, fx + 3, 0, [[0, KROM[2]], [0.45, KROM[0]], [1, KROM[2]]]), 2.3));
    /* --- spakbor depan --- */
    if (trail || pet) {
      var fbH = D(['M', fx + 1, fy + 12, 'C', fx + 8, fy + 9, F + 10, Y - 31, F + 18, Y - 28, 'L', F + 16, Y - 26, 'C', F + 8, Y - 28, fx + 8, fy + 14, fx + 2, fy + 16, 'Z']);
      tutupOps(sp, fbH, pet ? geserHex(w, -40) : '#f8fafc', o); clips.push(fbH);
    } else {
      var spD = D(['M', F - R * 0.85, Y - R * 0.62, 'C', F - R * 0.5, Y - R * 1.18, F + R * 0.6, Y - R * 1.2, F + R * 1.02, Y - R * 0.7, 'L', F + R * 0.84, Y - R * 0.6, 'C', F + R * 0.42, Y - R * 1.0, F - R * 0.4, Y - R * 1.0, F - R * 0.66, Y - R * 0.52, 'Z']);
      tutupOps(sp, spD, klasik || cruiser ? w : w, o); clips.push(spD);
    }
    /* --- lampu depan & kokpit --- */
    if (klasik || cruiser || (sp.roundHead && !faired)) {
      var rh = sp.roundHead || [fx + 6, fy + 5, 5.5];
      o.push(L(fx - 2, fy + 4, rh[0] - 2, rh[1], '#27272a', 1.4));
      o.push(C(rh[0], rh[1], rh[2] + 1.6, lg(0, rh[1] - 6, 0, rh[1] + 6, [[0, '#ffffff'], [0.5, '#cbd5e1'], [1, '#475569']]), '#334155', 0.5));
      o.push(C(rh[0] + 0.6, rh[1], rh[2], rg(rh[0] + 1.6, rh[1] - 1, rh[2], [[0, '#ffffff'], [0.55, '#fef9c3'], [1, '#d6b44a']])));
      o.push(C(rh[0] - 3.5, rh[1] + 6.5, 1.3, '#f59e0b', '#7c2d12', 0.3));
    } else if (bebek || ayago) {
      var hc2 = D(['M', fx - 11, fy - 1, 'C', fx - 9, fy - 7, fx - 1, fy - 9, fx + 6, fy - 7, 'L', fx + 8.5, fy - 2.5, 'C', fx + 7, fy + 1.5, fx - 5, fy + 2.5, fx - 11, fy + 1.5, 'Z']);
      tutupOps(sp, hc2, w, o); clips.push(hc2);
      o.push(P(D(['M', fx + 1.5, fy - 6.4, 'L', fx + 7.6, fy - 4.4, 'L', fx + 7.8, fy - 2.2, 'L', fx + 1.2, fy - 3.2, 'Z']), lg(0, fy - 6, 0, fy - 2, [[0, '#ffffff'], [1, '#bae6fd']]), '#0f172a', 0.4));
      o.push(P(D(['M', fx - 8, fy - 4.6, 'L', fx - 2.5, fy - 7, 'L', fx - 1.6, fy - 5, 'L', fx - 7, fy - 2.6, 'Z']), '#0b1220', '#475569', 0.4));
      o.push(P(D(['M', F - 1, Y - 24, 'L', F + 2.6, Y - 23.2, 'L', F + 2.2, Y - 21.4, 'L', F - 1.4, Y - 22, 'Z']), '#f59e0b', '#7c2d12', 0.3));
    } else if (naked) {
      var hx = fx + 4, hy = fy + 4;
      o.push(P(D(['M', hx - 4, hy - 5, 'L', hx + 6, hy - 2, 'L', hx + 7, hy + 4, 'L', hx + 1, hy + 7, 'L', hx - 4, hy + 4, 'Z']), lg(0, hy - 5, 0, hy + 7, [[0, '#2a2d33'], [1, '#0b0c0e']]), '#0b0c0e', 0.5));
      o.push(P(D(['M', hx + 1, hy - 1.6, 'L', hx + 6.2, hy, 'L', hx + 6, hy + 2.8, 'L', hx + 1.4, hy + 3.4, 'Z']), lg(0, hy - 2, 0, hy + 3.4, [[0, '#ffffff'], [1, '#bae6fd']]), '#0f172a', 0.4));
      o.push(L(hx - 2.6, hy + 4.4, hx + 3.6, hy + 5.6, '#e0f2fe', 0.7));
      if (naked) o.push(P(D(['M', hx - 4, hy - 5, 'L', hx - 1, hy - 11, 'L', hx + 2, hy - 10, 'L', hx + 3, hy - 3, 'Z']), 'rgba(30,41,59,0.75)', '#475569', 0.4));
      o.push(P(D(['M', hx - 6, hy + 2, 'L', hx - 3.4, hy + 2.4, 'L', hx - 3.6, hy + 4, 'L', hx - 6.2, hy + 3.6, 'Z']), '#f59e0b', '#7c2d12', 0.3));
    } else if (trail || pet) {
      var mx0 = fx + 3, my0 = fy + 1;
      o.push(P(D(['M', mx0 - 3, my0 - 8, 'L', mx0 + 5, my0 - 4, 'L', mx0 + 6, my0 + 7, 'L', mx0 - 1, my0 + 10, 'L', mx0 - 4, my0 + 3, 'Z']), cat(pet ? w : '#f8fafc'), '#0f172a', 0.6));
      o.push(P(D(['M', mx0 + 1, my0 - 1, 'L', mx0 + 5, my0 + 0.6, 'L', mx0 + 5, my0 + 4, 'L', mx0 + 1.4, my0 + 5, 'Z']), lg(0, my0, 0, my0 + 5, [[0, '#ffffff'], [1, '#bae6fd']]), '#0f172a', 0.4));
      if (pet) o.push(P(D(['M', mx0 - 3, my0 - 8, 'C', mx0 - 4, my0 - 14, mx0 - 7, my0 - 20, mx0 - 10, my0 - 23, 'L', mx0 - 12, my0 - 22, 'C', mx0 - 9, my0 - 16, mx0 - 7, my0 - 10, mx0 - 6, my0 - 5, 'Z']), lg(0, my0 - 23, 0, my0 - 5, [[0, 'rgba(203,213,225,0.55)'], [1, 'rgba(15,23,42,0.85)']]), '#475569', 0.5));
    }
    /* setang + spion + panel instrumen */
    var gripY = faired ? fy + 1 : trail || pet ? fy - 6 : cruiser ? fy - 5 : fy - 3;
    o.push(L(fx, fy, fx - 9, gripY - 1, '#111317', 2.2));
    o.push(L(fx - 7, gripY - 0.6, fx - 11, gripY - 1.4, '#3a3d44', 2.8));
    if (!faired) o.push(P(D(['M', fx - 4, fy - 2, 'L', fx + 2, fy - 3.4, 'L', fx + 2.6, fy - 0.6, 'L', fx - 3.4, fy + 0.6, 'Z']), '#0b1220', '#475569', 0.4));
    if (trail || pet) o.push(P(D(['M', fx - 13, gripY - 2, 'C', fx - 15, gripY - 5, fx - 13, gripY - 7, fx - 10, gripY - 6.6, 'L', fx - 9.5, gripY - 2.6, 'Z']), '#1f2227', '#0b0c0e', 0.4));
    var mxr = fx - 6, myr = gripY - 9;
    o.push(L(fx - 5, gripY - 1, mxr, myr + 2, '#16181c', 0.9));
    if (klasik || cruiser) { o.push(C(mxr, myr, 2.8, lg(0, myr - 3, 0, myr + 3, [[0, '#ffffff'], [1, '#64748b']]), '#334155', 0.5)); }
    else {
      o.push(P(D(['M', mxr - 4.5, myr - 1, 'C', mxr - 4, myr - 4, mxr + 2.5, myr - 4.5, mxr + 3, myr - 1.6, 'C', mxr + 3.2, myr + 0.8, mxr - 1, myr + 2.4, mxr - 3.6, myr + 1.6, 'Z']), '#15171b', '#3f434a', 0.4));
      o.push(P(D(['M', mxr - 3.4, myr - 0.6, 'C', mxr - 3, myr - 2.8, mxr + 1.6, myr - 3.2, mxr + 2, myr - 1.6]), 'none', 'rgba(148,163,184,0.8)', 0.6));
    }
    /* --- lampu belakang LED + hugger + plat nomor --- */
    o.push(P(D(['M', tx - 2, tY + 0.4, 'L', tx + 5, tY - 0.4, 'L', tx + 5.4, tY + 2, 'L', tx - 1.4, tY + 3.2, 'Z']), lg(0, tY - 1, 0, tY + 3.4, [[0, '#fca5a5'], [0.45, '#ef4444'], [1, '#7f1d1d']]), '#450a0a', 0.4));
    o.push(L(tx - 0.6, tY + 1.5, tx + 4.6, tY + 0.7, '#fee2e2', 0.6));
    var hgX = klasik || cruiser ? B - R * 1.1 : tx + 4, hgY = klasik || cruiser ? Y - R * 0.5 : tY + 4;
    if (!(klasik || cruiser)) o.push(P(D(['M', hgX + 2, hgY, 'L', hgX - 4, hgY + 2, 'L', hgX - 8, hgY + 10, 'L', hgX - 5.5, hgY + 11, 'L', hgX - 2, hgY + 4.5, 'L', hgX + 4, hgY + 3, 'Z']), '#15171b', '#0b0c0e', 0.4));
    var plX = klasik || cruiser ? hgX - 3 : hgX - 12, plY = klasik || cruiser ? hgY - 1 : hgY + 5.5;
    o.push(P(D(['M', plX, plY, 'L', plX + 7, plY + 1.1, 'L', plX + 6, plY + 7, 'L', plX - 1, plY + 5.9, 'Z']), '#0b0c0e', '#e5e7eb', 0.6));
    o.push(L(plX + 1, plY + 3.1, plX + 5.5, plY + 3.8, 'rgba(229,231,235,0.7)', 0.6));
    o.push(P(D(['M', hgX - 1, hgY + 0.6, 'L', hgX - 4.5, hgY + 0.4, 'L', hgX - 4.8, hgY + 2, 'L', hgX - 1.4, hgY + 2.2, 'Z']), '#f59e0b', '#7c2d12', 0.3));
    o._mudClips = clips;
    return o;
  }

  var MOTOR_BARU = false;
  function rakitMotor(sp, w, rot) {
    _panelCat = [];
    var B = sp.wb, F = sp.wf, Y = sp.wy, R = sp.wr, o = [], clips = [], fam = KELUARGA[sp.a] || 'sport';
    var ev = !!sp.ev, rimCol = sp.rimCol || '#a1a1aa', gelapBodi = geserHex(w, -70);
    var bulat = sp.a === 'retro' || sp.a === 'vespa' || sp.a === 'vespa946';
    var tanpaCvt = sp.a === 'vespa' || sp.a === 'vespa946';

    if (MOTOR_BARU && (fam === 'step' || fam === 'maxi') && !bulat) return rakitMatik(sp, w, rot); /* P502: bentuk asli dipertahankan */
    if (MOTOR_BARU && fam !== 'step' && fam !== 'maxi' && sp.a !== 'sport' && sp.a !== 'superbike') return rakitLaki(sp, w, rot); /* P500: sport & superbike kembali ke desain fairing lama */
    if (fam === 'step' || fam === 'maxi') {
      var mx = fam === 'maxi';
      var isPcx = String(sp.bid || '').indexOf('pcx') === 0 || sp.bid === 'forza250';
      var isAerox = sp.a === 'aerox';
      var isAdv = sp.a === 'adv';
      var isVario = sp.a === 'vario';
      /* shock belakang berpegas ulir */
      o.push(L(B + 3, Y - 4, B + 12, Y - 21, '#3f3f46', 3.2));
      o.push(L(B + 4, Y - 6, B + 11, Y - 19, sp.tabungShock ? '#eab308' : '#b91c1c', 1.6));
      for (var sc0 = 0; sc0 < 5; sc0++) { var u0 = 0.2 + sc0 * 0.14; o.push(L(B + 3 + 9 * u0 - 1.5, Y - 4 - 17 * u0 - 0.6, B + 3 + 9 * u0 + 1.5, Y - 4 - 17 * u0 + 0.6, '#d4d4d8', 0.75)); }
      /* spakbor belakang */
      var spakB = D(['M', B - R * 0.85, Y - R * 0.55, 'C', B - R * 0.6, Y - R * 1.15, B + R * 0.35, Y - R * 1.2, B + R * 0.75, Y - R * 0.9, 'L', B + R * 0.6, Y - R * 0.75, 'C', B + R * 0.2, Y - R * 1.02, B - R * 0.5, Y - R * 0.98, B - R * 0.7, Y - R * 0.45, 'Z']);
      o.push(P(spakB, '#18181b')); clips.push(spakB);
      o = o.concat(rodaOps(B, Y, R, rot, rimCol, false, ev ? 'hub' : 'drum'));
      o = o.concat(rodaOps(F, Y, R, rot, rimCol, false, 'disc', sp.caliper));
      /* CVT / blok mesin skutik (sisi kiri) */
      if (!ev && !tanpaCvt) {
        var cv = lg(B, Y - 14, B + 4, Y + 4, [[0, '#d4d4d8'], [0.5, '#a1a1aa'], [1, '#52525b']]);
        var cvP = D(['M', B - 5, Y - 2, 'C', B - 5, Y - 8, B - 1, Y - 11, B + 7, Y - 11, 'L', B + (mx ? 34 : 30), Y - 10, 'C', B + (mx ? 39 : 35), Y - 9, B + (mx ? 40 : 36), Y - 3, B + (mx ? 36 : 33), Y - 1, 'L', B + 8, Y + 4, 'C', B, Y + 4, B - 5, Y + 2, B - 5, Y - 2, 'Z']);
        o.push(P(cvP, cv, '#3f3f46', 0.6)); clips.push(cvP);
        o.push(C(B, Y - 1, 3.6, lg(B - 3, Y - 4, B + 3, Y + 2, [[0, '#f4f4f5'], [1, '#71717a']]), '#3f3f46', 0.5));
        for (var rb = 0; rb < 4; rb++) o.push(L(B + 12 + rb * 4.5, Y - 9, B + 9 + rb * 4.5, Y + 1.5, 'rgba(63,63,70,0.55)', 0.7));
        o.push(C(B + (mx ? 31 : 27), Y - 6, 2.2, '#3f3f46'));
      }
      /* knalpot tidak tampak dari sisi kiri skutik, kecuali maxi sporty */
      if (mx && !ev) o = o.concat(knalpotOps({ exhaust: [B - 12, Y - 13, B + 10, Y - 6] }));
      if (!ev && !tanpaCvt) {
        for (var bc = 0; bc < 4; bc++) o.push(C(B + 6 + bc * 7, Y - 9.6 + bc * 0.3, 0.5, '#3f3f46'));
        o.push(P(D(['M', B + 8, Y - 13, 'L', B + 24, Y - 13.5, 'L', B + 23, Y - 10.5, 'L', B + 9, Y - 10, 'Z']), '#1f2227', '#0b0c0e', 0.3));
        o.push(L(B + 26, Y - 3, B + 30, Y + 2, '#27272a', 1.1));
        /* tuas kickstarter */
        o.push(L(B + 14, Y - 4, B + 8, Y - 1, '#a1a1aa', 1.1));
        o.push(L(B + 6.5, Y - 1, B + 9, Y - 1, '#18181b', 1.8));
      }
      /* garpu depan + segel debu + selang rem */
      o.push(L(F, Y, F - 7, Y - 30, '#27272a', 4));
      o.push(L(F - 0.6, Y - 3, F - 6.4, Y - 27, lg(F - 8, 0, F + 2, 0, KROM.map(function (c, i) { return [i / 2, c]; })), 2.2));
      o.push(L(F - 2.4, Y - 13, F - 4.6, Y - 12.2, '#0f172a', 1.8));
      o.push(P(D(['M', F - 6, Y - 26, 'C', F - 2, Y - 18, F + 1, Y - 10, F + 3, Y - 6]), 'none', '#111827', 0.75));
      /* bodi belakang (body cover) spesifik keluarga asli: Vespa/Retro, PCX/Forza elegan, Aerox tajam menukik, ADV tinggi, NMAX/XMAX berotot, Vario tegas, Beat ramping */
      var tB = sp.tail ? sp.tail[0] + 2 : B - 19;
      var rear = bulat ? D(['M', tB - 2, Y - 18, 'C', tB - 4, Y - 27, B + 2, Y - 29, B + 28, Y - 21, 'C', B + 32, Y - 18, B + 33, Y - 12, B + 34, Y - 7, 'L', B + 18, Y - 7, 'C', B + (tanpaCvt ? 10 : 12), Y - (tanpaCvt ? 2 : 11), B - 4, Y - (tanpaCvt ? 2 : 13), B - 13, Y - (tanpaCvt ? 6 : 15), 'Z'])
        : isPcx ? D(['M', tB - 4, Y - 22, 'C', B - 2, Y - 26, B + 22, Y - 23, B + 36, Y - 17, 'L', B + 45, Y - 10, 'L', B + 26, Y - 9, 'C', B + 12, Y - 12, B, Y - 14, B - 12, Y - 16, 'L', tB - 2, Y - 18, 'Z'])
        : isAerox ? D(['M', tB - 4, Y - 29, 'C', B - 4, Y - 33, B + 18, Y - 26, B + 32, Y - 19, 'L', B + 40, Y - 12, 'L', B + 26, Y - 12, 'C', B + 14, Y - 16, B + 2, Y - 20, B - 10, Y - 22, 'L', tB - 2, Y - 24, 'Z'])
        : isAdv ? D(['M', tB - 3, Y - 28, 'C', B - 3, Y - 31, B + 20, Y - 26, B + 34, Y - 20, 'L', B + 42, Y - 13, 'L', B + 27, Y - 13, 'C', B + 14, Y - 16, B + 2, Y - 19, B - 9, Y - 21, 'L', tB - 1, Y - 23, 'Z'])
        : mx ? D(['M', tB - 3, Y - 25, 'C', B - 4, Y - 31, B + 22, Y - 25, B + 34, Y - 19, 'L', B + 42, Y - 12, 'L', B + 26, Y - 11, 'C', B + 14, Y - 14, B + 2, Y - 17, B - 10, Y - 18, 'L', tB - 1, Y - 20, 'Z'])
        : isVario ? D(['M', tB - 4, Y - 26, 'C', B - 4, Y - 30, B + 20, Y - 25, B + 32, Y - 20, 'L', B + 35, Y - 8, 'L', B + 22, Y - 10, 'C', B + 12, Y - 13, B + 2, Y - 16, B - 9, Y - 18, 'L', tB - 2, Y - 21, 'Z'])
        : D(['M', tB - 2, Y - 22, 'C', B - 4, Y - 26, B + 18, Y - 23, B + 29, Y - 19, 'L', B + 33, Y - 7, 'L', B + 22, Y - 9, 'C', B + 12, Y - 12, B + 2, Y - 14, B - 8, Y - 15, 'L', tB, Y - 17, 'Z']);
      tutupOps(sp, rear, w, o); clips.push(rear);
      /* lekuk samping bodi */
      o.push(P(D(['M', tB + 4, Y - 20, 'C', B + 4, Y - 22, B + 20, Y - 19, B + 30, Y - 13]), 'none', 'rgba(255,255,255,0.35)', 0.8));
      if (sp.livery) o.push(P(D(['M', tB + 6, Y - 18, 'C', B + 6, Y - 19, B + 20, Y - 16, B + 31, Y - 10]), 'none', sp.livery, 2.2, 0.92));
      if (sp.livery2) o.push(P(D(['M', tB + 8, Y - 15.5, 'C', B + 8, Y - 16, B + 20, Y - 13.5, B + 29, Y - 8.5]), 'none', sp.livery2, 1.6, 0.92));
      if (sp.chromeLis) o.push(P(D(['M', tB + 2, Y - 12, 'C', B + 6, Y - 13, B + 20, Y - 11, B + 30, Y - 8]), 'none', '#e2e8f0', 1.4));
      /* dek kaki / terowongan */
      if (mx) {
        var dekMx = D(['M', B + 34, Y - 20, 'C', B + 44, Y - 21, B + 52, Y - 16, B + 56, Y - 8, 'L', F - 17, Y - 8, 'L', F - 15, Y - 2, 'L', B + 38, Y - 2, 'L', B + 36, Y - 11, 'Z']);
        o.push(P(dekMx, cat(w), '#0f172a', 0.75)); clips.push(dekMx);
        o.push(L(B + 52, Y - 8.5, F - 17, Y - 8.5, '#18181b', 1.6));
      } else {
        var dekSt = D(['M', B + 31, Y - 9, 'L', F - 16, Y - 9, 'L', F - 14, Y - 3, 'L', B + 33, Y - 2, 'Z']);
        o.push(P(dekSt, lg(0, Y - 9, 0, Y - 2, [[0, geserHex(w, -10)], [1, geserHex(w, -60)]]), '#0f172a', 0.7)); clips.push(dekSt);
        o.push(L(B + 32, Y - 9.3, F - 16, Y - 9.3, '#18181b', 1.5));
      }
      /* sayap dalam (leg shield, plastik gelap) */
      o.push(P(D(['M', F - 15, Y - 8, 'L', F - 13, Y - 35, 'L', F - 18, Y - 34, 'C', F - 21, Y - 26, F - 21, Y - 16, F - 19, Y - 8, 'Z']), '#262a31', '#111', 0.6));
      /* sayap depan (apron) spesifik tiap keluarga */
      var apr = bulat ? D(['M', F - 17, Y - 3, 'L', F - 15, Y - 8, 'L', F - 13, Y - 33, 'C', F - 10, Y - 41, F + 1, Y - 41, F + 4, Y - 33, 'C', F + 7, Y - 26, F + 6, Y - 20, F + 3, Y - 17, 'C', F - 3, Y - 17, F - 8, Y - 14, F - 11, Y - 9, 'L', F - 14, Y - 3, 'Z'])
        : isPcx ? D(['M', F - 20, Y - 2, 'L', F - 18, Y - 8, 'L', F - 15, Y - 31, 'C', F - 10, Y - 37, F - 1, Y - 38, F + 5, Y - 33, 'C', F + 11, Y - 28, F + 14, Y - 22, F + 11, Y - 17, 'C', F + 3, Y - 17, F - 5, Y - 15, F - 10, Y - 8, 'L', F - 16, Y - 2, 'Z'])
        : isAdv ? D(['M', F - 19, Y - 3, 'L', F - 17, Y - 9, 'L', F - 15, Y - 35, 'C', F - 11, Y - 41, F - 2, Y - 42, F + 4, Y - 36, 'C', F + 10, Y - 31, F + 13, Y - 25, F + 11, Y - 20, 'C', F + 3, Y - 21, F - 5, Y - 17, F - 10, Y - 10, 'L', F - 15, Y - 3, 'Z'])
        : isAerox ? D(['M', F - 18, Y - 3, 'L', F - 16, Y - 9, 'L', F - 14, Y - 35, 'C', F - 10, Y - 40, F - 2, Y - 40, F + 3, Y - 35, 'C', F + 9, Y - 29, F + 12, Y - 23, F + 9, Y - 18, 'C', F + 2, Y - 19, F - 5, Y - 16, F - 9, Y - 9, 'L', F - 14, Y - 3, 'Z'])
        : mx ? D(['M', F - 19, Y - 2, 'L', F - 17, Y - 8, 'L', F - 15, Y - 32, 'C', F - 12, Y - 39, F - 4, Y - 41, F + 2, Y - 37, 'C', F + 8, Y - 31, F + 12, Y - 24, F + 10, Y - 18, 'C', F + 3, Y - 19, F - 5, Y - 16, F - 9, Y - 9, 'L', F - 15, Y - 2, 'Z'])
        : isVario ? D(['M', F - 17, Y - 3, 'L', F - 15, Y - 8, 'L', F - 13, Y - 35, 'C', F - 10, Y - 41, F - 1, Y - 40, F + 4, Y - 34, 'C', F + 9, Y - 28, F + 10, Y - 21, F + 6, Y - 17, 'C', F, Y - 18, F - 7, Y - 15, F - 11, Y - 9, 'L', F - 14, Y - 3, 'Z'])
        : D(['M', F - 16, Y - 3, 'L', F - 14, Y - 8, 'L', F - 12, Y - 33, 'C', F - 10, Y - 39, F - 3, Y - 39, F, Y - 35, 'C', F + 4, Y - 29, F + 6, Y - 23, F + 3, Y - 18, 'C', F - 2, Y - 18, F - 8, Y - 15, F - 11, Y - 9, 'L', F - 14, Y - 3, 'Z']);
      tutupOps(sp, apr, w, o); clips.push(apr);
      o.push(P(D(['M', F - 12, Y - 31, 'C', F - 9, Y - 37, F - 2, Y - 37, F + 1, Y - 32]), 'none', 'rgba(255,255,255,0.4)', 0.9));
      /* spakbor depan */
      var spakD = D(['M', F - R * 0.78, Y - R * 0.7, 'C', F - R * 0.5, Y - R * 1.22, F + R * 0.55, Y - R * 1.22, F + R * 0.92, Y - R * 0.62, 'L', F + R * 0.74, Y - R * 0.56, 'C', F + R * 0.4, Y - R * 1.02, F - R * 0.4, Y - R * 1.02, F - R * 0.62, Y - R * 0.62, 'Z']);
      o.push(P(spakD, cat(w), '#0f172a', 0.7)); clips.push(spakD);
      /* batok setang + setang + spion */
      o.push(L(F - 15, Y - 43, F - 23, Y - 45, '#18181b', 2.4));
      o.push(L(F - 18, Y - 43.5, F - 23, Y - 45, '#3f3f46', 1.2));
      o.push(P(sp.headCap ? sp.headCap : D(['M', F - 18, Y - 41, 'C', F - 16, Y - 47, F - 4, Y - 48, F - 1, Y - 43, 'L', F - 2, Y - 37, 'L', F - 16, Y - 37, 'Z']), cat(w), '#0f172a', 0.75));
      if (bulat) {
        o.push(L(F - 14, Y - 45, F - 17, Y - 53, '#9ca3af', 0.9));
        o.push(C(F - 17.5, Y - 54.5, 3, lg(0, Y - 58, 0, Y - 51, [[0, '#ffffff'], [1, '#64748b']]), '#334155', 0.5));
        o.push(C(F - 17.5, Y - 54.5, 1.9, 'rgba(148,163,184,0.6)'));
      } else {
        o.push(L(F - 4, Y - 46, F - 1, Y - 52, '#27272a', 0.9));
        o.push(P(D(['M', F - 4, Y - 52, 'C', F - 3, Y - 55, F + 4, Y - 55, F + 4, Y - 52, 'C', F + 3, Y - 50, F - 3, Y - 50, F - 4, Y - 52, 'Z']), '#111827', '#475569', 0.5));
      }
      /* jok berjahit */
      var seat = sp.seat;
      if (seat) {
        o.push(P(seat, lg(0, Y - 30, 0, Y - 18, [[0, geserHex(sp.seatCol || '#1c1c1e', 40)], [0.5, sp.seatCol || '#1c1c1e'], [1, geserHex(sp.seatCol || '#1c1c1e', -20)]]), '#0b0b0c', 0.7));
        o.push({ k: 'g', clip: seat, ops: [P(D(['M', B - 22, Y - 21, 'C', B - 2, Y - 25, B + 18, Y - 25, B + 32, Y - 19]), 'none', 'rgba(255,255,255,0.18)', 0.6)] });
      }
      /* lampu belakang */
      if (sp.tail && !sp.tailStyle) o.push({ k: 'r', x: sp.tail[0], y: sp.tail[1], w: sp.tail[2], h: sp.tail[3], f: '#ef4444' });
      /* visor */
      if (sp.visor) o.push(P(sp.visor, lg(0, 8, 0, 30, [[0, 'rgba(148,163,184,0.85)'], [1, 'rgba(15,23,42,0.78)']]), '#64748b', 0.7));
      /* P499: detail retro — rak krom, lampu belakang kapsul, hugger + plat, sein, kisi sayap depan, karet dek, list krom */
      if (bulat) {
        var tq = sp.tail || [B - 17, Y - 20, 5, 6], txq = tq[0], tyq = tq[1];
        o.push(P(D(['M', B + 6, Y - 29.5, 'L', txq + 1, tyq - 3.5, 'L', txq - 1, tyq - 1.5]), 'none', '#d4d4d8', 1.4));
        o.push(L(B + 2, Y - 30, B + 2, Y - 27, '#d4d4d8', 1));
        o.push(P(D(['M', txq + 3, tyq + 4, 'L', txq - 3, tyq + 5.5, 'L', txq - 7, tyq + 13, 'L', txq - 4.5, tyq + 14, 'L', txq - 1, tyq + 8, 'L', txq + 5, tyq + 7, 'Z']), '#15171b'));
        o.push(P(D(['M', txq - 11, tyq + 9, 'L', txq - 4, tyq + 10, 'L', txq - 5, tyq + 16, 'L', txq - 12, tyq + 15, 'Z']), '#0b0c0e', '#e5e7eb', 0.6));
        o.push(C(txq + 1, tyq + 5, 1.2, '#f59e0b', '#7c2d12', 0.3));
        for (var kk = 0; kk < 3; kk++) o.push(L(F - 5 + kk * 2.2, Y - 26 + kk * 0.4, F - 3.6 + kk * 2.2, Y - 21 + kk * 0.4, 'rgba(0,0,0,0.45)', 0.8));
        o.push(C(F + 3, Y - 26, 1.3, '#f59e0b', '#7c2d12', 0.3));
        for (var mm = 0; mm < 5; mm++) { var dx = B + 36 + mm * ((F - B - 52) / 5); o.push(L(dx, Y - 8.6, dx + 3, Y - 8.6, '#52525b', 0.6)); }
        if (!sp.chromeLis) o.push(P(D(['M', tB + 3, Y - 13, 'C', B + 6, Y - 14, B + 20, Y - 12, B + 30, Y - 9]), 'none', '#e2e8f0', 1));
      }
      /* aksen panel depan */
      if (sp.aksen) sp.aksenPath = D(['M', F - 10, Y - 33, 'L', F - 7, Y - 35, 'L', F - 1, Y - 22, 'L', F - 5, Y - 19, 'Z']);
    } else if (fam === 'bebek') {
      var E = sp.engine || [B + 30, Y - 14, 24, 13];
      o.push(L(B + 4, Y - 6, B + 12, Y - 22, '#3f3f46', 3));
      o.push(L(B + 5, Y - 8, B + 11, Y - 20, '#b91c1c', 1.5));
      o = o.concat(knalpotOps(sp, [E[0] + E[2] * 0.85, E[1] + E[3]]));
      o = o.concat(rodaOps(B, Y, R, rot, rimCol, false, 'drum'));
      o = o.concat(rodaOps(F, Y, R, rot, rimCol, false, 'disc', sp.caliper));
      /* lengan ayun + rantai */
      o.push(P(D(['M', E[0] + 2, E[1] + E[3] * 0.5, 'L', B, Y - 2.5, 'L', B, Y + 2.5, 'L', E[0] + 2, E[1] + E[3] * 0.75, 'Z']), '#27272a'));
      o.push(L(E[0] + 6, E[1] + E[3] * 0.45, B, Y - 4.5, '#52525b', 0.8));
      o = o.concat(mesinOps(E, true));
      o.push(L(F, Y, F - 10, Y - 38, '#27272a', 3.6));
      o.push(L(F - 0.6, Y - 3, F - 9.4, Y - 35, lg(F - 10, 0, F + 2, 0, KROM.map(function (c, i) { return [i / 2, c]; })), 2));
      /* bodi bebek: tutup bawah jok + rangka tulang punggung (underbone) + sayap kecil */
      var tBb = sp.tail ? sp.tail[0] + 2 : B - 18;
      var bbRear = D(['M', tBb - 3, Y - 23, 'C', B - 6, Y - 27, B + 20, Y - 25, B + 30, Y - 21, 'L', B + 31, Y - 13, 'C', B + 18, Y - 14, B, Y - 15, B - 10, Y - 17, 'L', tBb - 1, Y - 19, 'Z']);
      tutupOps(sp, bbRear, w, o); clips.push(bbRear);
      o.push(P(D(['M', F - 14, Y - 35, 'L', F - 10, Y - 42, 'C', F - 6, Y - 40, F - 5, Y - 34, F - 7, Y - 28, 'L', F - 13, Y - 17, 'C', F - 16, Y - 23, F - 16, Y - 30, F - 14, Y - 35, 'Z']), '#262a31', '#111', 0.6));
      var bbFront = D(['M', B + 26, Y - 22, 'C', B + 40, Y - 24, B + 52, Y - 29, F - 17, Y - 38, 'L', F - 12, Y - 42, 'L', F - 8, Y - 34, 'C', F - 20, Y - 25, B + 48, Y - 16, B + 31, Y - 13, 'Z']);
      tutupOps(sp, bbFront, w, o); clips.push(bbFront);
      o.push(P(D(['M', tBb + 4, Y - 20, 'C', B + 4, Y - 22, B + 20, Y - 20, B + 29, Y - 16]), 'none', 'rgba(255,255,255,0.35)', 0.8));
      if (sp.livery) o.push(P(D(['M', B + 30, Y - 20, 'C', B + 42, Y - 22, B + 54, Y - 27, F - 15, Y - 36]), 'none', sp.livery, 1.8, 0.92));
      var spakBb = D(['M', F - R * 0.78, Y - R * 0.7, 'C', F - R * 0.5, Y - R * 1.22, F + R * 0.55, Y - R * 1.22, F + R * 0.92, Y - R * 0.62, 'L', F + R * 0.74, Y - R * 0.56, 'C', F + R * 0.4, Y - R * 1.02, F - R * 0.4, Y - R * 1.02, F - R * 0.62, Y - R * 0.62, 'Z']);
      o.push(P(spakBb, cat(w), '#0f172a', 0.7)); clips.push(spakBb);
      o.push(L(F - 13, Y - 41, F - 21, Y - 43, '#18181b', 2.3));
      if (sp.headCap) o.push(P(sp.headCap, cat(w), '#0f172a', 0.75));
      if (sp.seat) o.push(P(sp.seat, lg(0, Y - 30, 0, Y - 18, [[0, '#4b4b50'], [0.5, sp.seatCol || '#1c1c1e'], [1, '#0b0b0c']]), '#0b0b0c', 0.7));
      if (sp.tail && !sp.tailStyle) o.push({ k: 'r', x: sp.tail[0], y: sp.tail[1], w: sp.tail[2], h: sp.tail[3], f: '#ef4444' });
      if (sp.mirror) { o.push(L(sp.mirror[0] + 4, sp.mirror[1] + 9, sp.mirror[0], sp.mirror[1], '#27272a', 1)); o.push(P(D(['M', sp.mirror[0] - 6, sp.mirror[1], 'C', sp.mirror[0] - 5, sp.mirror[1] - 3, sp.mirror[0] + 2, sp.mirror[1] - 3, sp.mirror[0] + 2, sp.mirror[1], 'C', sp.mirror[0] + 1, sp.mirror[1] + 2, sp.mirror[0] - 5, sp.mirror[1] + 2, sp.mirror[0] - 6, sp.mirror[1], 'Z']), '#111827', '#475569', 0.5)); }
    } else {
      /* motor sport / naked / trail / klasik / cruiser: rangka, mesin, lengan ayun, rantai, garpu ganda */
      var wire = sp.rim === 'spoke';
      var E2 = sp.engine || (sp.a === 'superbike' || sp.a === 'sport' ? [B + 30, Y - 20, 28, 17] : [B + 30, Y - 18, 26, 16]);
      var piv = [E2[0] + 1, E2[1] + E2[3] * 0.6];
      o.push(L(piv[0] - 4, piv[1] - 10, B + 12, Y - 24, '#3f3f46', 3.2));
      o.push(L(piv[0] - 5, piv[1] - 11, B + 13, Y - 22, sp.tabungShock ? '#eab308' : '#dc2626', 1.6));
      o = o.concat(knalpotOps(sp, [E2[0] + E2[2] * 0.85, E2[1] + E2[3]]));
      o = o.concat(rodaOps(B, Y, R, rot, rimCol, wire, 'disc', sp.caliper));
      o = o.concat(rodaOps(F, Y, R, rot, rimCol, wire, 'disc', sp.caliper || (sp.usdGold ? '#d4a843' : '#b91c1c')));
      /* gir belakang berbaut + rantai + penyetel rantai */
      o.push(C(B, Y, R * 0.4, 'none', '#71717a', 1.4));
      for (var gb = 0; gb < 5; gb++) { var ag = rot + gb * Math.PI * 0.4; o.push(C(B + Math.cos(ag) * R * 0.30, Y + Math.sin(ag) * R * 0.30, 0.5, '#cbd5e1')); }
      o.push(L(piv[0] + 3, piv[1] - 3, B, Y - R * 0.4, '#3f3f46', 0.9));
      o.push(L(piv[0] + 3, piv[1] + 3, B, Y + R * 0.4, '#3f3f46', 0.9));
      /* lengan ayun */
      o.push(P(D(['M', piv[0], piv[1] - 2.5, 'L', B, Y - 2.2, 'L', B, Y + 2.2, 'L', piv[0], piv[1] + 3, 'Z']), lg(0, piv[1] - 3, 0, piv[1] + 3, [[0, '#71717a'], [1, '#18181b']]), '#18181b', 0.5));
      /* rangka */
      var fr = sp.trellis || (sp.a === 'trail' ? '#e5e7eb' : '#27272a');
      o.push(L(piv[0], piv[1] - 4, F - 14, Y - 40, fr, 2.2));
      o.push(L(piv[0] + 2, piv[1], F - 16, Y - 34, fr, 1.6));
      o = o.concat(mesinOps(E2, sp.a !== 'superbike' && sp.a !== 'sport'));
      /* garpu teleskopik / USD + segel debu + selang rem */
      var fk = sp.fork || [F, Y, F - 12, Y - 34];
      o.push(L(fk[0], fk[1], fk[2], fk[3], '#18181b', 4.4));
      o.push(L(fk[0] - 0.8, fk[1] - 2, fk[2] + 0.6, fk[3] + 2, sp.usdGold ? lg(fk[2] - 2, 0, fk[2] + 3, 0, [[0, '#fde68a'], [0.5, '#d4a843'], [1, '#92400e']]) : lg(fk[2] - 2, 0, fk[2] + 3, 0, KROM.map(function (c, i) { return [i / 2, c]; })), 2.4));
      o.push(L((fk[0] + fk[2]) * 0.5 - 1.5, (fk[1] + fk[3]) * 0.5 - 0.5, (fk[0] + fk[2]) * 0.5 + 1.5, (fk[1] + fk[3]) * 0.5 + 0.5, '#0f172a', 1.8));
      o.push(P(D(['M', fk[2] + 1, fk[3] + 6, 'C', fk[0] - 2, fk[1] - 18, fk[0] + 2, fk[1] - 10, fk[0] + 4, fk[1] - 5]), 'none', '#111827', 0.75));
      tutupOps(sp, sp.body, w, o); if (sp.body) clips.push(sp.body);
      if (sp.trellis) o.push(P('M 60,44 L 84,38 L 96,49 L 70,51 Z', 'none', sp.trellis, 2));
      if (sp.livery) o.push(L(42, 44, 108, 41, sp.livery, 2.4));
      if (sp.livery2) o.push(L(48, 47.5, 104, 45, sp.livery2, 2));
      if (sp.headCap) o.push(P(sp.headCap, cat(w), '#0f172a', 0.75));
      if (sp.seat) o.push(P(sp.seat, lg(0, Y - 34, 0, Y - 18, [[0, '#4b4b50'], [0.5, sp.seatCol || '#1c1c1e'], [1, '#0b0b0c']]), '#0b0b0c', 0.7));
      if (sp.visor) o.push(P(sp.visor, lg(0, 18, 0, 38, [[0, 'rgba(148,163,184,0.85)'], [1, 'rgba(15,23,42,0.8)']]), '#64748b', 0.7));
      if (sp.fender) { o.push(P(sp.fender, cat(w), '#0f172a', 0.7)); clips.push(sp.fender); }
      if (sp.winglet) o.push({ k: 'r', x: sp.winglet[0], y: sp.winglet[1], w: sp.winglet[2], h: sp.winglet[3], f: '#0f172a' });
      o.push(L(F - 14, Y - 40, F - 22, Y - 41, '#18181b', 2.2));
      if (sp.mirror) { o.push(L(sp.mirror[0] + 4, sp.mirror[1] + 9, sp.mirror[0], sp.mirror[1], '#27272a', 1)); o.push(P(D(['M', sp.mirror[0] - 6, sp.mirror[1], 'C', sp.mirror[0] - 5, sp.mirror[1] - 3, sp.mirror[0] + 2, sp.mirror[1] - 3, sp.mirror[0] + 2, sp.mirror[1], 'C', sp.mirror[0] + 1, sp.mirror[1] + 2, sp.mirror[0] - 5, sp.mirror[1] + 2, sp.mirror[0] - 6, sp.mirror[1], 'Z']), '#111827', '#475569', 0.5)); }
      if (sp.tail && !sp.tailStyle) o.push({ k: 'r', x: sp.tail[0], y: sp.tail[1], w: sp.tail[2], h: sp.tail[3], f: '#ef4444' });
    }
    if (sp.roundHead) {
      o.push(C(sp.roundHead[0], sp.roundHead[1], sp.roundHead[2] + 1.2, KROM[1], '#475569', 0.6));
      o.push(C(sp.roundHead[0], sp.roundHead[1], sp.roundHead[2], rg(sp.roundHead[0] + 1, sp.roundHead[1] - 1, sp.roundHead[2], [[0, '#ffffff'], [0.5, '#fef9c3'], [1, '#eab308']])));
    }
    if (sp.head && !sp.headStyle) o.push({ k: 'r', x: sp.head[0], y: sp.head[1], w: sp.head[2], h: sp.head[3], f: '#e0f2fe' });
    if (sp.drl) o.push(P(sp.drl, 'none', '#e0f2fe', 1.8));
    ciriMotor(sp).forEach(function (s) {
      if (s.k === 'p') o.push(P(s.d, s.f, s.w ? s.s : 'none', s.w, s.a));
      else if (s.k === 'c') o.push(C(s.x, s.y, s.r, s.f, s.s, s.w));
      else if (s.k === 'r') o.push({ k: 'r', x: s.x, y: s.y, w: s.w, h: s.h, f: s.f, s: s.s, sw: s.sw });
    });
    if (!MOTOR_BARU) o = o.concat(polesMotor(sp, w, fam, bulat));
    o._mudClips = clips;
    return o;
  }
  /* P502: poles kualitas motor tanpa mengubah bentuk: lensa LED, lampu belakang LED, jok berjahit, plat nomor + hugger, kilau spion */
  function polesMotor(sp, w, fam, bulat) {
    var o = [], h = sp.head, t = sp.tail;
    if (h && !sp.roundHead && sp.headStyle !== 'bulat') {
      o.push(L(h[0] + 0.6, h[1] + h[3] * 0.35, h[0] + h[2] + 0.6, h[1] + h[3] * 0.1, '#ffffff', 0.9));
      o.push(C(h[0] + h[2] * 0.7, h[1] + h[3] * 0.6, Math.max(0.85, h[3] * 0.24), rg(h[0] + h[2] * 0.7, h[1] + h[3] * 0.5, 1.4, [[0, '#ffffff'], [0.6, '#bae6fd'], [1, '#38bdf8']])));
      o.push(C(h[0] + 1.2, h[1] + h[3] * 0.65, 0.85, '#f59e0b', '#7c2d12', 0.25));
    }
    if (sp.roundHead) { var rh = sp.roundHead; o.push(C(rh[0], rh[1], rh[2] + 1.2, 'none', 'rgba(255,255,255,0.7)', 0.5)); o.push(C(rh[0] - rh[2] * 0.35, rh[1] - rh[2] * 0.35, rh[2] * 0.25, 'rgba(255,255,255,0.9)')); }
    if (t) {
      o.push(L(t[0] - 1.5, t[1] + 1.2, t[0] + t[2], t[1] + 1, '#fee2e2', 0.75));
      o.push(L(t[0] - 0.8, t[1] + 2.4, t[0] + t[2] * 0.7, t[1] + 2.3, '#f8fafc', 0.5));
      if (!bulat) {
        var tx = t[0], ty = t[1];
        o.push(P(D(['M', tx + 4, ty + 4, 'L', tx - 1, ty + 5.5, 'L', tx - 5, ty + 13, 'L', tx - 2.6, ty + 14, 'L', tx + 1, ty + 8, 'L', tx + 6, ty + 7, 'Z']), '#15171b'));
        o.push(P(D(['M', tx - 9, ty + 9.5, 'L', tx - 2.5, ty + 10.5, 'L', tx - 3.4, ty + 16, 'L', tx - 10, ty + 15, 'Z']), '#0b0c0e', '#e5e7eb', 0.6));
        o.push(L(tx - 8, ty + 12.6, tx - 4, ty + 13.2, 'rgba(229,231,235,0.7)', 0.5));
        o.push(C(tx + 2, ty + 5.4, 1.1, '#f59e0b', '#7c2d12', 0.3));
      }
    }
    /* kilap tepi clearcoat halus di panel bercat (tanpa outline stiker warna yang menutupi decal asli merek) */
    _panelCat.forEach(function (d) { o.push({ k: 'g', clip: d, ops: [P(d, 'none', 'rgba(255,255,255,0.34)', 0.55)] }); });
    /* jok: list pinggir, jahitan putus-putus, sambungan jok boncenger, tekstur */
    if (sp.seat) {
      var ns = angkaPath(sp.seat), sxs = [], sys = [];
      for (var q = 0; q + 1 < ns.length; q += 2) { sxs.push(ns[q]); sys.push(ns[q + 1]); }
      var a0 = Math.min.apply(null, sxs), a1 = Math.max.apply(null, sxs), yt = Math.min.apply(null, sys), yb2 = Math.max.apply(null, sys);
      var jh = [P(sp.seat, 'none', 'rgba(255,255,255,0.22)', 0.9)];
      for (var dj = 0; dj < 16; dj++) { var xx = a0 + 2 + dj * (a1 - a0 - 4) / 16; jh.push(L(xx, yt + 2.4 + (yb2 - yt) * 0.12, xx + (a1 - a0) / 40, yt + 2.4 + (yb2 - yt) * 0.12, 'rgba(255,255,255,0.45)', 0.35)); }
      jh.push(L(a0 + (a1 - a0) * 0.45, yt, a0 + (a1 - a0) * 0.47, yb2, 'rgba(0,0,0,0.45)', 0.6));
      for (var tk = 0; tk < 5; tk++) jh.push(L(a0 + (a1 - a0) * (0.55 + tk * 0.08), yt + 1.5, a0 + (a1 - a0) * (0.55 + tk * 0.08) - 1, yb2 - 1, 'rgba(255,255,255,0.06)', 0.8));
      o.push({ k: 'g', clip: sp.seat, ops: jh });
    }
    if (sp.mirror && fam !== 'step' && fam !== 'maxi') o.push(L(sp.mirror[0] - 4, sp.mirror[1] - 0.8, sp.mirror[0] + 1, sp.mirror[1] - 1.6, 'rgba(148,163,184,0.85)', 0.6));
    detailMerekMotor(sp, w, fam, bulat, o);
    return o;
  }
  /* P504: DETAIL MEREK ASLI MOTOR — identitas khas setiap merek & model (winglet, insang fairing, dasi Vespa, paruh GS, keranjang sepeda listrik, motif MAX/X, HRC/KRT/M-Sport) */
  function detailMerekMotor(sp, w, fam, bulat, o) {
    var id = String(sp.bid || ''), B = sp.wb, F = sp.wf, Y = sp.wy, R = sp.wr;
    /* 1. DUCATI (Panigale V4 / Monster 821 / Scrambler 800) */
    if (id === 'panigalev4') {
      o.push(P(D(['M', 114, 38, 'L', 129, 36, 'L', 127, 40.5, 'L', 114, 41.5, 'Z']), '#0f172a', '#64748b', 0.45));
      o.push(P(D(['M', 116, 42.5, 'L', 128, 41, 'L', 126, 44, 'L', 116, 44.8, 'Z']), '#0f172a', '#64748b', 0.4));
      /* Insang hiu fairing Panigale + underbelly exhaust + single-sided swingarm hub */
      o.push(L(98, 44, 108, 42, '#090b0f', 2.0));
      o.push(L(96, 48, 106, 46, '#090b0f', 1.8));
      o.push(P(D(['M', 68, 59, 'L', 86, 59, 'L', 84, 63, 'L', 66, 62.5, 'Z']), '#94a3b8', '#334155', 0.4));
      o.push(C(B, Y, 3.2, '#d4d4d8', '#334155', 0.5));
      return;
    }
    if (id === 'monster821') {
      o.push(P('M 64,45 L 86,36 L 98,48 L 72,51 Z', 'none', '#dc2626', 2.4));
      o.push(L(28, 52, 56, 58, '#cbd5e1', 2.4));
      o.push(L(26, 55.5, 54, 60.5, '#94a3b8', 2.4));
      return;
    }
    if (id === 'scrambler800') {
      o.push(P(D(['M', 74, 32, 'C', 82, 30, 92, 31, 96, 36, 'L', 94, 42, 'C', 86, 42, 78, 41, 74, 38, 'Z']), '#e2e8f0', '#64748b', 0.45));
      if (sp.roundHead) {
        var sr = sp.roundHead;
        o.push(L(sr[0] - 3, sr[1] - 3, sr[0] + 3, sr[1] + 3, '#18181b', 0.9));
        o.push(L(sr[0] - 3, sr[1] + 3, sr[0] + 3, sr[1] - 3, '#18181b', 0.9));
      }
      return;
    }
    /* 2. KAWASAKI (H2 / ZX-10R / ZX-6R / ZX-4RR / ZX-25R / Ninja 250 / W175 / Z900RS) */
    if (id === 'h2') {
      o.push(P('M 60,44 L 84,36 L 98,48 L 70,51 Z', 'none', '#22c55e', 2.5));
      o.push(P(D(['M', 110, 27, 'L', 124, 24, 'L', 123, 27, 'L', 111, 29.5, 'Z']), '#0f172a', '#22c55e', 0.45));
      o.push(P(D(['M', 115, 39, 'L', 127, 38, 'L', 125, 42, 'L', 114, 42, 'Z']), '#18181b', '#22c55e', 0.5));
      return;
    }
    if (id.indexOf('zx') === 0 || id.indexOf('ninja') === 0) {
      /* KRT grafis hijau-putih-hitam + Ram-Air duct + kisi fairing samping */
      o.push(P(D(['M', 76, 40, 'L', 110, 36, 'L', 106, 42, 'L', 74, 45, 'Z']), '#f8fafc', 'none', 0, 0.88));
      o.push(P(D(['M', 74, 46, 'L', 104, 43, 'L', 101, 47, 'L', 72, 49.5, 'Z']), '#111827', 'none', 0, 0.88));
      o.push(P(D(['M', 123, 35.5, 'L', 131, 37, 'L', 129, 40, 'L', 122, 38.5, 'Z']), '#0b0c0e', '#94a3b8', 0.35));
      o.push(L(98, 49, 108, 47, '#0f172a', 1.6));
      return;
    }
    if (id === 'w175' || id === 'w175cafe' || id === 'z900rs') {
      o.push(P(D(['M', 74, 34, 'C', 80, 32, 88, 33, 92, 38, 'L', 89, 42, 'C', 83, 42, 76, 40, 74, 38, 'Z']), '#18181b', '#52525b', 0.35));
      if (id === 'w175cafe') o.push(P(D(['M', 105, 22, 'C', 111, 21, 117, 25, 117, 32, 'L', 111, 32, 'C', 111, 27, 108, 25, 104, 25, 'Z']), w, '#18181b', 0.55));
      if (id === 'z900rs') o.push(L(68, 35, 99, 34, '#f59e0b', 2.0));
      return;
    }
    /* 3. BMW MOTORRAD (S1000RR / R1250GS / G310R) */
    if (id === 's1000rr') {
      o.push(L(76, 40, 112, 36, '#38bdf8', 2.2));
      o.push(L(75, 42.6, 111, 38.6, '#1d4ed8', 2.0));
      o.push(L(74, 45.2, 110, 41.2, '#dc2626', 2.0));
      o.push(L(96, 47, 106, 44, '#0f172a', 1.6));
      o.push(L(94, 50, 104, 47, '#0f172a', 1.6));
      o.push(C(90, 38, 2.2, '#f8fafc', '#1d4ed8', 0.8));
      return;
    }
    if (id === 'r1250gs') {
      /* Paruh depan GS ikonik, mesin Boxer menonjol, crash bar, boks pannier aluminium */
      o.push(P(D(['M', 108, 33, 'L', 132, 35, 'L', 129, 38, 'L', 106, 37, 'Z']), w, '#1e293b', 0.55));
      o.push(P(D(['M', 74, 50, 'L', 90, 50, 'L', 90, 58, 'L', 74, 58, 'Z']), '#cbd5e1', '#334155', 0.55));
      o.push(P('M 70,48 L 93,48 L 93,60 L 70,60 Z', 'none', '#e2e8f0', 1.1));
      o.push(P(D(['M', 14, 34, 'L', 34, 34, 'L', 34, 50, 'L', 14, 50, 'Z']), lg(14, 34, 34, 50, [[0, '#f1f5f9'], [1, '#94a3b8']]), '#334155', 0.6));
      o.push(P(D(['M', 102, 23, 'L', 110, 9, 'L', 114, 11, 'L', 106, 25, 'Z']), 'rgba(203,213,225,0.65)', '#475569', 0.5));
      return;
    }
    /* 4. HONDA SPORT, TOURING, ADVENTURE, CRUISER & KLASIK */
    if (id === 'cbr1000' || id === 'cbr250sp' || id === 'cbr250' || id === 'cbr150' || id === 'cbr650r' || id === 'cbr500r') {
      o.push(P(D(['M', 74, 41, 'L', 112, 37, 'L', 108, 42, 'L', 72, 45, 'Z']), '#f8fafc', 'none', 0, 0.85));
      if (id === 'cbr1000' || id === 'cbr250sp') o.push(P(D(['M', 72, 46, 'L', 106, 43, 'L', 103, 47, 'L', 70, 50, 'Z']), '#1d4ed8', 'none', 0, 0.9));
      if (id === 'cbr250' || id === 'cbr250sp') o.push(L(20, 49, 54, 56, '#cbd5e1', 2.4));
      return;
    }
    if (id === 'africatwin20' || id === 'versysx250') {
      o.push(P(D(['M', 102, 24, 'L', 110, 9, 'L', 114, 11, 'L', 106, 26, 'Z']), 'rgba(203,213,225,0.62)', '#475569', 0.5));
      o.push(P(D(['M', 66, 61, 'L', 94, 61, 'L', 98, 55, 'L', 92, 57, 'L', 68, 57, 'Z']), '#cbd5e1', '#475569', 0.45));
      o.push(P(D(['M', 98, 17, 'L', 106, 17, 'L', 107, 21, 'L', 99, 21, 'Z']), '#f8fafc', '#334155', 0.4));
      return;
    }
    if (id === 'goldwing19') {
      /* Full touring fairing, tall windscreen, saddlebag + rear passenger top-box backrest */
      o.push(P(D(['M', 98, 28, 'L', 108, 10, 'L', 114, 13, 'L', 105, 31, 'Z']), 'rgba(203,213,225,0.65)', '#64748b', 0.5));
      o.push(P(D(['M', 16, 40, 'L', 44, 42, 'L', 42, 56, 'L', 16, 54, 'Z']), cat(w), '#1e293b', 0.6));
      o.push(P(D(['M', 14, 28, 'L', 34, 28, 'L', 36, 41, 'L', 14, 41, 'Z']), cat(w), '#1e293b', 0.6));
      o.push(L(18, 46, 42, 47, '#e2c87d', 1.1));
      return;
    }
    if (id === 'harleysport') {
      /* V-Twin bersirip krom + pushrod + knalpot slash-cut kembar + garis tangki oranye */
      o.push(L(68, 47, 74, 58, '#e2e8f0', 1.3));
      o.push(L(84, 47, 78, 58, '#e2e8f0', 1.3));
      o.push(L(22, 51, 78, 54, '#e2e8f0', 2.8));
      o.push(L(26, 55.5, 82, 58, '#cbd5e1', 2.8));
      o.push(L(64, 38, 96, 37, '#f97316', 2.2));
      return;
    }
    if (id === 'rebel500') {
      o.push(P('M 56,48 L 86,38 L 96,50 L 66,54 Z', 'none', '#18181b', 2.2));
      return;
    }
    if (id === 'supercub125') {
      o.push(P(D(['M', F - 16, Y - 35, 'L', F - 6, Y - 36, 'L', F - 10, Y - 14, 'L', F - 18, Y - 15, 'Z']), '#f8fafc', '#94a3b8', 0.5));
      return;
    }
    if (id === 'monkey125') {
      o.push(L(34, 45, 76, 46, '#e2e8f0', 3.4));
      for (var mk = 0; mk < 4; mk++) o.push(C(44 + mk * 6, 45.5, 0.7, '#334155'));
      return;
    }
    /* 5. YAMAHA (R1M / R15 / R25 / MT / XSR155 / NMAX / XMAX / TMAX / AEROX / RX-KING) */
    if (id === 'r1m' || id === 'r15m' || id === 'r15' || id === 'r25') {
      o.push(P(D(['M', 72, 31, 'C', 82, 28, 94, 29, 102, 34, 'L', 98, 41, 'L', 70, 41, 'Z']), id === 'r1m' || id === 'r15m' ? '#e2e8f0' : '#1d4ed8', '#334155', 0.4));
      o.push(P(D(['M', 122, 36, 'L', 130, 38, 'L', 128, 41, 'L', 121, 39, 'Z']), '#0b0c0e', '#38bdf8', 0.45));
      return;
    }
    if (id === 'xsr155') {
      o.push(P(D(['M', 54, 42, 'L', 66, 42, 'L', 64, 48, 'L', 52, 48, 'Z']), '#cbd5e1', '#475569', 0.4));
      for (var xs = 0; xs < 3; xs++) o.push(C(56 + xs * 3.2, 45, 0.9, '#1e293b'));
      return;
    }
    if (id === 'rxking' || id === 'rxking135') {
      o.push(P(D(['M', 66, 31, 'L', 100, 31, 'L', 99, 41, 'L', 67, 41, 'Z']), cat(w), '#18181b', 0.6));
      o.push(L(70, 36, 96, 36, id === 'rxking135' ? '#18181b' : '#ef4444', 2.0));
      o.push(L(16, 58, 72, 62, '#e2e8f0', 3.4));
      return;
    }
    if (id.indexOf('nmax') === 0 || id === 'xmax250' || id === 'tmaxdx') {
      /* Motif boomerang MAX khas Yamaha */
      o.push(P(D(['M', B + 36, Y - 4, 'C', B + 44, Y - 18, B + 54, Y - 22, B + 64, Y - 14, 'C', B + 56, Y - 15, B + 48, Y - 12, B + 42, Y - 4, 'Z']), '#cbd5e1', '#475569', 0.45));
      return;
    }
    if (id === 'aerox' || id === 'aeroxalpha') {
      /* Motif huruf X khas Aerox */
      o.push(L(B + 32, Y - 20, B + 56, Y - 6, sp.livery || '#38bdf8', 2.2));
      o.push(L(B + 34, Y - 7, B + 54, Y - 21, '#e2e8f0', 1.6));
      return;
    }
    if (id.indexOf('pcx') === 0 || id === 'forza250') {
      o.push(L(B + 26, Y - 14, F - 8, Y - 22, '#e2e8f0', 1.4));
      if (id === 'forza250') o.push(P(D(['M', F - 12, Y - 36, 'L', F - 2, Y - 54, 'L', F + 3, Y - 52, 'L', F - 6, Y - 34, 'Z']), 'rgba(203,213,225,0.68)', '#64748b', 0.5));
      return;
    }
    /* 6. TRAIL & MOTOCROSS (CRF / KLX / WR155 / D-Tracker): handguard + nomor start + rally screen CRF250 */
    if (sp.a === 'trail') {
      o.push(P(D(['M', 95, 16, 'L', 104, 16, 'L', 105, 20, 'L', 96, 20, 'Z']), '#f8fafc', '#334155', 0.4));
      o.push(P(D(['M', 48, 36, 'L', 64, 37, 'L', 62, 44, 'L', 46, 43, 'Z']), '#f8fafc', '#475569', 0.4));
      if (id === 'crf250rally') o.push(P(D(['M', 102, 23, 'L', 110, 9, 'L', 114, 11, 'L', 106, 25, 'Z']), 'rgba(203,213,225,0.7)', '#475569', 0.5));
      return;
    }
    /* 7. VESPA (LX / Primavera / Sprint / GTS / 946): dasi krom depan + pegas trailing link merah/perak */
    if (sp.a === 'vespa' || sp.a === 'vespa946') {
      o.push(P(D(['M', F + 1, Y - 33, 'L', F + 5, Y - 33, 'L', F + 4.5, Y - 20, 'L', F + 1.5, Y - 20, 'Z']), '#e2e8f0', '#64748b', 0.4));
      o.push(L(F - 2, Y - 3, F - 5, Y - 13, '#ef4444', 1.8));
      return;
    }
    /* 8. SEPEDA LISTRIK (DF7 / Selis / Groza): keranjang depan + pedal kayuh */
    if (id.indexOf('sepedalistrik_') === 0) {
      o.push(P(D(['M', F - 4, Y - 36, 'L', F + 10, Y - 36, 'L', F + 8, Y - 25, 'L', F - 3, Y - 25, 'Z']), 'rgba(30,41,59,0.55)', '#94a3b8', 0.7));
      o.push(L(F - 1, Y - 31, F + 8.5, Y - 31, '#cbd5e1', 0.5));
      o.push(C(B + 32, Y - 3, 2.2, '#334155', '#cbd5e1', 0.5));
      o.push(L(B + 32, Y - 3, B + 36, Y + 4, '#94a3b8', 1.1));
      o.push(L(B + 34, Y + 4, B + 39, Y + 4, '#18181b', 1.8));
      return;
    }
    /* 9. MOTOR LISTRIK MODERN (Alva / Polytron / Gesits / EM1 / Icon / Volta / United): garis neon EV */
    if (sp.ev) {
      o.push(L(B + 16, Y - 15, F - 18, Y - 18, '#38bdf8', 1.2));
      o.push(C(B, Y, R * 0.36, 'none', '#22c55e', 0.7));
    }
  }

  /* ---- pelukis daftar bentuk ---- */
  function warnaCanvas(cx, f) {
    if (!f || typeof f === 'string') return f;
    var gr = f.g === 'l' ? cx.createLinearGradient(f.x1, f.y1, f.x2, f.y2) : cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
    f.st.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
    return gr;
  }
  function lukisCanvas(cx, ops) {
    ops.forEach(function (s) {
      if (s.k === 'g') { cx.save(); parsePath(cx, s.clip); cx.clip(); lukisCanvas(cx, s.ops); cx.restore(); return; }
      cx.globalAlpha = s.a || 1;
      if (s.k === 'p') { parsePath(cx, s.d); if (s.f && s.f !== 'none') { cx.fillStyle = warnaCanvas(cx, s.f); cx.fill(); } if (s.w) { cx.strokeStyle = warnaCanvas(cx, s.s); cx.lineWidth = s.w; cx.lineJoin = 'round'; cx.lineCap = 'round'; cx.stroke(); } }
      else if (s.k === 'c') { cx.beginPath(); cx.arc(s.x, s.y, Math.max(0.1, s.r), 0, Math.PI * 2); if (s.f && s.f !== 'none') { cx.fillStyle = warnaCanvas(cx, s.f); cx.fill(); } if (s.w) { cx.strokeStyle = warnaCanvas(cx, s.s); cx.lineWidth = s.w; cx.stroke(); } }
      else if (s.k === 'l') { cx.strokeStyle = warnaCanvas(cx, s.s); cx.lineWidth = s.w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(s.x1, s.y1); cx.lineTo(s.x2, s.y2); cx.stroke(); }
      else if (s.k === 'r') { cx.fillStyle = warnaCanvas(cx, s.f); cx.fillRect(s.x, s.y, s.w, s.h); if (s.sw) { cx.strokeStyle = s.s; cx.lineWidth = s.sw; cx.strokeRect(s.x, s.y, s.w, s.h); } }
      cx.globalAlpha = 1;
    });
  }
  function lukisSvg(ops, uid) {
    var defs = '', n = 0, body = '';
    function war(f) {
      if (!f || typeof f === 'string') return f || 'none';
      var id = uid + 'g' + (n++);
      var st = f.st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join('');
      defs += f.g === 'l' ? '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + n1(f.x1) + '" y1="' + n1(f.y1) + '" x2="' + n1(f.x2) + '" y2="' + n1(f.y2) + '">' + st + '</linearGradient>'
        : '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="' + n1(f.x) + '" cy="' + n1(f.y) + '" r="' + n1(f.r) + '">' + st + '</radialGradient>';
      return 'url(#' + id + ')';
    }
    function satu(s) {
      var a = s.a ? ' opacity="' + s.a + '"' : '';
      if (s.k === 'g') { var id = uid + 'c' + (n++); defs += '<clipPath id="' + id + '"><path d="' + s.clip + '"/></clipPath>'; return '<g clip-path="url(#' + id + ')">' + s.ops.map(satu).join('') + '</g>'; }
      if (s.k === 'p') return '<path d="' + s.d + '" fill="' + war(s.f) + '"' + (s.w ? ' stroke="' + war(s.s) + '" stroke-width="' + s.w + '" stroke-linejoin="round" stroke-linecap="round"' : '') + a + '/>';
      if (s.k === 'c') return '<circle cx="' + n1(s.x) + '" cy="' + n1(s.y) + '" r="' + n1(Math.max(0.1, s.r)) + '" fill="' + war(s.f) + '"' + (s.w ? ' stroke="' + war(s.s) + '" stroke-width="' + n1(s.w) + '"' : '') + a + '/>';
      if (s.k === 'l') return '<line x1="' + n1(s.x1) + '" y1="' + n1(s.y1) + '" x2="' + n1(s.x2) + '" y2="' + n1(s.y2) + '" stroke="' + war(s.s) + '" stroke-width="' + s.w + '" stroke-linecap="round"' + a + '/>';
      if (s.k === 'r') return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="1" fill="' + war(s.f) + '"' + (s.sw ? ' stroke="' + s.s + '" stroke-width="' + s.sw + '"' : '') + a + '/>';
      return '';
    }
    body = ops.map(satu).join('');
    return '<defs>' + defs + '</defs>' + body;
  }

  /* P869: Sprite foto-realistis motor (.webp transparan, hadap kanan, koordinat 0..150 x 0..86, dasar ban y = 80.0) */
  var SPRITE_MOTOR = {
    rxking:     { src: 'img/motor/rxking.webp?v=1',     dx: 14, dy: 3.4, dw: 122, dh: 76.6, wb: 38.6, wf: 117.1, wy: 62.2, wr: 17.8 },
    rxking135:  { src: 'img/motor/rxking135.webp?v=1',  dx: 14, dy: 3.1, dw: 122, dh: 76.9, wb: 39.1, wf: 117.0, wy: 62.2, wr: 17.8 },
    f1zr:       { src: 'img/motor/f1zr.webp?v=1',       dx: 16, dy: 5.1, dw: 118, dh: 74.9, wb: 39.8, wf: 116.3, wy: 63.1, wr: 16.9 },
    satria120:  { src: 'img/motor/satria120.webp?v=1',  dx: 16, dy: 5.4, dw: 118, dh: 74.6, wb: 38.3, wf: 116.4, wy: 63.1, wr: 16.9 },
    ninja150rr: { src: 'img/motor/ninja150rr.webp?v=1', dx: 13, dy: 6.4, dw: 124, dh: 73.6, wb: 34.5, wf: 117.9, wy: 63.4, wr: 16.6 }
  };
  var _sprMtrImgCache = {};
  var _sprMtrTintCache = {}, _sprMtrTintKeys = [];
  function ambilSpriteMotorImg(id) {
    var m = SPRITE_MOTOR[id];
    if (!m || typeof Image === 'undefined') return null;
    if (!_sprMtrImgCache[id]) {
      var im = new Image();
      im._retried = 0;
      im.onerror = function () {
        if (im._retried < 2) {
          im._retried++;
          var base = String(m.src || '').split('?')[0];
          setTimeout(function () { im.src = base + (im._retried === 1 ? '' : ('?r=' + Date.now())); }, 350 * im._retried);
        } else {
          delete _sprMtrImgCache[id];
        }
      };
      im.src = m.src;
      _sprMtrImgCache[id] = im;
    }
    return _sprMtrImgCache[id];
  }
  function lukisKotorPadaSpriteMotor(gT, sw, sh, sprM, kotorLv, jenisKotor, lunturHujan) {
    var lv = Math.max(0, Math.min(10, Math.round(kotorLv || 0)));
    if (lv <= 0 || !sprM) return;
    var luntur = Math.max(0, Math.min(1, Number(lunturHujan) || 0));
    var fullLumpur = lv >= 10;
    var jenis = jenisKotor || (fullLumpur ? 'lumpur' : 'debu');
    var isLumpur = fullLumpur || jenis === 'lumpur';
    var isHujan = jenis === 'hujan' && !isLumpur;
    var cDark = isLumpur ? (luntur > 0.3 ? '#291407' : '#361b09') : isHujan ? '#2c2722' : '#7a6c59';
    var cMid  = isLumpur ? (luntur > 0.3 ? '#4a260d' : '#5e3415') : isHujan ? '#4a433a' : '#9c8d77';
    var cDry  = isLumpur ? (luntur > 0.3 ? '#6d411c' : '#8a5b2e') : isHujan ? '#6b6256' : '#b8aa93';
    var wbX = ((sprM.wb - sprM.dx) / Math.max(1, sprM.dw)) * sw;
    var wfX = ((sprM.wf - sprM.dx) / Math.max(1, sprM.dw)) * sw;
    var wyY = ((sprM.wy - sprM.dy) / Math.max(1, sprM.dh)) * sh;
    var wrR = (sprM.wr / Math.max(1, sprM.dw)) * sw;
    var seed = Math.round(wbX * 7 + wfX * 3 + sw);
    function pr(n) { var x = Math.sin(seed + n * 12.9898) * 43758.5453; return x - Math.floor(x); }

    gT.save();
    gT.globalCompositeOperation = 'source-atop';
    var tinggiAsli = fullLumpur ? 0.62 : isLumpur ? Math.min(0.42, 0.18 + lv * 0.026) : Math.min(0.36, 0.12 + lv * 0.026);
    var tinggiFrac = luntur > 0 ? Math.max(0.24, tinggiAsli * (1 - luntur * 0.38)) : tinggiAsli;
    var bandH = sh * tinggiFrac;
    var grLow = gT.createLinearGradient(0, sh, 0, sh - bandH);
    grLow.addColorStop(0, cDark);
    grLow.addColorStop(0.52, cMid);
    grLow.addColorStop(0.86, cDry);
    grLow.addColorStop(1, 'rgba(94,52,22,0)');
    var alphaBase = fullLumpur ? 0.86 : isLumpur ? Math.min(0.74, 0.22 + lv * 0.055) : isHujan ? Math.min(0.58, 0.14 + lv * 0.048) : Math.min(0.52, 0.10 + lv * 0.045);
    gT.globalAlpha = luntur > 0 ? Math.max(isLumpur ? 0.48 : 0.30, alphaBase * (1 - luntur * 0.16)) : alphaBase;
    gT.fillStyle = grLow;
    gT.fillRect(0, sh - bandH, sw, bandH);

    [wbX, wfX].forEach(function (wx, wi) {
      var nSp = Math.max(6, Math.round((fullLumpur ? 36 : isLumpur ? (10 + lv * 2) : (6 + lv)) * (1 - luntur * 0.5)));
      for (var s = 0; s < nSp; s++) {
        var r1 = pr(wi * 113 + s * 5 + 1), r2 = pr(wi * 113 + s * 5 + 2), r3 = pr(wi * 113 + s * 5 + 3);
        var dist = wrR * (0.72 + r1 * (fullLumpur ? 1.55 : 0.95));
        var ang = Math.PI + (r2 * (fullLumpur ? 0.72 : 0.38) - 0.14);
        var sx = wx - Math.cos(ang - Math.PI) * dist;
        var sy = wyY - Math.sin(ang - Math.PI) * dist * (fullLumpur ? 0.65 : 0.36) + (r3 - 0.45) * sh * 0.04;
        var rx = 0.7 + r3 * (fullLumpur ? 1.8 : 1.1);
        var ry = rx * (0.45 + r2 * 0.35);
        gT.globalAlpha = (isLumpur ? Math.min(0.78, 0.28 + lv * 0.048) : 0.28) * (0.5 + r1 * 0.5);
        gT.fillStyle = s % 3 === 0 ? cDark : s % 3 === 1 ? cMid : cDry;
        gT.beginPath(); gT.ellipse(sx, sy, rx, ry, -0.22 - r2 * 0.28, 0, Math.PI * 2); gT.fill();
      }
    });
    gT.restore();
  }
  function warnaiBodiSpriteMotor(gT, sw, sh, sprM, hexWarna) {
    var sH = String(hexWarna || '').replace('#', '').trim();
    if (sH.length === 3) sH = sH[0] + sH[0] + sH[1] + sH[1] + sH[2] + sH[2];
    if (sH.length !== 6) return;
    var tr = parseInt(sH.substr(0, 2), 16), tg = parseInt(sH.substr(2, 2), 16), tb = parseInt(sH.substr(4, 2), 16);
    if (isNaN(tr) || isNaN(tg) || isNaN(tb)) return;
    var imData;
    try { imData = gT.getImageData(0, 0, sw, sh); } catch (e) { return; }
    var d = imData.data;
    var wbX = sprM ? ((sprM.wb - sprM.dx) / Math.max(1, sprM.dw)) * sw : sw * 0.22;
    var wfX = sprM ? ((sprM.wf - sprM.dx) / Math.max(1, sprM.dw)) * sw : sw * 0.80;
    var wyY = sprM ? ((sprM.wy - sprM.dy) / Math.max(1, sprM.dh)) * sh : sh * 0.76;
    var wrR = sprM ? (sprM.wr / Math.max(1, sprM.dw)) * sw : sh * 0.24;
    var rWheelSq = (wrR * 1.02) * (wrR * 1.02);

    /* Sampel area tangki/bodi atas tengah untuk cek apakah motor aslinya berwarna atau monokrom */
    var sLum = 0, sSat = 0, sCnt = 0;
    for (var sy = Math.floor(sh * 0.28); sy < Math.floor(sh * 0.56); sy++) {
      for (var sx = Math.floor(sw * 0.34); sx < Math.floor(sw * 0.72); sx++) {
        var si = (sy * sw + sx) * 4;
        if (d[si + 3] < 180) continue;
        var sr = d[si], sg = d[si + 1], sb = d[si + 2];
        var sl = 0.299 * sr + 0.587 * sg + 0.114 * sb;
        var ss = Math.max(sr, sg, sb) - Math.min(sr, sg, sb);
        if (sl < 34) continue;
        sLum += sl; sSat += ss; sCnt++;
      }
    }
    var domLum = sCnt ? sLum / sCnt : 120;
    var domSat = sCnt ? sSat / sCnt : 12;
    var isOrigColored = domSat > 26;
    var refLum = Math.max(64, Math.min(200, domLum));
    var tLum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
    var isTargetLight = tLum > 205;
    var isTargetDark = tLum < 55;

    for (var y = 0; y < sh; y++) {
      var yRel = y / sh;
      for (var x = 0; x < sw; x++) {
        var idx = (y * sw + x) * 4;
        if (d[idx + 3] < 24) continue;
        var dbx = x - wbX, dfx = x - wfX, dyw = y - wyY;
        var d2w = Math.min(dbx * dbx + dyw * dyw, dfx * dfx + dyw * dyw);
        if (d2w < rWheelSq) continue;
        var r = d[idx], gr = d[idx + 1], b = d[idx + 2];
        var mx = Math.max(r, gr, b), mn = Math.min(r, gr, b);
        var sat = mx - mn;
        var lum = 0.299 * r + 0.587 * gr + 0.114 * b;
        /* Lindungi jok hitam, rangka/ban gelap, krom mesin & knalpot perak */
        if (lum < 34 && sat < 22) continue;
        if (yRel > 0.64 && sat < 24) continue;
        if (yRel < 0.22 && sat < 26) continue;
        if (isOrigColored && sat < 24) continue;
        if (!isOrigColored && (yRel > 0.58 || (lum > 180 && sat < 14 && yRel > 0.48))) continue;
        var xRel = x / sw;
        if (xRel < 0.16 && r > gr + 42 && r > b + 42) continue;

        var relLum = lum / refLum;
        var shade = isTargetDark ? Math.max(0.28, Math.min(1.55, relLum * 1.04))
          : isTargetLight ? Math.max(0.54, Math.min(1.08, 0.42 + Math.min(1.25, relLum) * 0.56))
          : Math.max(0.26, Math.min(1.30, relLum * 0.96));
        var spec = relLum > 1.18 ? Math.min(0.42, (relLum - 1.18) * 0.7) : (lum > 220 ? ((lum - 220) / 35) * 0.35 : 0);
        var nr = tr * shade * (1 - spec) + 255 * spec;
        var ng = tg * shade * (1 - spec) + 255 * spec;
        var nb = tb * shade * (1 - spec) + 255 * spec;
        var blend = (lum < 50 && sat < 24) ? Math.max(0, (lum - 34) / 16) : 1;
        d[idx]     = Math.max(0, Math.min(255, Math.round(r * (1 - blend) + nr * blend)));
        d[idx + 1] = Math.max(0, Math.min(255, Math.round(gr * (1 - blend) + ng * blend)));
        d[idx + 2] = Math.max(0, Math.min(255, Math.round(b * (1 - blend) + nb * blend)));
      }
    }
    gT.putImageData(imData, 0, 0);
  }
  function ambilSpriteMotorWebp(id, imSpr, mode, warnaKustom, kotorLv, jenisKotor, lunturHujan) {
    if (!imSpr || !imSpr.complete || imSpr.naturalWidth <= 0) return imSpr;
    if (typeof document === 'undefined' || !document.createElement) return imSpr;
    var wk = warnaKustom ? String(warnaKustom).toLowerCase() : '';
    var kLv = Math.max(0, Math.min(10, Math.round(kotorLv || 0)));
    var kJn = kLv > 0 ? (jenisKotor || (kLv >= 10 ? 'lumpur' : 'debu')) : '';
    var kLh = kLv > 0 ? Math.round(Math.max(0, Math.min(1, Number(lunturHujan) || 0)) * 4) : 0;
    var key = id + '|' + mode + '|' + wk + '|' + kLv + '|' + kJn + '|' + kLh;
    if (_sprMtrTintCache[key]) return _sprMtrTintCache[key];
    var sw = Math.max(120, Math.min(280, Math.round(imSpr.naturalWidth * 0.65)));
    var sh = Math.max(64, Math.round(sw * (imSpr.naturalHeight / Math.max(1, imSpr.naturalWidth))));
    var cvT = document.createElement('canvas');
    cvT.width = sw; cvT.height = sh;
    var gT = cvT.getContext('2d', { willReadFrequently: true });
    if (!gT) return imSpr;
    gT.imageSmoothingEnabled = true;
    try { gT.imageSmoothingQuality = 'high'; } catch (e) {}
    try {
      if (mode === 'malam') gT.filter = 'contrast(0.88) saturate(0.76) brightness(0.72)';
      else if (mode === 'mendung') gT.filter = 'contrast(0.90) saturate(0.80) brightness(0.91)';
      else if (mode === 'senja') gT.filter = 'contrast(0.92) saturate(0.94) brightness(0.94) sepia(0.08)';
      else gT.filter = 'contrast(0.94) saturate(0.92) brightness(0.97)';
    } catch (e) {}
    gT.drawImage(imSpr, 0, 0, sw, sh);
    try { gT.filter = 'none'; } catch (e) {}
    if (wk) warnaiBodiSpriteMotor(gT, sw, sh, SPRITE_MOTOR[id], wk);
    if (kLv > 0) lukisKotorPadaSpriteMotor(gT, sw, sh, SPRITE_MOTOR[id], kLv, kJn, kLh / 4);
    gT.globalCompositeOperation = 'source-atop';
    var gr = gT.createLinearGradient(0, 0, 0, sh);
    if (mode === 'malam') {
      gr.addColorStop(0, 'rgba(42,64,112,0.30)');
      gr.addColorStop(0.52, 'rgba(16,28,56,0.40)');
      gr.addColorStop(1, 'rgba(4,8,18,0.62)');
    } else if (mode === 'senja') {
      gr.addColorStop(0, 'rgba(255,180,104,0.24)');
      gr.addColorStop(0.55, 'rgba(110,118,158,0.12)');
      gr.addColorStop(1, 'rgba(16,18,32,0.38)');
    } else if (mode === 'mendung') {
      gr.addColorStop(0, 'rgba(182,198,216,0.20)');
      gr.addColorStop(0.60, 'rgba(128,144,164,0.12)');
      gr.addColorStop(1, 'rgba(16,20,28,0.36)');
    } else {
      gr.addColorStop(0, 'rgba(255,248,228,0.12)');
      gr.addColorStop(0.68, 'rgba(30,40,56,0.06)');
      gr.addColorStop(1, 'rgba(10,14,22,0.34)');
    }
    gT.fillStyle = gr;
    gT.fillRect(0, 0, sw, sh);
    gT.globalCompositeOperation = 'source-over';
    if (_sprMtrTintKeys.length >= 48) {
      var oldK = _sprMtrTintKeys.shift();
      delete _sprMtrTintCache[oldK];
    }
    _sprMtrTintKeys.push(key);
    _sprMtrTintCache[key] = cvT;
    return cvT;
  }
  function gambarPutarRodaMotorSprite(cx, x, y, r, pt) {
    cx.save();
    cx.beginPath(); cx.arc(x, y, r * 0.56, 0, Math.PI * 2); cx.clip();
    var grRim = cx.createRadialGradient(x, y, r * 0.14, x, y, r * 0.56);
    grRim.addColorStop(0, 'rgba(15,23,42,0.05)');
    grRim.addColorStop(0.62, 'rgba(226,232,240,0.11)');
    grRim.addColorStop(1, 'rgba(15,23,42,0.12)');
    cx.fillStyle = grRim;
    cx.beginPath(); cx.arc(x, y, r * 0.56, 0, Math.PI * 2); cx.fill();
    for (var i = 0; i < 6; i++) {
      var a = pt + i * Math.PI / 3;
      cx.strokeStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.16)';
      cx.lineWidth = r * 0.12;
      cx.beginPath();
      cx.moveTo(x + Math.cos(a) * r * 0.12, y + Math.sin(a) * r * 0.12);
      cx.lineTo(x + Math.cos(a) * r * 0.54, y + Math.sin(a) * r * 0.54);
      cx.stroke();
    }
    cx.restore();
  }
  function terapkanPreviewCat(imgEl) {
    if (!imgEl || !imgEl.getAttribute || imgEl.getAttribute('data-spr-done')) return;
    var sid = imgEl.getAttribute('data-spr-id');
    var swk = imgEl.getAttribute('data-spr-warna');
    if (!sid || !swk || !imgEl.complete || imgEl.naturalWidth <= 0) return;
    imgEl.setAttribute('data-spr-done', '1');
    try {
      var cvP = ambilSpriteMotorWebp(sid, imgEl, 'siang', swk, 0, '');
      if (cvP && cvP.toDataURL) imgEl.src = cvP.toDataURL('image/png');
    } catch (e) {}
  }

  var nSvg = 0;
  function htmlPreview(id, warnaKustom) {
    var sp = ambilSpek(id);
    var sprM = SPRITE_MOTOR[sp.bid];
    if (sprM) {
      var imgSrc = sprM.src, sudahCat = false;
      if (warnaKustom) {
        var imP = ambilSpriteMotorImg(sp.bid);
        if (imP && imP.complete && imP.naturalWidth > 0) {
          try {
            var cvP = ambilSpriteMotorWebp(sp.bid, imP, 'siang', warnaKustom, 0, '');
            if (cvP && cvP.toDataURL) { imgSrc = cvP.toDataURL('image/png'); sudahCat = true; }
          } catch (e) {}
        }
      }
      var safeW = warnaKustom ? String(warnaKustom).replace(/[^#a-zA-Z0-9]/g, '') : '';
      var onld = (safeW && !sudahCat) ? ' onload="if(window.KK_MOTOR_DESAIN&&KK_MOTOR_DESAIN.terapkanPreviewCat)KK_MOTOR_DESAIN.terapkanPreviewCat(this)"' : '';
      return '<div style="height:64px;display:flex;align-items:center;justify-content:center;margin:2px auto 4px;padding:0 4px">' +
        '<img src="' + imgSrc + '" alt="' + sp.bid + '" data-spr-id="' + sp.bid + '"' + (safeW ? (' data-spr-warna="' + safeW + '"') : '') + (sudahCat ? ' data-spr-done="1"' : '') + onld + ' onerror="if(!this.dataset.rt){this.dataset.rt=1;this.src=this.src.split(\'?\')[0];}" style="max-height:60px;max-width:100%;width:auto;object-fit:contain;display:block;filter:drop-shadow(0 4px 4px rgba(0,0,0,0.58))"/>' +
        '</div>';
    }
    var w = warnaKustom || sp.w || '#dc2626';
    var uid = 'mt' + (nSvg++) + '_';
    var h = '<svg viewBox="0 0 150 86" width="100%" height="62" style="display:block;margin:2px auto 4px">';
    h += '<defs><radialGradient id="' + uid + 'ao" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#0f172a" stop-opacity="0.45"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0"/></radialGradient></defs>';
    h += '<ellipse cx="' + ((sp.wb + sp.wf) / 2) + '" cy="' + (sp.wy + sp.wr) + '" rx="66" ry="5" fill="url(#' + uid + 'ao)"/>';
    h += '<ellipse cx="' + sp.wb + '" cy="' + (sp.wy + sp.wr) + '" rx="' + (sp.wr * 0.7) + '" ry="1.8" fill="rgba(2,6,23,0.5)"/><ellipse cx="' + sp.wf + '" cy="' + (sp.wy + sp.wr) + '" rx="' + (sp.wr * 0.7) + '" ry="1.8" fill="rgba(2,6,23,0.5)"/>';
    h += lukisSvg(rakitMotor(sp, w, 0), uid);
    h += '</svg>';
    return h;
  }

  /* ---------- 4. RENDER LIVE CANVAS 2D (100% IDENTIK DENGAN DEALER/GARASI + RODA BERPUTAR) ---------- */
  function parsePath(cx, d) {
    var tok = d.match(/[MLCZmlcz]|-?\d*\.?\d+/g);
    if (!tok) return;
    var i = 0, cmd = 'M';
    cx.beginPath();
    while (i < tok.length) {
      if (/^[MLCZmlcz]$/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z' || cmd === 'z') cx.closePath(); continue; }
      if (cmd === 'M') { cx.moveTo(+tok[i++], +tok[i++]); cmd = 'L'; }
      else if (cmd === 'L') { cx.lineTo(+tok[i++], +tok[i++]); }
      else if (cmd === 'C') { cx.bezierCurveTo(+tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++]); }
      else { i++; }
    }
  }

  /* P255 (Poin 3): Lumpur, cipratan hujan & debu 100% presisi mengikuti panel bodi, spakbor, dek, CVT, knalpot & roda berputar motor! */
  function lukisLumpurMotorCanvas(cx, sp, clips, putar, opt) {
    if (!opt || !opt.kotor || opt.kotor <= 0) return;
    var lv = (g.KK_REAL && g.KK_REAL.levelKotor) ? g.KK_REAL.levelKotor(opt.kotor) : Math.min(10, Math.ceil(opt.kotor));
    if (lv <= 0) return;
    var jenis = opt.jenisKotor || '';
    var isLumpur = jenis === 'lumpur' || lv >= 8;
    var isHujan = jenis === 'hujan' && !isLumpur;
    var cDark = isLumpur ? '#3b1f0b' : isHujan ? '#282520' : '#736048';
    var cMid = isLumpur ? '#5e3416' : isHujan ? '#443e36' : '#968062';
    var cDry = isLumpur ? '#85562b' : isHujan ? '#635c52' : '#b5a082';
    var B = sp.wb, F = sp.wf, Y = sp.wy, R = sp.wr;
    var seed = Math.round(B * 5 + F * 11 + R * 3);
    function pr(n) { var x = Math.sin(seed + n * 12.9898) * 43758.5453; return x - Math.floor(x); }

    var lunturM = Math.max(0, Math.min(1, Number(opt.lunturHujan) || 0));
    /* 1. Lumpur & cipratan: saat luntur hujan, bodi/fairing atas terbilas bersih, menyisakan bagian bawah dek & spakbor ban */
    (clips || []).forEach(function (d, ci) {
      if (!d) return;
      cx.save();
      parsePath(cx, d);
      cx.clip();
      var tinggiRaw = lv >= 8 ? (12 + lv * 2.2) : (3 + lv * 0.9);
      var tinggi = lunturM > 0 ? Math.max(4.5, tinggiRaw * (1 - lunturM * 0.58)) : tinggiRaw;
      var gr = cx.createLinearGradient(0, Y + 8, 0, Y - tinggi - 8);
      gr.addColorStop(0, cDark);
      gr.addColorStop(0.48, cMid);
      gr.addColorStop(0.85, cDry);
      gr.addColorStop(1, 'rgba(94,52,22,0)');
      cx.globalAlpha = isLumpur ? Math.min(0.88, 0.22 + lv * 0.065) : Math.min(0.32, 0.08 + lv * 0.03);
      cx.fillStyle = gr;
      cx.fillRect(0, Y - tinggi - 10, 150, tinggi + 20);

      /* Bercak cipratan organik — di bawah saja saat luntur hujan */
      var nSp = Math.max(4, Math.round((lv >= 8 ? Math.min(18, 4 + lv * 2) : Math.min(8, 2 + lv)) * (1 - lunturM * 0.45)));
      for (var s = 0; s < nSp; s++) {
        var r1 = pr(ci * 50 + s * 3 + 1), r2 = pr(ci * 50 + s * 3 + 2), r3 = pr(ci * 50 + s * 3 + 3);
        var sx = (B - R) + r1 * (F - B + R * 2);
        var sy = Y + 2 - r2 * (lunturM > 0 ? (4 + lv * 0.65) : (lv >= 8 ? (12 + lv * 2.6) : (4 + lv * 0.8)));
        cx.globalAlpha = (isLumpur ? Math.min(0.85, 0.28 + lv * 0.05) : 0.25) * (0.6 + r3 * 0.4);
        cx.fillStyle = s % 3 === 0 ? cDark : s % 3 === 1 ? cMid : cDry;
        cx.beginPath(); cx.ellipse(sx, sy, 1.2 + r3 * (1.4 + lv * 0.18), 0.75 + r1 * 0.9, -0.28, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    });

    /* 2. Kotoran lumpur di blok mesin & knalpot (untuk motor bebek/sport/trail) */
    if (sp.exhaust && sp.exhaust.length >= 4) {
      cx.save();
      cx.strokeStyle = cMid; cx.lineWidth = Math.min(4.2, 1.6 + lv * 0.3); cx.lineCap = 'round';
      cx.globalAlpha = Math.min(0.84, 0.24 + lv * 0.065);
      cx.beginPath(); cx.moveTo(sp.exhaust[0], sp.exhaust[1]); cx.lineTo(sp.exhaust[2], sp.exhaust[3]); cx.stroke();
      cx.restore();
    }

    /* 3. Lumpur menempel langsung di tapak ban & pelek depan/belakang (ikut berputar!) */
    [B, F].forEach(function (wx, wi) {
      cx.save();
      cx.beginPath(); cx.arc(wx, Y, R + 0.5, 0, Math.PI * 2); cx.clip();
      cx.strokeStyle = cMid; cx.lineWidth = Math.min(R * 0.38, 1.5 + lv * 0.36);
      cx.globalAlpha = Math.min(0.92, 0.28 + lv * 0.072);
      cx.beginPath(); cx.arc(wx, Y, R * 0.85, 0, Math.PI * 2); cx.stroke();
      var nC = Math.min(10, 3 + lv);
      for (var c = 0; c < nC; c++) {
        var ang = putar + (c * Math.PI * 2 / nC) + wi * 0.8;
        var rad = R * (0.48 + pr(c * 13 + wi) * 0.42);
        cx.globalAlpha = Math.min(0.94, 0.35 + lv * 0.065);
        cx.fillStyle = c % 2 === 0 ? cDark : cDry;
        cx.beginPath(); cx.ellipse(wx + Math.cos(ang) * rad, Y + Math.sin(ang) * rad, 1.4 + lv * 0.14, 0.95 + lv * 0.09, ang, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    });

    /* 4. Semprotan lumpur/air di belakang ban saat motor melaju */
    if (opt.jalan && lv >= 4) {
      cx.save();
      [B, F].forEach(function (wx, wi) {
        for (var f = 0; f < 4; f++) {
          var ph = (Math.abs(putar) * 14 + f * 6 + wi * 3) % 18;
          cx.globalAlpha = Math.max(0, (1 - ph / 18) * 0.82);
          cx.fillStyle = f % 2 === 0 ? cDark : cMid;
          cx.beginPath();
          cx.arc(wx - R * 0.85 - ph * 1.1, Y + R * 0.2 - Math.sin((ph / 18) * Math.PI) * (6 + lv * 0.5), 0.95 + (1 - ph / 18) * 1.1, 0, Math.PI * 2);
          cx.fill();
        }
      });
      cx.restore();
    }
  }

  /* Cache sprite offscreen untuk motor agar tidak parsePath SVG & buat puluhan gradien tiap frame */
  var _motorSpriteCache = {}, _motorSpriteKeys = [];
  /* P410: sprite langkah putaran lain dibangun bertahap di luar frame (tidak patah-patah); sementara pakai sprite tetangga yang sudah ada */
  var _motorSpriteTunda = {};
  function ambilSpriteMotor(sp, id, w, putar, opt) {
    var rs = opt.jalan ? (((Math.floor(putar * 2.2) % 6) + 6) % 6) : 0;
    var r = ambilSpriteMotorLangkah(sp, id, w, putar, opt, rs, true);
    if (r) return r;
    for (var d = 1; d < 6; d++) {
      var r2 = ambilSpriteMotorLangkah(sp, id, w, putar, opt, (rs + 6 - d) % 6, true);
      if (r2) {
        var kT = id + '|' + w + '|' + rs + '|' + (opt.kotor || 0);
        if (!_motorSpriteTunda[kT]) {
          _motorSpriteTunda[kT] = 1;
          setTimeout(function () { try { ambilSpriteMotorLangkah(sp, id, w, putar, opt, rs, false); } catch (e) {} delete _motorSpriteTunda[kT]; }, 0);
        }
        return r2;
      }
    }
    return ambilSpriteMotorLangkah(sp, id, w, putar, opt, rs, false);
  }
  function modeCahayaMotor(opt) {
    var gp = (opt && opt.gp != null) ? +opt.gp : 0;
    if (gp >= 0.52) return 'malam';
    if (opt && opt.senja) return 'senja';
    if (opt && opt.mendung) return 'mendung';
    if (gp >= 0.22) return 'senja';
    return 'siang';
  }
  function ambilSpriteMotorLangkah(sp, id, w, putar, opt, rotStep, hanyaCache) {
    var lvKotor = Math.max(0, Math.min(10, Math.ceil(opt.kotor || 0)));
    var qS = Math.min(1.5, Math.max(1, (window.KK_ADEGAN && window.KK_ADEGAN.skalaPiksel ? window.KK_ADEGAN.skalaPiksel() : 1)));
    qS = Math.round(qS * 2) / 2;
    var mcM = modeCahayaMotor(opt);
    var lunturStep = lvKotor > 0 ? Math.round(Math.max(0, Math.min(1, Number(opt.lunturHujan) || 0)) * 4) : 0;
    var key = id + '|' + w + '|' + rotStep + '|' + lvKotor + '|' + (lvKotor ? (opt.jenisKotor || '') : '') + '|' + lunturStep + '|' + qS + '|' + mcM;
    if (_motorSpriteCache[key]) return _motorSpriteCache[key];
    if (hanyaCache) return null;
    if (typeof document === 'undefined' || !document.createElement) return null;
    var cvS = document.createElement('canvas');
    cvS.width = Math.round(240 * qS); cvS.height = Math.round(150 * qS);
    var gS = cvS.getContext('2d');
    if (!gS) return null;
    var ang = rotStep * (Math.PI * 2 / 6);
    gS.save();
    gS.scale(1.4 * qS, 1.4 * qS);
    gS.translate(10, 10);
    var ops = rakitMotor(sp, w, ang);
    lukisCanvas(gS, ops);
    if (lvKotor > 0) lukisLumpurMotorCanvas(gS, sp, ops._mudClips, ang, { jalan: false, kotor: opt.kotor, jenisKotor: opt.jenisKotor, lunturHujan: lunturStep / 4 });
    gS.restore();
    /* P538 + P674: Integrasi light-wrap langit & AO aspal bawah (source-atop di offscreen) agar motor 100% menyatu dengan latar */
    gS.save();
    gS.globalCompositeOperation = 'source-atop';
    var grM = gS.createLinearGradient(0, 0, 0, cvS.height);
    if (mcM === 'malam') {
      grM.addColorStop(0, 'rgba(38,58,104,0.34)');
      grM.addColorStop(0.55, 'rgba(14,24,48,0.44)');
      grM.addColorStop(1, 'rgba(4,8,18,0.64)');
    } else if (mcM === 'senja') {
      grM.addColorStop(0, 'rgba(255,180,104,0.26)');
      grM.addColorStop(0.55, 'rgba(110,118,158,0.14)');
      grM.addColorStop(1, 'rgba(14,18,32,0.40)');
    } else if (mcM === 'mendung') {
      grM.addColorStop(0, 'rgba(176,192,210,0.22)');
      grM.addColorStop(0.65, 'rgba(116,132,150,0.16)');
      grM.addColorStop(1, 'rgba(14,18,26,0.38)');
    } else {
      grM.addColorStop(0, 'rgba(255,248,228,0.14)');
      grM.addColorStop(0.65, 'rgba(30,40,56,0.06)');
      grM.addColorStop(1, 'rgba(10,14,22,0.36)');
    }
    gS.fillStyle = grM;
    gS.fillRect(0, 0, cvS.width, cvS.height);
    gS.restore();
    if (_motorSpriteKeys.length >= 42) {
      var oldK = _motorSpriteKeys.shift();
      delete _motorSpriteCache[oldK];
    }
    _motorSpriteKeys.push(key);
    _motorSpriteCache[key] = cvS;
    return cvS;
  }

  /* Gambar motor di kanvas berpusat di (0, 0) = permukaan aspal tepat di bawah tengah motor */
  function gambarCanvas(cx, id, putar, warnaKustom, opt) {
    opt = opt || {};
    var sp = ambilSpek(id);
    var w = warnaKustom || sp.w || '#dc2626';
    var skala = 0.56;
    var bob = opt.jalan ? Math.sin(putar * 1.8) * 0.6 : 0;
    var gpM = opt.gp != null ? +opt.gp : 0;

    /* P538 + P674: Bayangan kontak berlapis (penumbra + AO bawah + kontak ban) agar motor menapak alami */
    cx.save();
    cx.translate(0, 0.8);
    cx.scale(1, 0.16);
    var grSm = cx.createRadialGradient(0, 0, 4, 0, 0, 42);
    var aSm = Math.max(0.20, 0.42 - gpM * 0.12);
    grSm.addColorStop(0, 'rgba(3,6,14,' + Math.min(0.75, aSm * 1.50).toFixed(3) + ')');
    grSm.addColorStop(0.58, 'rgba(6,10,20,' + (aSm * 0.78).toFixed(3) + ')');
    grSm.addColorStop(1, 'rgba(10,15,26,0)');
    cx.fillStyle = grSm;
    cx.beginPath(); cx.arc(0, 0, 42, 0, Math.PI * 2); cx.fill();
    cx.restore();

    cx.save();
    cx.translate(-76 * skala, -79 * skala + bob);
    cx.scale(skala, skala);

    /* Asap knalpot tipis saat jalan (non-EV) */
    if (opt.jalan && !sp.ev && sp.exhaust) {
      var pf = (Math.abs(putar) * 0.45) % 1;
      cx.fillStyle = 'rgba(226,232,240,' + (0.28 * (1 - pf)).toFixed(2) + ')';
      cx.beginPath(); cx.arc(sp.exhaust[0] - 4 - pf * 18, sp.exhaust[1] - pf * 4, 2.5 + pf * 3.5, 0, Math.PI * 2); cx.fill();
    }

    var sprMtr = SPRITE_MOTOR[sp.bid];
    if (sprMtr) {
      var imMtr = ambilSpriteMotorImg(sp.bid);
      if (imMtr && imMtr.complete && imMtr.naturalWidth > 0) {
        var modeL = modeCahayaMotor(opt);
        var kLvSpr = Math.max(0, Math.min(10, Math.ceil(opt.kotor || 0)));
        var kJnSpr = opt.jenisKotor || (kLvSpr >= 10 ? 'lumpur' : 'debu');
        var kLhSpr = Math.max(0, Math.min(1, Number(opt.lunturHujan) || 0));
        var srcMtr = ambilSpriteMotorWebp(sp.bid, imMtr, modeL, warnaKustom, kLvSpr, kJnSpr, kLhSpr);
        if (opt.basah) {
          cx.save();
          cx.translate(0, 80.2 * 2);
          cx.scale(1, -0.26);
          cx.globalAlpha = gpM > 0.4 ? 0.14 : 0.18;
          cx.drawImage(srcMtr, sprMtr.dx, sprMtr.dy + sprMtr.dh * 0.35, sprMtr.dw, sprMtr.dh * 0.65);
          cx.restore();
        }
        cx.fillStyle = 'rgba(0,2,8,' + (0.78 - gpM * 0.18).toFixed(2) + ')';
        [sprMtr.wb, sprMtr.wf].forEach(function (wx) {
          cx.beginPath(); cx.ellipse(wx, 80.2, sprMtr.wr * 0.82, 2.0, 0, 0, Math.PI * 2); cx.fill();
        });
        cx.imageSmoothingEnabled = true;
        try { cx.imageSmoothingQuality = 'high'; } catch (e) {}
        cx.drawImage(srcMtr, sprMtr.dx, sprMtr.dy, sprMtr.dw, sprMtr.dh);
        if (opt.jalan) {
          gambarPutarRodaMotorSprite(cx, sprMtr.wb, sprMtr.wy, sprMtr.wr, putar || 0);
          gambarPutarRodaMotorSprite(cx, sprMtr.wf, sprMtr.wy, sprMtr.wr, putar || 0);
          if (opt.basah || kLvSpr >= 4) {
            var spColM = (kJnSpr === 'lumpur' && kLvSpr >= 4) ? 'rgba(94,52,22,' : opt.basah ? 'rgba(203,213,225,' : 'rgba(156,141,119,';
            [sprMtr.wb, sprMtr.wf].forEach(function (wxS, wiS) {
              for (var fi = 0; fi < 4; fi++) {
                var phS = (Math.abs(putar) * 14 + fi * 6 + wiS * 3) % 18;
                var alS = Math.max(0, (1 - phS / 18) * (opt.basah ? 0.34 : 0.56));
                cx.fillStyle = spColM + alS.toFixed(2) + ')';
                cx.beginPath();
                cx.arc(wxS - sprMtr.wr * 0.85 - phS * 1.1, sprMtr.wy + sprMtr.wr * 0.2 - Math.sin((phS / 18) * Math.PI) * 6, 0.95 + (1 - phS / 18) * 1.1, 0, Math.PI * 2);
                cx.fill();
              }
            });
          }
        }
        cx.restore();
        return sp.gaya || 'skutik';
      }
    }

    var spr = ambilSpriteMotor(sp, id, w, putar, opt);
    /* Pantulan samar motor di aspal basah saat hujan */
    if (opt.basah && spr) {
      cx.save();
      cx.translate(0, (sp.wy + sp.wr) * 2);
      cx.scale(1, -0.26);
      cx.globalAlpha = gpM > 0.4 ? 0.14 : 0.18;
      cx.drawImage(spr, -10, -10, 240 / 1.4, 150 / 1.4);
      cx.restore();
    }
    cx.fillStyle = 'rgba(0,2,8,' + (0.76 - gpM * 0.18).toFixed(2) + ')';
    [sp.wb, sp.wf].forEach(function (wx) { cx.beginPath(); cx.ellipse(wx, sp.wy + sp.wr, sp.wr * 0.85, 2.0, 0, 0, Math.PI * 2); cx.fill(); });
    if (spr) {
      cx.drawImage(spr, -10, -10, 240 / 1.4, 150 / 1.4);
    } else {
      var ops = rakitMotor(sp, w, putar);
      lukisCanvas(cx, ops);
      lukisLumpurMotorCanvas(cx, sp, ops._mudClips, putar, opt);
    }

    cx.restore();
    return sp.gaya || 'skutik';
  }

  /* P322: posisi duduk pengendara (x pada kerangka motor) = bagian belakang jok, bukan di atas tangki */
  function seatX(id) {
    var sp = ambilSpek(id), n = String(sp.seat || '').match(/-?\d+\.?\d*/g);
    if (!n || n.length < 4) return -18;
    var mn = 1e9, mx = -1e9;
    for (var i = 0; i < n.length; i += 2) { var v = parseFloat(n[i]); if (v < mn) mn = v; if (v > mx) mx = v; }
    var hx = mn + (mx - mn) * (sp.gaya === 'sport' ? 0.58 : 0.68);
    return -76 * 0.56 + 0.56 * hx;
  }
  /* P324: data pose pengendara (kerangka motor): jok, stang, pijakan, gaya */
  function poseMotor(id) {
    var sp = ambilSpek(id), X = function (x) { return -76 * 0.56 + 0.56 * x; }, Y = function (y) { return -79 * 0.56 + 0.56 * y; };
    var n = String(sp.seat || '').match(/-?\d+\.?\d*/g) || [], xs = [], ys = [];
    for (var i = 0; i + 1 < n.length; i += 2) { xs.push(parseFloat(n[i])); ys.push(parseFloat(n[i + 1])); }
    if (!xs.length) { xs = [25, 66]; ys = [40, 40]; }
    var mnX = Math.min.apply(null, xs), mxX = Math.max.apply(null, xs), mnY = Math.min.apply(null, ys);
    var f = sp.fork, gaya = sp.gaya || 'skutik';
    var gx = f && f.length >= 4 ? X(f[2]) : 15, gy = f && f.length >= 4 ? Y(f[3]) : -30;
    var dk = sp.deck;
    return {
      gaya: gaya,
      seatMinX: X(mnX), seatMaxX: X(mxX), seatY: Y((ys[0] + mnY) / 2),
      gripX: gx + 1, gripY: gy - (gaya === 'sport' ? 2 : gaya === 'klasik' || gaya === 'trail' ? 5 : 7),
      footX: dk ? X(dk[0] + dk[2] * 0.6) : null, footY: dk ? Y(dk[1]) - 1.2 : null,
      wy: Y(sp.wy || 64), wr: 0.56 * (sp.wr || 15)
    };
  }
  /* P323: posisi pegangan stang (kerangka motor) = ujung atas fork, agar tangan pengendara sampai ke stang */
  function stangXY(id) {
    var f = ambilSpek(id).fork;
    if (f && f.length >= 4) return [-76 * 0.56 + 0.56 * f[2] + 1, -79 * 0.56 + 0.56 * f[3] - 2];
    return [15, -30];
  }
  g.KK_MOTOR_DESAIN = {
    _ops: { lukisCanvas: lukisCanvas, lukisSvg: lukisSvg, D: D, lg: lg, rg: rg, P: P, C: C, L: L },
    punyaSprite: function (id) { return !!SPRITE_MOTOR[String(id || '').replace(/-bekas$/, '')]; },
    terapkanPreviewCat: terapkanPreviewCat,
    poseMotor: poseMotor,
    stangXY: stangXY,
    seatX: seatX,
    SPEK: SPEK,
    htmlPreview: htmlPreview,
    gambarCanvas: gambarCanvas
  };
})(typeof window !== 'undefined' ? window : this);
