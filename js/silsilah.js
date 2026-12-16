/* silsilah.js — P615 (Tahap 9): Silsilah Keluarga Lengkap (Orang Tua, Mertua, Kakak/Adik Ipar & Saudara) + Momen Hari Raya & Mudik */
(function (g) {
  'use strict';

  var PEKERJAAN_LIST = [
    'PNS / ASN', 'Guru / Dosen', 'Dokter / Tenaga Medis', 'Perawat / Bidan',
    'Pengusaha / Wiraswasta', 'Pedagang / Toko', 'Karyawan Swasta', 'Manajer Perusahaan',
    'Programmer / IT', 'TNI / Polri', 'Petani / Pekebun', 'Nelayan',
    'Supir / Logistik', 'Teknisi / Bengkel', 'Akuntan / Bankir', 'Pengacara / Notaris',
    'Arsitek / Kontraktor', 'Chef / Kuliner', 'Ibu Rumah Tangga', 'Pensiunan', 'Mahasiswa / Pelajar'
  ];

  var ETNIS_LIST = (g.KK_NYATA && g.KK_NYATA.karakterOpsi && g.KK_NYATA.karakterOpsi.etnis && g.KK_NYATA.karakterOpsi.etnis.length)
    ? g.KK_NYATA.karakterOpsi.etnis.slice()
    : [
      'Jawa', 'Sunda', 'Batak', 'Minangkabau', 'Melayu', 'Bugis', 'Makassar', 'Betawi',
      'Banjar', 'Dayak', 'Madura', 'Bali', 'Sasak', 'Minahasa', 'Toraja', 'Ambon',
      'Papua', 'Aceh', 'Lampung', 'Tionghoa-Indonesia', 'Arab-Indonesia', 'India-Indonesia',
      'Jepang', 'Korea', 'Jerman', 'Prancis', 'Inggris', 'Italia', 'Belanda', 'Turki', 'Eropa Lainnya', 'Lainnya'
    ];

  var AGAMA_LIST = (g.KK_NYATA && g.KK_NYATA.karakterOpsi && g.KK_NYATA.karakterOpsi.agama && g.KK_NYATA.karakterOpsi.agama.length)
    ? g.KK_NYATA.karakterOpsi.agama.slice()
    : ['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu', 'Yahudi', 'Shinto', 'Sikh', 'Kristen Ortodoks', 'Agnostik / Lainnya'];

  var KEKAYAAN_MERTUA_DEFAULT = 789000000000; /* Rp789 Miliar */
  var KEKAYAAN_ORTU_DEFAULT = 8000000;        /* Rp8 Juta */

  var KEKAYAAN_KERJA_DASAR = {
    'Pengusaha / Wiraswasta': 480000000,
    'Dokter / Tenaga Medis': 620000000,
    'Pengacara / Notaris': 550000000,
    'Arsitek / Kontraktor': 380000000,
    'Manajer Perusahaan': 320000000,
    'Programmer / IT': 280000000,
    'Akuntan / Bankir': 260000000,
    'Pedagang / Toko': 145000000,
    'Pensiunan': 125000000,
    'PNS / ASN': 115000000,
    'TNI / Polri': 120000000,
    'Guru / Dosen': 95000000,
    'Chef / Kuliner': 85000000,
    'Karyawan Swasta': 65000000,
    'Perawat / Bidan': 58000000,
    'Teknisi / Bengkel': 42000000,
    'Supir / Logistik': 35000000,
    'Ibu Rumah Tangga': 30000000,
    'Petani / Pekebun': 28000000,
    'Nelayan': 24000000,
    'Mahasiswa / Pelajar': 5000000
  };

  function faktorNegaraKekayaan(domisili) {
    var d = String(domisili || '').toLowerCase();
    var m = /^([a-z]{2})_/.exec(d);
    if (!m && d !== 'singapura') return 1;
    var cc = d === 'singapura' ? 'sg' : m[1];
    if ({ ch: 1, lu: 1, mc: 1, no: 1, sg: 1, ae: 1, qa: 1, dk: 1, se: 1, de: 1, nl: 1, gb: 1, fr: 1, at: 1, be: 1, ie: 1, fi: 1, is: 1 }[cc]) return 2.8;
    if ({ jp: 1, kr: 1, it: 1, es: 1, pt: 1, sa: 1, kw: 1, bh: 1, om: 1, hk: 1, tw: 1, mo: 1, cy: 1, mt: 1, cz: 1, pl: 1, si: 1 }[cc]) return 2.0;
    if ({ my: 1, bn: 1, cn: 1, tr: 1, za: 1, ru: 1, hu: 1, hr: 1, gr: 1, th: 1 }[cc]) return 1.4;
    return 1.1;
  }

  function taksirKekayaan(pekerjaan, domisili, peran) {
    var base = KEKAYAAN_KERJA_DASAR[pekerjaan] || 55000000;
    var fNeg = faktorNegaraKekayaan(domisili);
    var isIpar = (peran === 'kakak_ipar' || peran === 'adik_ipar');
    var fKeluarga = isIpar ? 4.5 : 0.65;
    if (isIpar && (pekerjaan === 'Pengusaha / Wiraswasta' || peran === 'kakak_ipar')) base = Math.max(base, 350000000);
    if (isIpar && pekerjaan === 'Mahasiswa / Pelajar') base = 85000000;
    if (isIpar && pekerjaan === 'Ibu Rumah Tangga') base = 220000000;
    return Math.max(2000000, Math.round((base * fNeg * fKeluarga) / 500000) * 500000);
  }

  function formatKekayaan(rp) {
    var n = Math.max(0, Math.round(Number(rp) || 0));
    if (n >= 1e12) return 'Rp' + (n / 1e12).toFixed(2).replace(/\.00$/, '').replace('.', ',') + ' Triliun';
    if (n >= 1e9) return 'Rp' + (n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 2).replace(/\.00$/, '').replace('.', ',') + ' Miliar';
    if (n >= 1e6) return 'Rp' + (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1).replace(/\.0$/, '').replace('.', ',') + ' Juta';
    if (n >= 1e3) return 'Rp' + Math.round(n / 1e3) + ' Ribu';
    return 'Rp' + n.toLocaleString('id-ID');
  }

  var RAMBUT_CEWEK_VARIASI = ['bob', 'sebahu', 'gelombang', 'kuncir', 'poni', 'wolfcut', 'hime', 'kepang', 'bun', 'panjang_korea', 'bob_klasik', 'low_ponytail'];
  var RAMBUT_COWOK_VARIASI = ['rapi', 'undercut', 'sidepart', 'koma', 'pompadour', 'quiff', 'twoblock', 'crew', 'classic_taper'];
  var KULIT_CERAH_AMAN = [
    { id: 'putih', hex: '#fff6ef', bayang: '#e8cbb8' },
    { id: 'putih_asia', hex: '#fdf0e4', bayang: '#e2c2aa' },
    { id: 'putih_merona', hex: '#fff2ee', bayang: '#e5bfb6' },
    { id: 'kuning_langsat', hex: '#f9e3cb', bayang: '#d8b392' },
    { id: 'cerah_hangat', hex: '#f4d8bc', bayang: '#cda682' }
  ];
  var BAJU_KERABAT_P = ['#ec4899', '#8b5cf6', '#14b8a6', '#e11d48', '#2563eb', '#d97706', '#0d9488'];
  var BAJU_KERABAT_L = ['#1e3a8a', '#0f766e', '#334155', '#4338ca', '#15803d', '#7c2d12', '#1d4ed8'];

  function hashSeed(str) {
    var h = 2166136261, s = String(str || 'sl');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* P645: Wajah saudara istri (kakak/adik ipar) dibuat mirip istri (kulit cerah sama, mata & fitur wajah sama), bedakan gaya rambut & baju */
  function buatTampilanKerabat(S, peran, gender, seedStr) {
    var isIpar = (peran === 'kakak_ipar' || peran === 'adik_ipar');
    var gnd = gender === 'cowok' ? 'cowok' : 'cewek';
    var h = hashSeed(seedStr || (peran + '_' + gnd));
    var basis = null;
    if (isIpar && g.KK_DIRI && g.KK_DIRI.pasanganAktif) {
      var pas = g.KK_DIRI.pasanganAktif(S);
      if (pas && pas.tampilan) basis = pas.tampilan;
    } else if (!isIpar && S && S.profil && S.profil.tampilan) {
      basis = S.profil.tampilan;
    }
    var klDef = KULIT_CERAH_AMAN[h % KULIT_CERAH_AMAN.length];
    var tp = basis ? JSON.parse(JSON.stringify(basis)) : {};
    /* Pastikan tidak pernah berkulit hitam/gelap */
    var kulitValid = KULIT_CERAH_AMAN.some(function (k) { return k.id === tp.kulit; });
    if (!kulitValid) {
      tp.kulit = klDef.id;
      tp.kulitHex = klDef.hex;
      tp.kulitBayang = klDef.bayang;
    } else if (!tp.kulitHex) {
      var km = KULIT_CERAH_AMAN.filter(function (k) { return k.id === tp.kulit; })[0] || klDef;
      tp.kulitHex = km.hex;
      tp.kulitBayang = km.bayang;
    }
    var poolR = gnd === 'cowok' ? RAMBUT_COWOK_VARIASI : RAMBUT_CEWEK_VARIASI;
    var basisR = basis && basis.rambut != null ? String(basis.rambut) : '';
    var kandidatR = poolR.filter(function (r) { return r !== basisR; });
    if (!kandidatR.length) kandidatR = poolR;
    tp.rambut = kandidatR[h % kandidatR.length];
    if (!tp.warnaRambut) tp.warnaRambut = 'hitam';
    if (!tp.mata) tp.mata = 'cerah';
    if (!tp.mulut) tp.mulut = 'senyum';
    tp.baju = (gnd === 'cowok' ? BAJU_KERABAT_L : BAJU_KERABAT_P)[(h >>> 4) % 7];
    tp.warnaBaju = tp.baju;
    return tp;
  }

  function namaKota(kabId) {
    if (!kabId) return 'Jakarta';
    if (g.KK_RUTE && g.KK_RUTE.nama) return g.KK_RUTE.nama(kabId);
    return kabId;
  }

  function daftarKotaPilihan() {
    var out = [], seen = {};
    function add(id, label) {
      if (!id || seen[id]) return;
      seen[id] = true;
      out.push({ id: id, nama: label || namaKota(id) });
    }
    var populer = [
      'jakarta', 'bandung', 'surabaya', 'semarang', 'yogyakarta', 'medan', 'palembang', 'padang', 'pekanbaru',
      'banda_aceh', 'lampung', 'pontianak', 'banjarmasin', 'balikpapan', 'samarinda', 'makassar', 'manado',
      'denpasar', 'mataram', 'kupang', 'ambon', 'jayapura', 'solo', 'malang', 'bogor', 'depok', 'bekasi', 'tangerang',
      'singapura', 'my_kuala_lumpur', 'th_bangkok', 'jp_tokyo', 'jp_osaka', 'kr_seoul', 'cn_beijing',
      'ae_dubai', 'sa_riyadh', 'in_delhi', 'de_berlin', 'de_munich', 'fr_paris', 'gb_london', 'nl_amsterdam', 'it_roma', 'ch_zurich', 'tr_istanbul'
    ];
    populer.forEach(function (id) {
      if (g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id]) add(id, namaKota(id));
    });
    if (g.KK_RUTE && g.KK_RUTE.kota) {
      Object.keys(g.KK_RUTE.kota).forEach(function (id) {
        if (out.length < 180) add(id, namaKota(id));
      });
    }
    return out;
  }

  function siapkan(S) {
    if (!S) return null;
    var pr = S.profil || {};
    var etDef = pr.etnis || 'Jawa';
    var agDef = pr.agama || 'Islam';
    var ktDef = S.kota || 'jakarta';
    if (!S.silsilah) {
      S.silsilah = {
        ortuPemain: {
          ayah: { nama: 'Bapak Hendra', usia: 54, pekerjaan: 'Wiraswasta', hidup: true },
          ibu: { nama: 'Ibu Sri Rahayu', usia: 51, pekerjaan: 'Ibu Rumah Tangga', hidup: true },
          etnis: etDef,
          agama: agDef,
          domisili: ktDef,
          kekayaan: KEKAYAAN_ORTU_DEFAULT,
          utang: 0,
          hubungan: 84,
          terakhirKontak: S.hari || 0,
          terakhirMudik: -999
        },
        mertua: {
          ayah: { nama: 'Bapak Suryanto', usia: 56, pekerjaan: 'Pengusaha / Wiraswasta', hidup: true },
          ibu: { nama: 'Ibu Ratna Dewi', usia: 52, pekerjaan: 'Pengusaha / Wiraswasta', hidup: true },
          etnis: etDef,
          agama: agDef,
          domisili: ktDef === 'jakarta' ? 'bandung' : 'jakarta',
          kekayaan: KEKAYAAN_MERTUA_DEFAULT,
          utang: 0,
          hubungan: 76,
          terakhirKontak: S.hari || 0,
          terakhirMudik: -999
        },
        kerabat: [],
        riwayatMudik: [],
        sudahNotifRayaTahun: {},
        _p645Kekayaan: true
      };
    }
    var sl = S.silsilah;
    if (!sl.ortuPemain) sl.ortuPemain = { ayah: { nama: 'Bapak Hendra', usia: 54, pekerjaan: 'Wiraswasta', hidup: true }, ibu: { nama: 'Ibu Sri Rahayu', usia: 51, pekerjaan: 'Ibu Rumah Tangga', hidup: true }, etnis: etDef, agama: agDef, domisili: ktDef, kekayaan: KEKAYAAN_ORTU_DEFAULT, utang: 0, hubungan: 84, terakhirKontak: S.hari || 0, terakhirMudik: -999 };
    if (!sl.mertua) sl.mertua = { ayah: { nama: 'Bapak Suryanto', usia: 56, pekerjaan: 'Pengusaha / Wiraswasta', hidup: true }, ibu: { nama: 'Ibu Ratna Dewi', usia: 52, pekerjaan: 'Pengusaha / Wiraswasta', hidup: true }, etnis: etDef, agama: agDef, domisili: ktDef === 'jakarta' ? 'bandung' : 'jakarta', kekayaan: KEKAYAAN_MERTUA_DEFAULT, utang: 0, hubungan: 76, terakhirKontak: S.hari || 0, terakhirMudik: -999 };
    if (!Array.isArray(sl.kerabat)) sl.kerabat = [];
    if (!Array.isArray(sl.riwayatMudik)) sl.riwayatMudik = [];
    if (!sl.sudahNotifRayaTahun) sl.sudahNotifRayaTahun = {};
    /* P645: Migrasi 1x kekayaan orang tua kandung (Rp8 Juta) & mertua (Rp789 Miliar) + wajah & kekayaan kerabat */
    if (!sl._p645Kekayaan) {
      sl._p645Kekayaan = true;
      sl.ortuPemain.kekayaan = KEKAYAAN_ORTU_DEFAULT;
      sl.mertua.kekayaan = KEKAYAAN_MERTUA_DEFAULT;
      if (typeof sl.ortuPemain.utang !== 'number') sl.ortuPemain.utang = 0;
      if (typeof sl.mertua.utang !== 'number') sl.mertua.utang = 0;
    }
    if (typeof sl.ortuPemain.kekayaan !== 'number') sl.ortuPemain.kekayaan = KEKAYAAN_ORTU_DEFAULT;
    if (typeof sl.mertua.kekayaan !== 'number') sl.mertua.kekayaan = KEKAYAAN_MERTUA_DEFAULT;
    if (typeof sl.ortuPemain.utang !== 'number') sl.ortuPemain.utang = 0;
    if (typeof sl.mertua.utang !== 'number') sl.mertua.utang = 0;
    /* P666: Sinkronisasi status hidup & usia orang tua dengan S.eko.ortu agar tidak split-brain */
    if (S.eko && S.eko.ortu) {
      if (S.eko.ortu.ayah) {
        if (S.eko.ortu.ayah.hidup === false) sl.ortuPemain.ayah.hidup = false;
        if (S.eko.ortu.ayah.usia > (sl.ortuPemain.ayah.usia || 0)) sl.ortuPemain.ayah.usia = S.eko.ortu.ayah.usia;
      }
      if (S.eko.ortu.ibu) {
        if (S.eko.ortu.ibu.hidup === false) sl.ortuPemain.ibu.hidup = false;
        if (S.eko.ortu.ibu.usia > (sl.ortuPemain.ibu.usia || 0)) sl.ortuPemain.ibu.usia = S.eko.ortu.ibu.usia;
      }
    }
    sl.kerabat.forEach(function (kr) {
      if (!kr) return;
      if (typeof kr.kekayaan !== 'number') kr.kekayaan = taksirKekayaan(kr.pekerjaan, kr.domisili, kr.peran);
      if (typeof kr.utang !== 'number') kr.utang = 0;
      if (!kr.tampilan) kr.tampilan = buatTampilanKerabat(S, kr.peran, kr.gender, kr.id || kr.nama);
    });
    return sl;
  }

  function simpanOrtu(S, pihak, data) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var tgt = pihak === 'mertua' ? sl.mertua : sl.ortuPemain;
    if (!tgt) return 'Pihak tidak valid.';
    if (data.namaAyah) tgt.ayah.nama = String(data.namaAyah).trim().slice(0, 28);
    if (data.kerjaAyah) tgt.ayah.pekerjaan = String(data.kerjaAyah).trim().slice(0, 32);
    if (data.usiaAyah != null && +data.usiaAyah >= 35 && +data.usiaAyah <= 95) tgt.ayah.usia = Math.round(+data.usiaAyah);
    if (data.namaIbu) tgt.ibu.nama = String(data.namaIbu).trim().slice(0, 28);
    if (data.kerjaIbu) tgt.ibu.pekerjaan = String(data.kerjaIbu).trim().slice(0, 32);
    if (data.usiaIbu != null && +data.usiaIbu >= 35 && +data.usiaIbu <= 95) tgt.ibu.usia = Math.round(+data.usiaIbu);
    if (data.etnis) tgt.etnis = String(data.etnis).trim();
    if (data.agama) tgt.agama = String(data.agama).trim();
    if (data.domisili) tgt.domisili = String(data.domisili).trim();
    return { ok: true, teks: '✅ Data ' + (pihak === 'mertua' ? 'Orang Tua Pasangan (Mertua)' : 'Orang Tua Kamu') + ' disimpan (' + tgt.etnis + ' · ' + tgt.agama + ' · ' + namaKota(tgt.domisili) + ').' };
  }

  function tambahKerabat(S, data) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var nm = String((data && data.nama) || '').trim().slice(0, 28);
    if (!nm) return 'Isi nama kakak/adik terlebih dahulu.';
    var peran = (data && data.peran) || 'adik_ipar';
    if (['kakak_ipar', 'adik_ipar', 'kakak_kandung', 'adik_kandung'].indexOf(peran) < 0) peran = 'adik_ipar';
    var gender = (data && data.gender) === 'cowok' ? 'cowok' : 'cewek';
    var usia = Math.max(12, Math.min(75, Math.round(+(data && data.usia) || 26)));
    var refOrtu = (peran === 'kakak_ipar' || peran === 'adik_ipar') ? sl.mertua : sl.ortuPemain;
    var krId = 'krb_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999);
    var krKerja = (data && data.pekerjaan) || 'Karyawan Swasta';
    var krDom = (data && data.domisili) || refOrtu.domisili || S.kota || 'jakarta';
    var item = {
      id: krId,
      nama: nm,
      peran: peran,
      gender: gender,
      usia: usia,
      etnis: (data && data.etnis) || refOrtu.etnis || 'Jawa',
      agama: (data && data.agama) || refOrtu.agama || 'Islam',
      pekerjaan: krKerja,
      domisili: krDom,
      kekayaan: (data && data.kekayaan != null && +data.kekayaan > 0) ? Math.round(+data.kekayaan) : taksirKekayaan(krKerja, krDom, peran),
      utang: 0,
      tampilan: buatTampilanKerabat(S, peran, gender, krId + '_' + nm),
      pasanganNama: String((data && data.pasanganNama) || '').trim().slice(0, 24),
      jumlahAnak: Math.max(0, Math.min(8, Math.round(+(data && data.jumlahAnak) || 0))),
      hubungan: 72,
      terakhirKontak: S.hari || 0
    };
    sl.kerabat.push(item);
    return { ok: true, item: item, teks: '✅ ' + item.nama + ' (' + labelPeran(peran) + ' · ' + item.pekerjaan + ' · Kekayaan ' + formatKekayaan(item.kekayaan) + ' · ' + namaKota(item.domisili) + ') ditambahkan ke silsilah keluarga!' };
  }

  function hapusKerabat(S, id) {
    var sl = siapkan(S); if (!sl) return false;
    var sbl = sl.kerabat.length;
    sl.kerabat = sl.kerabat.filter(function (k) { return k && k.id !== id; });
    return sl.kerabat.length < sbl;
  }

  function labelPeran(p) {
    return {
      kakak_ipar: 'Kakak Ipar (Saudara Pasangan)',
      adik_ipar: 'Adik Ipar (Saudara Pasangan)',
      kakak_kandung: 'Kakak Kandung',
      adik_kandung: 'Adik Kandung'
    }[p] || 'Kerabat';
  }

  function semuaAgamaKeluarga(S) {
    var sl = siapkan(S), out = {};
    if (S && S.profil && S.profil.agama) out[S.profil.agama] = true;
    if (sl && sl.ortuPemain && sl.ortuPemain.agama) out[sl.ortuPemain.agama] = true;
    if (sl && sl.mertua && sl.mertua.agama) out[sl.mertua.agama] = true;
    return out;
  }

  function infoHariRayaAktif(S) {
    if (!S || !g.KK_KAL) return null;
    var KAL = g.KK_KAL, n = S.hari || 0, t = KAL.tgl(n);
    var ags = semuaAgamaKeluarga(S);
    var sl = siapkan(S);
    var isTionghoa = function (et) { return /tionghoa/i.test(String(et || '')); };
    var adaTionghoa = (S.profil && isTionghoa(S.profil.etnis)) || (sl && (isTionghoa(sl.ortuPemain.etnis) || isTionghoa(sl.mertua.etnis)));
    var ev = KAL.eventVisual ? KAL.eventVisual(n, S.menit || 600) : {};

    /* 1. Idulfitri / Mudik Lebaran (H-7 s/d H+7) */
    var leb = KAL.lebaranTahun ? KAL.lebaranTahun(t.y) : null;
    if (ags.Islam && leb != null && n >= leb - 7 && n <= leb + 7) {
      var sel = leb - n;
      return {
        kode: 'lebaran_' + t.y, nama: 'Idulfitri / Lebaran ' + t.y, ikon: '🌙', tradisi: 'Mudik Lebaran, Sungkeman & Bagi THR',
        hTeks: sel > 0 ? ('H−' + sel) : sel === 0 ? 'Hari H Lebaran' : ('H+' + (-sel)),
        bonusHubungan: 22
      };
    }
    /* 2. Iduladha */
    if (ags.Islam && ev.iduladha) {
      return { kode: 'iduladha_' + t.y, nama: 'Iduladha ' + t.y, ikon: '🕌', tradisi: 'Kurban & Makan Bersama Keluarga', hTeks: 'Hari Raya', bonusHubungan: 16 };
    }
    /* 3. Natal (20 Des – 28 Des) */
    if ((ags.Kristen || ags['Kristen Protestan'] || ags['Kristen Ortodoks'] || ags.Katolik) && t.m === 12 && t.d >= 20 && t.d <= 28) {
      var selN = 25 - t.d;
      return {
        kode: 'natal_' + t.y, nama: 'Hari Raya Natal ' + t.y, ikon: '🎄', tradisi: 'Mudik Natal, Tukar Kado & Makan Malam',
        hTeks: selN > 0 ? ('H−' + selN) : selN === 0 ? 'Hari Natal' : ('H+' + (-selN)),
        bonusHubungan: 22
      };
    }
    /* 4. Imlek */
    if ((ags.Konghucu || ags.Buddha || adaTionghoa) && ev.imlek) {
      return { kode: 'imlek_' + t.y, nama: 'Tahun Baru Imlek ' + t.y, ikon: '🏮', tradisi: 'Mudik Imlek, Makan Reuni & Bagi Angpao', hTeks: 'Perayaan Imlek', bonusHubungan: 20 };
    }
    /* 5. Nyepi */
    if (ags.Hindu && ev.nyepi) {
      return { kode: 'nyepi_' + t.y, nama: 'Hari Raya Nyepi ' + t.y, ikon: '🛕', tradisi: 'Pulang Kampung & Sembahyang Keluarga', hTeks: 'Hari Raya', bonusHubungan: 18 };
    }
    /* 6. Waisak */
    if (ags.Buddha && ev.waisak) {
      return { kode: 'waisak_' + t.y, nama: 'Hari Raya Waisak ' + t.y, ikon: '🪷', tradisi: 'Kumpul Keluarga & Doa Bersama', hTeks: 'Hari Raya', bonusHubungan: 18 };
    }
    /* 7. Tahun Baru (30 Des – 2 Jan) */
    if ((t.m === 12 && t.d >= 30) || (t.m === 1 && t.d <= 2)) {
      return { kode: 'tahunbaru_' + t.y, nama: 'Libur Tahun Baru', ikon: '🎆', tradisi: 'Kumpul & Bakar-bakar Bersama Keluarga', hTeks: 'Libur Akhir Tahun', bonusHubungan: 14 };
    }
    return null;
  }

  function punyaMertuaAktif(S) {
    var pasList = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S) : [];
    return pasList.length > 0 || !!(S && S.profil && S.profil.pernahMenikah);
  }
  function pasanganSiapMudik(S, asal) {
    var daf = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S) : [];
    return daf.filter(function (p) {
      if (!p || p.phLuar || p.sakit || (p.ldr && p.ldr.aktif)) return false;
      var kP = (g.KK_DIRI && g.KK_DIRI.kotaKeluarga) ? g.KK_DIRI.kotaKeluarga(S, p) : (p.kabId || S.kota);
      return kP === asal || (g.KK_DIRI && g.KK_DIRI.apakahPasanganSedangIkut && g.KK_DIRI.apakahPasanganSedangIkut(S, p));
    })[0] || null;
  }
  function kontakKerabat(S, target, aksi, nominalRp) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    if (target === 'mertua' && !punyaMertuaAktif(S)) return 'Kamu belum menikah / belum memiliki mertua.';
    var obj = null, lbl = '';
    if (target === 'ortu') { obj = sl.ortuPemain; lbl = sl.ortuPemain.ayah.nama + ' & ' + sl.ortuPemain.ibu.nama; }
    else if (target === 'mertua') { obj = sl.mertua; lbl = sl.mertua.ayah.nama + ' & ' + sl.mertua.ibu.nama; }
    else {
      obj = sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
      if (obj) lbl = obj.nama + ' (' + labelPeran(obj.peran) + ')';
    }
    if (!obj) return 'Anggota silsilah tidak ditemukan.';
    if ((target === 'ortu' || target === 'mertua') && obj.ayah && obj.ibu && obj.ayah.hidup === false && obj.ibu.hidup === false) {
      return '🕊️ Kedua orang tua sudah berpulang. Doakan mereka dari rumah.';
    }
    if (aksi === 'telepon') {
      obj.hubungan = Math.min(100, (obj.hubungan || 70) + 6);
      obj.terakhirKontak = S.hari || 0;
      if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -6);
      var raya = infoHariRayaAktif(S);
      return {
        ok: true, menit: 12,
        teks: '📞 Video call hangat dengan ' + lbl + ' di ' + namaKota(obj.domisili) + (raya ? (' sambil ucapkan selamat ' + raya.nama) : '') + '! Hubungan naik jadi ' + Math.round(obj.hubungan) + '%.'
      };
    }
    if (aksi === 'kirim') {
      var nom = Math.max(50000, Math.round(+nominalRp || 250000));
      var metK = (S && S._metodeBayar) || 'bank';
      var byr = (g.KK_UANG && g.KK_UANG.bayarPilihan)
        ? (g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, metK, { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, 'dompet', { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, 'ewallet', { tanpaIndeks: true }) === true)
        : false;
      if (byr !== true) return 'Saldo tidak cukup untuk mengirim uang.';
      var naik = nom >= 2000000 ? 18 : nom >= 500000 ? 12 : 8;
      obj.hubungan = Math.min(100, (obj.hubungan || 70) + naik);
      obj.terakhirKontak = S.hari || 0;
      if (target === 'mertua' || (obj.peran && /ipar/.test(obj.peran))) {
        var pas = g.KK_DIRI && g.KK_DIRI.pasanganAktif ? g.KK_DIRI.pasanganAktif(S) : null;
        if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + 8); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 6); }
      }
      var fmt = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, nom) : ('Rp' + nom.toLocaleString('id-ID'));
      return { ok: true, menit: 5, teks: '💸 Kirim ' + fmt + ' (uang/THR) untuk ' + lbl + ' berhasil! Mereka sangat terharu, hubungan ' + Math.round(obj.hubungan) + '%.' };
    }
    return 'Aksi tidak dikenal.';
  }

  function estimasiMudik(S, target) {
    var sl = siapkan(S); if (!sl) return null;
    var obj = target === 'ortu' ? sl.ortuPemain : target === 'mertua' ? sl.mertua : sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
    if (!obj) return null;
    var asal = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : (S.kota || 'jakarta');
    var tuj = obj.domisili || asal;
    var sekota = asal === tuj;
    var km = 8;
    if (!sekota && g.KK_RUTE && g.KK_RUTE.jalur) {
      var jl = g.KK_RUTE.jalur(asal, tuj);
      km = (jl && jl.km) ? jl.km : 420;
    }
    var pas = pasanganSiapMudik(S, asal);
    var jmlOrang = 1 + (pas ? 1 : 0);
    var biayaJalan = sekota ? 35000 : Math.round(Math.min(6500000, Math.max(120000, km * 850 * jmlOrang)) / 10000) * 10000;
    var menitJalan = sekota ? 45 : Math.min(360, Math.max(75, Math.round(km * 0.45)));
    return {
      target: target,
      namaTujuan: target === 'ortu' ? (obj.ayah.nama + ' & ' + obj.ibu.nama) : target === 'mertua' ? (obj.ayah.nama + ' & ' + obj.ibu.nama) : obj.nama,
      domisili: tuj, domisiliNama: namaKota(tuj),
      sekota: sekota, km: km, biayaJalan: biayaJalan, menitJalan: menitJalan, jmlOrang: jmlOrang
    };
  }

  function jalankanMudik(S, target, olehOlehRp) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    if (target === 'mertua' && !punyaMertuaAktif(S)) return 'Kamu belum menikah / belum memiliki mertua.';
    if ((S.travel && S.travel.trip) || (S.kapalExpress && S.kapalExpress.trip) || S.transit) {
      return '⏳ Selesaikan perjalanan yang sedang berlangsung dulu sebelum mudik / berkunjung.';
    }
    var est = estimasiMudik(S, target);
    if (!est) return 'Tujuan mudik/kunjungan tidak ditemukan.';
    var obj = target === 'ortu' ? sl.ortuPemain : target === 'mertua' ? sl.mertua : sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
    if ((target === 'ortu' || target === 'mertua') && obj && obj.ayah && obj.ibu && obj.ayah.hidup === false && obj.ibu.hidup === false) {
      return '🕊️ Kedua orang tua sudah berpulang.';
    }
    var asalM = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : (S.kota || 'jakarta');
    var negAsalM = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(asalM) : 'id';
    var negTujM = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(est.domisili) : 'id';
    if (negAsalM !== negTujM && g.KK_LN && g.KK_LN.punyaPaspor && !g.KK_LN.punyaPaspor(S)) {
      return '🛂 Perjalanan lintas negara ke ' + est.domisiliNama + ' memerlukan paspor yang aktif!';
    }
    var oleh = Math.max(0, Math.round(+olehOlehRp || 0));
    var totalBiaya = est.biayaJalan + oleh;
    if (totalBiaya > 0) {
      var metM = (S && S._metodeBayar) || 'bank';
      var byr = (g.KK_UANG && g.KK_UANG.bayarPilihan)
        ? (g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, metM, { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, 'dompet', { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, 'ewallet', { tanpaIndeks: true }) === true)
        : false;
      if (byr !== true) return 'Saldo tidak cukup untuk perjalanan mudik & oleh-oleh.';
    }
    var raya = infoHariRayaAktif(S);
    var bonus = (raya ? raya.bonusHubungan : 14) + (oleh >= 1000000 ? 12 : oleh >= 250000 ? 7 : 0);
    obj.hubungan = Math.min(100, (obj.hubungan || 75) + bonus);
    obj.terakhirKontak = S.hari || 0;
    obj.terakhirMudik = S.hari || 0;
    /* Jika mudik saat Hari Raya, semua kerabat di pihak yang sama ikut senang */
    if (raya && (target === 'ortu' || target === 'mertua')) {
      sl.kerabat.forEach(function (kr) {
        if (!kr) return;
        var cocok = (target === 'mertua' && /ipar/.test(kr.peran)) || (target === 'ortu' && /kandung/.test(kr.peran));
        if (cocok) kr.hubungan = Math.min(100, (kr.hubungan || 70) + 12);
      });
    }
    var pas = pasanganSiapMudik(S, asalM);
    if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + (raya ? 16 : 10)); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 10); }
    if (S.diri) {
      S.diri.kenyang = 100; S.diri.minum = 100;
      S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 60) + 22);
    }
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, raya ? -30 : -18);
    sl.riwayatMudik.unshift({
      hari: S.hari || 0, target: target, nama: est.namaTujuan, kota: est.domisiliNama,
      momen: raya ? raya.nama : 'Silaturahmi Keluarga', biaya: totalBiaya
    });
    if (sl.riwayatMudik.length > 15) sl.riwayatMudik = sl.riwayatMudik.slice(0, 15);
    return {
      ok: true, menit: est.menitJalan + 60, raya: raya,
      teks: (raya ? (raya.ikon + ' Mudik ' + raya.nama + ' ke rumah ') : '🏡 Silaturahmi ke rumah ') + est.namaTujuan + ' di ' + est.domisiliNama +
        (pas ? (' bersama ' + pas.nama) : '') + ' selesai! ' + (raya ? (raya.tradisi + ' penuh kehangatan! ') : 'Makan masakan rumah & melepas rindu. ') +
        'Hubungan naik ke ' + Math.round(obj.hubungan) + '%, stres turun drastis!'
    };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [];
    var sl = siapkan(S); if (!sl) return kabar;
    var raya = infoHariRayaAktif(S);
    if (raya && !sl.sudahNotifRayaTahun[raya.kode]) {
      sl.sudahNotifRayaTahun[raya.kode] = true;
      kabar.push(raya.ikon + ' Momen ' + raya.nama + ' (' + raya.hTeks + ')! ' + sl.ortuPemain.ibu.nama + ' di ' + namaKota(sl.ortuPemain.domisili) + ' & mertua di ' + namaKota(sl.mertua.domisili) + ' menanti kabar mudikmu di HP → Keluarga → Silsilah & Mudik.');
    }
    return kabar;
  }

  function cariTarget(S, target) {
    var sl = siapkan(S); if (!sl) return null;
    if (target === 'ortu') return { obj: sl.ortuPemain, nama: sl.ortuPemain.ayah.nama + ' & ' + sl.ortuPemain.ibu.nama, jenis: 'ortu' };
    if (target === 'mertua') return { obj: sl.mertua, nama: sl.mertua.ayah.nama + ' & ' + sl.mertua.ibu.nama, jenis: 'mertua' };
    var kr = sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
    if (kr) return { obj: kr, nama: kr.nama + ' (' + labelPeran(kr.peran) + ')', jenis: 'kerabat' };
    return null;
  }

  function batasPinjam(S, target) {
    if (target === 'mertua' && !punyaMertuaAktif(S)) return 0;
    var t = cariTarget(S, target);
    if (!t || !t.obj) return 0;
    var obj = t.obj;
    if ((target === 'ortu' || target === 'mertua') && obj.ayah && obj.ibu && obj.ayah.hidup === false && obj.ibu.hidup === false) return 0;
    var kaya = Math.max(0, Number(obj.kekayaan) || 0);
    var hub = obj.hubungan == null ? 70 : obj.hubungan;
    var rasio = hub >= 85 ? 0.35 : hub >= 70 ? 0.25 : hub >= 50 ? 0.15 : 0.05;
    var maks = Math.floor((kaya * rasio) / 50000) * 50000;
    return Math.max(0, Math.min(kaya, maks));
  }

  function pinjamUang(S, target, nominalRp) {
    if (target === 'mertua' && !punyaMertuaAktif(S)) return 'Kamu belum menikah / belum memiliki mertua.';
    var t = cariTarget(S, target);
    if (!t || !t.obj) return 'Anggota keluarga tidak ditemukan.';
    var obj = t.obj;
    if ((target === 'ortu' || target === 'mertua') && obj.ayah && obj.ibu && obj.ayah.hidup === false && obj.ibu.hidup === false) {
      return '🕊️ Kedua orang tua sudah berpulang.';
    }
    var nom = Math.round(+nominalRp || 0);
    if (nom < 50000) return 'Minimal pinjam Rp50.000.';
    var maks = batasPinjam(S, target);
    if (maks < 50000) return t.nama + ' sedang tidak punya dana lebih untuk dipinjamkan (Kekayaan: ' + formatKekayaan(obj.kekayaan) + ').';
    if (nom > maks) return 'Maksimal yang bisa dipinjam dari ' + t.nama + ' saat ini adalah ' + formatKekayaan(maks) + ' (sesuai kekayaan ' + formatKekayaan(obj.kekayaan) + ' & hubungan ' + Math.round(obj.hubungan || 70) + '%).';
    if (g.KK_UANG && g.KK_UANG.tambahBank) {
      g.KK_UANG.tambahBank(S, nom, 'Pinjam uang dari ' + t.nama);
    } else {
      if (!S.bank) S.bank = { saldo: 0 };
      S.bank.saldo = (S.bank.saldo || 0) + nom;
    }
    obj.kekayaan = Math.max(0, (obj.kekayaan || 0) - nom);
    obj.utang = (obj.utang || 0) + nom;
    var turun = nom >= (obj.kekayaan + nom) * 0.2 ? 4 : 2;
    obj.hubungan = Math.max(20, (obj.hubungan || 70) - turun);
    obj.terakhirKontak = S.hari || 0;
    return {
      ok: true, menit: 10,
      teks: '🤝 Berhasil meminjam ' + formatKekayaan(nom) + ' dari ' + t.nama + '! Dana masuk ke rekening bankmu. Total utang ke mereka: ' + formatKekayaan(obj.utang) + '.'
    };
  }

  function bayarUtang(S, target, nominalRp) {
    var t = cariTarget(S, target);
    if (!t || !t.obj) return 'Anggota keluarga tidak ditemukan.';
    var obj = t.obj;
    var utg = Math.max(0, Math.round(obj.utang || 0));
    if (utg <= 0) return 'Kamu tidak punya utang ke ' + t.nama + '.';
    var nom = Math.min(utg, Math.max(50000, Math.round(+nominalRp || utg)));
    var metB = (S && S._metodeBayar) || 'bank';
    var byr = (g.KK_UANG && g.KK_UANG.bayarPilihan)
      ? (g.KK_UANG.bayarPilihan(S, nom, 'Bayar utang ke ' + t.nama, metB, { tanpaIndeks: true }) === true ||
         g.KK_UANG.bayarPilihan(S, nom, 'Bayar utang ke ' + t.nama, 'dompet', { tanpaIndeks: true }) === true ||
         g.KK_UANG.bayarPilihan(S, nom, 'Bayar utang ke ' + t.nama, 'ewallet', { tanpaIndeks: true }) === true)
      : false;
    if (byr !== true) return 'Saldo tidak cukup untuk membayar utang sebesar ' + formatKekayaan(nom) + '.';
    obj.utang = Math.max(0, utg - nom);
    obj.kekayaan = (obj.kekayaan || 0) + nom;
    obj.hubungan = Math.min(100, (obj.hubungan || 70) + (obj.utang === 0 ? 10 : 5));
    obj.terakhirKontak = S.hari || 0;
    return {
      ok: true, menit: 5,
      teks: '✅ Berhasil membayar utang ' + formatKekayaan(nom) + ' ke ' + t.nama + '!' + (obj.utang === 0 ? ' Utang LUNAS & hubungan naik ke ' + Math.round(obj.hubungan) + '%!' : (' Sisa utang: ' + formatKekayaan(obj.utang) + '.'))
    };
  }

  g.KK_SILSILAH = {
    PEKERJAAN_LIST: PEKERJAAN_LIST,
    ETNIS_LIST: ETNIS_LIST,
    AGAMA_LIST: AGAMA_LIST,
    KEKAYAAN_MERTUA_DEFAULT: KEKAYAAN_MERTUA_DEFAULT,
    KEKAYAAN_ORTU_DEFAULT: KEKAYAAN_ORTU_DEFAULT,
    taksirKekayaan: taksirKekayaan,
    formatKekayaan: formatKekayaan,
    buatTampilanKerabat: buatTampilanKerabat,
    batasPinjam: batasPinjam,
    pinjamUang: pinjamUang,
    bayarUtang: bayarUtang,
    siapkan: siapkan,
    simpanOrtu: simpanOrtu,
    tambahKerabat: tambahKerabat,
    hapusKerabat: hapusKerabat,
    labelPeran: labelPeran,
    daftarKotaPilihan: daftarKotaPilihan,
    infoHariRayaAktif: infoHariRayaAktif,
    kontakKerabat: kontakKerabat,
    estimasiMudik: estimasiMudik,
    jalankanMudik: jalankanMudik,
    gantiHari: gantiHari
  };
})(window);
