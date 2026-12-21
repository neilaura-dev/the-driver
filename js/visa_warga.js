/* visa_warga.js — Visa tinggal, syarat pindah negara & kewarganegaraan (P563).
   - Pindah domisili ke luar negeri wajib: E-Paspor RI aktif + visa tinggal yang sudah SIAP.
   - Visa tinggal diajukan (biaya & lama tunggu sesuai tingkat negara), lalu menunggu sampai selesai.
   - Kewarganegaraan: wajib sudah tinggal >= 5 tahun di negara itu dengan visa siap; biaya & tunggu lebih lama.
     Saat selesai, paspor RI dicabut (paspor negara baru harus diurus sendiri).
   - Negara "maju" lebih mahal & lama; negara lain lebih murah & cepat. */
(function (g) {
  'use strict';

  var MAJU = {
    jp: 1, kr: 1, tw: 1, hk: 1, mo: 1, sg: 1, de: 1, ch: 1, li: 1, it: 1, nl: 1, be: 1, lu: 1, fr: 1, es: 1, pt: 1,
    gb: 1, ie: 1, at: 1, cz: 1, pl: 1, hu: 1, si: 1, hr: 1, se: 1, no: 1, fi: 1, dk: 1, is: 1, ee: 1, lv: 1, lt: 1,
    mt: 1, cy: 1, gr: 1, sm: 1, ad: 1, mc: 1, va: 1, ae: 1, qa: 1, bh: 1, kw: 1, om: 1, sa: 1,
    us: 1, ca: 1, bs: 1, bb: 1, uy: 1, cl: 1, pa: 1, tt: 1, ag: 1, kn: 1,
    au: 1, nz: 1, nc: 1, pf: 1, gu: 1, il: 1, fo: 1, gi: 1, sj: 1, gl: 1, bm: 1, pr: 1, ky: 1, aw: 1, cw: 1, gp: 1, gf: 1, fk: 1, re: 1, aq: 1
  };
  /* biaya dalam Rupiah (nilai game), tunggu dalam hari */
  var BIAYA = {
    maju: { tinggal: 18000000, tungguTinggal: 150, warga: 45000000, tungguWarga: 365 },
    berkembang: { tinggal: 6000000, tungguTinggal: 60, warga: 15000000, tungguWarga: 240 }
  };
  var SYARAT_WARGA_HARI = 1825; /* 5 tahun */

  function tingkat(neg) { return MAJU[neg] ? 'maju' : 'berkembang'; }
  function namaNeg(neg) {
    if (neg === 'id') return 'Indonesia';
    return (typeof window !== 'undefined' && window.KK_NEGARA_LABEL) ? window.KK_NEGARA_LABEL(neg) : String(neg).toUpperCase();
  }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function siapkan(S) {
    if (!S.ln) S.ln = { neg: 'id', masuk: -1, batas: -1, ban: {} };
    if (!S.ln.visa) S.ln.visa = {};
    if (!S.ln.warga) S.ln.warga = {};
    if (!S.ln.tinggal) S.ln.tinggal = {};
    return S.ln;
  }
  function punyaPaspor(S) {
    var LN = g.KK_LN;
    return !!(LN && LN.punyaPaspor && LN.punyaPaspor(S));
  }

  /* status: 'warga' | 'siap' | 'proses' | 'ditolak' | 'belum' */
  function statusVisa(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id') return 'warga';
    var w = ln.warga[neg];
    if (w && w.status === 'warga') return 'warga';
    var v = ln.visa[neg];
    if (!v) return 'belum';
    if (v.status === 'siap' || v.status === 'ditolak' || v.status === 'proses') return v.status;
    return 'belum';
  }
  function wargaNegara(S) {
    if (!S || !S.ln || !S.ln.warga) return 'id';
    var keys = Object.keys(S.ln.warga);
    for (var i = 0; i < keys.length; i++) {
      if (S.ln.warga[keys[i]] && S.ln.warga[keys[i]].status === 'warga') return keys[i];
    }
    return 'id';
  }
  function isWargaAsing(S) { return wargaNegara(S) !== 'id'; }

  function infoNegara(S, neg) {
    var t = tingkat(neg), b = BIAYA[t], ln = siapkan(S);
    var tinggal = ln.tinggal[neg] || 0;
    var w = ln.warga[neg] || null;
    var st = statusVisa(S, neg);
    var v = ln.visa[neg] || null;
    return {
      neg: neg, nama: namaNeg(neg), tingkat: t, status: st,
      biayaVisa: b.tinggal, tungguVisa: b.tungguTinggal,
      sisaVisa: v && v.status === 'proses' ? Math.max(0, v.selesai - (S.hari || 0)) : 0,
      hariTinggal: tinggal, syaratWarga: tinggal >= SYARAT_WARGA_HARI,
      biayaWarga: b.warga, tungguWarga: b.tungguWarga,
      wargaStatus: w ? w.status : null,
      sisaWarga: w && w.status === 'proses' ? Math.max(0, w.selesai - (S.hari || 0)) : 0,
      punyaPaspor: punyaPaspor(S)
    };
  }

  /* cek apakah boleh pindah domisili ke negara ini */
  function cekPindah(S, neg) {
    if (!neg || neg === 'id') return { ok: true };
    if (!punyaPaspor(S)) return { ok: false, teks: 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi) untuk pindah ke ' + namaNeg(neg) + '.' };
    var st = statusVisa(S, neg);
    if (st === 'warga' || st === 'siap') return { ok: true };
    var inf = infoNegara(S, neg);
    if (st === 'proses') return { ok: false, teks: 'Visa tinggal ' + inf.nama + ' masih diproses (' + inf.sisaVisa + ' hari lagi).' };
    return { ok: false, teks: 'Butuh visa tinggal ' + inf.nama + ' dulu. Ajukan di Layanan Warga → Imigrasi (biaya ' + rp(inf.biayaVisa) + ', tunggu ~' + inf.tungguVisa + ' hari).' };
  }

  function bisaPindahLN(S, neg) { return cekPindah(S, neg).ok; }

  function bayar(S, jml, ket) {
    var UANG = g.KK_UANG;
    if (!UANG || !UANG.bayarPilihan) return 'Sistem pembayaran belum siap.';
    var by = UANG.bayarPilihan(S, jml, ket, S._metodeBayar || 'bank', { rp: true });
    if (by !== true && !S._metodeBayar) by = UANG.bayarPilihan(S, jml, ket, 'dompet', { rp: true });
    return by === true ? true : 'Saldo belum cukup untuk ' + rp(jml) + ' (' + ket + ').';
  }

  function ajukanVisa(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id') return 'Warga Indonesia tidak perlu visa di Indonesia.';
    if (!punyaPaspor(S)) return 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi).';
    var st = statusVisa(S, neg);
    if (st === 'warga') return 'Kamu sudah warga negara ' + namaNeg(neg) + '.';
    if (st === 'siap') return 'Visa tinggal ' + namaNeg(neg) + ' sudah aktif.';
    if (st === 'proses') return 'Visa tinggal ' + namaNeg(neg) + ' sedang diproses.';
    var inf = infoNegara(S, neg);
    var by = bayar(S, inf.biayaVisa, 'Visa tinggal ' + inf.nama);
    if (by !== true) return by;
    ln.visa[neg] = { status: 'proses', mulai: S.hari || 0, selesai: (S.hari || 0) + inf.tungguVisa };
    return { ok: true, menit: 60, teks: '🛂 Visa tinggal ' + inf.nama + ' diajukan (' + rp(inf.biayaVisa) + '). Selesai dalam ~' + inf.tungguVisa + ' hari.' };
  }

  function ajukanWarga(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id' || !neg) return 'Pilih negara tujuan dulu.';
    if (!punyaPaspor(S)) return 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi).';
    var inf = infoNegara(S, neg);
    if (inf.status === 'warga') return 'Kamu sudah warga negara ' + inf.nama + '.';
    if (inf.wargaStatus === 'proses') return 'Permohonan kewarganegaraan ' + inf.nama + ' sedang diproses (' + inf.sisaWarga + ' hari lagi).';
    if (inf.status !== 'siap') return 'Visa tinggal ' + inf.nama + ' harus aktif dulu sebelum mengajukan kewarganegaraan.';
    if (!inf.syaratWarga) return 'Syarat kewarganegaraan ' + inf.nama + ': tinggal minimal 5 tahun. Baru ' + Math.floor(inf.hariTinggal / 365) + ' tahun ' + (Math.floor(inf.hariTinggal % 365)) + ' hari.';
    var by = bayar(S, inf.biayaWarga, 'Kewarganegaraan ' + inf.nama);
    if (by !== true) return by;
    ln.warga[neg] = { status: 'proses', mulai: S.hari || 0, selesai: (S.hari || 0) + inf.tungguWarga };
    return { ok: true, menit: 90, teks: '🏅 Permohonan kewarganegaraan ' + inf.nama + ' diajukan (' + rp(inf.biayaWarga) + '). Proses ~' + inf.tungguWarga + ' hari.' };
  }

  /* dipanggil tiap hari: naikkan hari tinggal, selesaikan visa & kewarganegaraan */
  function tickHari(S, nBaru, kabar) {
    if (!S) return;
    var ln = siapkan(S);
    kabar = kabar || [];
    Object.keys(ln.visa).forEach(function (neg) {
      var v = ln.visa[neg];
      if (v && v.status === 'proses' && nBaru >= v.selesai) {
        var rep = (S.eko && S.eko.reputasi != null) ? S.eko.reputasi : 50;
        var macet = !!(S.eko && S.eko.pinjol);
        var peluangTolak = macet ? 0.35 : (rep >= 80 ? 0 : (tingkat(neg) === 'maju' ? 0.12 : 0.05));
        if (Math.random() < peluangTolak) {
          v.status = 'ditolak';
          kabar.push('❌ Pengajuan visa tinggal ' + namaNeg(neg) + ' ditolak pihak imigrasi. Kamu bisa ajukan ulang.');
        } else {
          v.status = 'siap';
          kabar.push('🛂 Visa tinggal ' + namaNeg(neg) + ' sudah jadi! Kamu sekarang bisa pindah domisili ke sana.');
        }
      }
    });
    Object.keys(ln.warga).forEach(function (neg) {
      var w = ln.warga[neg];
      if (w && w.status === 'proses' && nBaru >= w.selesai) {
        w.status = 'warga';
        w.sejak = nBaru;
        var R = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null;
        if (R && R.paspor) R.paspor.punya = false;
        if (R) R.pasporAsing = { punya: true, neg: neg, namaNeg: namaNeg(neg), terbit: nBaru };
        if (S.ojek && S.ojek.online && g.KK_OJEK && g.KK_OJEK.offline) g.KK_OJEK.offline(S, true);
        kabar.push('🏅 Kamu resmi jadi warga negara ' + namaNeg(neg) + '! Paspor ' + namaNeg(neg) + ' otomatis terbit, sementara Paspor RI & layanan WNI (ojol, KTP, RT, koperasi) ditutup.');
      }
    });
    /* hitung hari tinggal: hari ketika rumah ada di negara itu & visa tinggal aktif */
    var rw = S.rumah && S.rumah.wilayah;
    var negRumah = rw && rw.kabId && g.KK_LN && g.KK_LN.negaraKab ? g.KK_LN.negaraKab(rw.kabId) : 'id';
    if (negRumah && negRumah !== 'id') {
      var st = statusVisa(S, negRumah);
      if (st === 'siap' || st === 'warga') ln.tinggal[negRumah] = (ln.tinggal[negRumah] || 0) + 1;
    }
    return kabar;
  }

  /* Data ekonomi dasar (UMK, kos, makan dalam nilai Rupiah game) & daftar ibu kota negara untuk mulai di luar negeri */
  var IBU_KOTA_PREF = {
    sg: 'sg_singapura', my: 'my_kl', bn: 'bn_bandar', tl: 'tl_dili', th: 'th_bangkok', mm: 'mm_yangon',
    la: 'la_vientiane', kh: 'kh_phnompenh', vn: 'vn_hanoi', ph: 'ph_manila',
    jp: 'jp_tokyo', kr: 'kr_seoul', cn: 'cn_beijing', tw: 'tw_taipei', hk: 'hk_hongkong', mo: 'mo_makau', mn: 'mn_ulaanbaatar', kp: 'kp_pyongyang',
    bd: 'bd_dhaka', 'in': 'in_delhi', pk: 'pk_islamabad', np: 'np_kathmandu', bt: 'bt_thimphu', lk: 'lk_colombo', mv: 'mv_male', af: 'af_kabul',
    kz: 'kz_astana', uz: 'uz_tashkent', kg: 'kg_bishkek', tj: 'tj_dushanbe', tm: 'tm_ashgabat',
    ir: 'ir_tehran', iq: 'iq_baghdad', kw: 'kw_kuwait', jo: 'jo_amman', sa: 'sa_riyadh', ae: 'ae_abudhabi', qa: 'qa_doha', bh: 'bh_manama', om: 'om_muscat', ye: 'ye_sanaa', sy: 'sy_damaskus', lb: 'lb_beirut', ps: 'ps_ramallah',
    az: 'az_baku', ge: 'ge_tbilisi', am: 'am_yerevan',
    tr: 'tr_ankara', cy: 'cy_nicosia', gr: 'gr_athena', bg: 'bg_sofia', ro: 'ro_bukares',
    rs: 'rs_beograd', mk: 'mk_skopje', al: 'al_tirana', me: 'me_podgorica', ba: 'ba_sarajevo', hr: 'hr_zagreb', si: 'si_ljubljana',
    hu: 'hu_budapest', at: 'at_wina', cz: 'cz_praha', sk: 'sk_bratislava', pl: 'pl_warsawa',
    de: 'de_berlin', ch: 'ch_bern', li: 'li_vaduz', it: 'it_roma', va: 'va_vatikan', sm: 'sm_sanmarino', mt: 'mt_valletta',
    nl: 'nl_amsterdam', be: 'be_brussel', lu: 'lu_luksemburg', fr: 'fr_paris', mc: 'mc_monako', ad: 'ad_andorra',
    es: 'es_madrid', pt: 'pt_lisbon', gb: 'gb_london', ie: 'ie_dublin',
    dk: 'dk_kopenhagen', se: 'se_stockholm', no: 'no_oslo', fi: 'fi_helsinki', is: 'is_reykjavik',
    lt: 'lt_vilnius', lv: 'lv_riga', ee: 'ee_tallinn', ua: 'ua_kyiv', md: 'md_chisinau', by: 'by_minsk', ru: 'ru_moskow',
    /* Afrika Utara */
    eg: 'eg_kairo', ma: 'ma_rabat', dz: 'dz_algiers', tn: 'tn_tunis', ly: 'ly_tripoli', sd: 'sd_khartoum', mr: 'mr_nouakchott',
    /* Afrika Barat */
    ng: 'ng_abuja', gh: 'gh_accra', ci: 'ci_yamoussoukro', sn: 'sn_dakar', ml: 'ml_bamako', bf: 'bf_ouagadougou', ne: 'ne_niamey',
    gn: 'gn_conakry', gw: 'gw_bissau', sl: 'sl_freetown', lr: 'lr_monrovia', tg: 'tg_lome', bj: 'bj_portonovo', gm: 'gm_banjul', cv: 'cv_praia',
    /* Afrika Timur */
    ke: 'ke_nairobi', tz: 'tz_dodoma', ug: 'ug_kampala', et: 'et_addis', rw: 'rw_kigali', bi: 'bi_gitega', so: 'so_mogadishu',
    dj: 'dj_djibouti', er: 'er_asmara', ss: 'ss_juba', mg: 'mg_antananarivo', mu: 'mu_portlouis', km: 'km_moroni', sc: 'sc_victoria',
    mw: 'mw_lilongwe', mz: 'mz_maputo', zm: 'zm_lusaka', zw: 'zw_harare',
    /* Afrika Tengah */
    cd: 'cd_kinshasa', cg: 'cg_brazzaville', cm: 'cm_yaounde', ga: 'ga_libreville', gq: 'gq_malabo', td: 'td_ndjamena', cf: 'cf_bangui', st: 'st_saotome', ao: 'ao_luanda',
    /* Afrika Selatan */
    za: 'za_pretoria', na: 'na_windhoek', bw: 'bw_gaborone', sz: 'sz_mbabane', ls: 'ls_maseru',
    /* Amerika Utara */
    us: 'us_washington', ca: 'ca_toronto', mx: 'mx_cdmx',
    /* Amerika Tengah */
    gt: 'gt_guatemala', bz: 'bz_belmopan', sv: 'sv_sansalvador', hn: 'hn_tegucigalpa', ni: 'ni_managua', cr: 'cr_sanjose', pa: 'pa_panama',
    /* Karibia */
    cu: 'cu_havana', jm: 'jm_kingston', ht: 'ht_portauprince', do: 'do_santodomingo', bs: 'bs_nassau', tt: 'tt_portofspain', bb: 'bb_bridgetown',
    lc: 'lc_castries', vc: 'vc_kingstown', gd: 'gd_stgeorges', ag: 'ag_stjohns', dm: 'dm_roseau', kn: 'kn_basseterre',
    /* Amerika Selatan */
    co: 'co_bogota', ve: 've_caracas', gy: 'gy_georgetown', sr: 'sr_paramaribo', ec: 'ec_quito', pe: 'pe_lima',
    br: 'br_brasilia', bo: 'bo_lapaz', py: 'py_asuncion', cl: 'cl_santiago', ar: 'ar_buenosaires', uy: 'uy_montevideo',
    /* Oseania & Pasifik */
    au: 'au_sydney', nz: 'nz_wellington', pg: 'pg_portmoresby', fj: 'fj_suva', sb: 'sb_honiara', vu: 'vu_portvila', nc: 'nc_noumea',
    ws: 'ws_apia', to: 'to_nukualofa', tv: 'tv_funafuti', pf: 'pf_papeete', ck: 'ck_avarua', nu: 'nu_alofi', 'as': 'as_pagopago',
    pw: 'pw_ngerulmud', fm: 'fm_palikir', mh: 'mh_majuro', ki: 'ki_tarawa', nr: 'nr_yaren', gu: 'gu_hagatna', mp: 'mp_saipan',
    /* Pelengkap 195/195 PBB, Kepulauan Dunia & Antartika */
    il: 'il_telaviv', xk: 'xk_pristina', fo: 'fo_torshavn', gi: 'gi_gibraltar', sj: 'sj_longyearbyen', gl: 'gl_nuuk', bm: 'bm_hamilton',
    pr: 'pr_sanjuan', ky: 'ky_georgetown', aw: 'aw_oranjestad', cw: 'cw_willemstad', gp: 'gp_pointeapitre', gf: 'gf_cayenne', fk: 'fk_stanley',
    re: 're_saintdenis', eh: 'eh_laayoune', aq: 'aq_mcmurdo'
  };
  var EKO_KHUSUS = {
    sg: { umk: 26000000, kos: 6500000, makan: 75000 },
    jp: { umk: 24000000, kos: 5200000, makan: 70000 },
    kr: { umk: 22000000, kos: 4800000, makan: 65000 },
    ch: { umk: 45000000, kos: 11000000, makan: 140000 },
    no: { umk: 38000000, kos: 9000000, makan: 120000 },
    gb: { umk: 30000000, kos: 8500000, makan: 100000 },
    de: { umk: 28000000, kos: 7200000, makan: 90000 },
    fr: { umk: 27000000, kos: 7500000, makan: 95000 },
    nl: { umk: 28000000, kos: 7800000, makan: 95000 },
    ae: { umk: 25000000, kos: 6500000, makan: 80000 },
    sa: { umk: 18000000, kos: 4200000, makan: 55000 },
    my: { umk: 6500000, kos: 1400000, makan: 25000 },
    th: { umk: 5200000, kos: 1200000, makan: 22000 },
    vn: { umk: 4200000, kos: 950000, makan: 18000 },
    ph: { umk: 4600000, kos: 1100000, makan: 20000 },
    cn: { umk: 11000000, kos: 2600000, makan: 35000 },
    tr: { umk: 8500000, kos: 2200000, makan: 35000 },
    ru: { umk: 9500000, kos: 2400000, makan: 38000 }
  };
  function infoEkonomiNegara(neg, S) {
    var LN = g.KK_LN;
    if (LN && LN.umrNegara && neg && neg !== 'id') {
      var u = LN.umrNegara(S || null, neg);
      /* Sewa dasar ~42% UMR bulanan (kos/shared ~65%-nya = ~27% UMR); makan lokal ~1 jam UMR (~UMR/170) */
      var kos = Math.max(500000, Math.round(u.rp * 0.42 / 25000) * 25000);
      var makan = Math.max(10000, Math.round(u.rp / 170 / 1000) * 1000);
      return { umk: u.rp, umrLokal: u.lokal, mata: u.mata, formatUmr: u.format, tahun: u.tahun, kos: kos, makan: makan };
    }
    if (EKO_KHUSUS[neg]) return EKO_KHUSUS[neg];
    if (MAJU[neg]) return { umk: 22000000, kos: 5500000, makan: 75000 };
    return { umk: 5500000, kos: 1300000, makan: 24000 };
  }
  function daftarIbuKotaNegara(S) {
    var W = g.KK_WILAYAH, R = g.KK_RUTE;
    if (!W || !W.daftarProvinsiList) return [];
    var provAll = W.daftarProvinsiList(true);
    var perNeg = {};
    provAll.forEach(function (p) {
      var nk = p.negara || 'id';
      if (nk === 'id' || perNeg[nk]) return;
      var pref = IBU_KOTA_PREF[nk];
      var kabId = (pref && W.semuaKab && W.semuaKab[pref]) ? pref : null;
      if (!kabId) {
        var kabs = W.daftarKab ? W.daftarKab(p.id) : [];
        if (kabs.length) kabId = kabs[0].id;
      }
      if (!kabId) return;
      var rk = R && R.kota && R.kota[kabId];
      var ek = infoEkonomiNegara(nk, S);
      perNeg[nk] = {
        id: kabId,
        nama: (rk && rk.nama) ? rk.nama : ((W.semuaKab[kabId] && W.semuaKab[kabId].nama) || kabId),
        provinsi: namaNeg(nk),
        negara: nk,
        benua: /^(tr|cy|gr|bg|ro|rs|mk|al|me|ba|hr|si|hu|at|cz|sk|pl|de|ch|li|it|va|sm|mt|nl|be|lu|fr|mc|ad|es|pt|gb|ie|dk|se|no|fi|is|lt|lv|ee|ua|md|by|ru|xk|fo|gi|sj)$/.test(nk) ? 'Eropa'
          : /^(eg|ma|dz|tn|ly|sd|mr|ng|gh|ci|sn|ml|bf|ne|gn|gw|sl|lr|tg|bj|gm|cv|ke|tz|ug|et|rw|bi|so|dj|er|ss|mg|mu|km|sc|mw|mz|zm|zw|cd|cg|cm|ga|gq|td|cf|st|ao|za|na|bw|sz|ls|re|eh)$/.test(nk) ? 'Afrika'
          : /^(us|ca|mx|gt|bz|sv|hn|ni|cr|pa|cu|jm|ht|do|bs|tt|bb|lc|vc|gd|ag|dm|kn|co|ve|gy|sr|ec|pe|br|bo|py|cl|ar|uy|gl|bm|pr|ky|aw|cw|gp|gf|fk)$/.test(nk) ? 'Amerika'
          : /^(au|nz|pg|fj|sb|vu|nc|ws|to|tv|pf|ck|nu|as|pw|fm|mh|ki|nr|gu|mp|aq)$/.test(nk) ? 'Oseania'
          : 'Asia',
        umk: ek.umk, umrLokal: ek.umrLokal, formatUmr: ek.formatUmr, mata: ek.mata, kos: ek.kos, makan: ek.makan, zona: 2
      };
    });
    return Object.keys(perNeg).map(function (k) { return perNeg[k]; });
  }

  g.KK_VISA = {
    MAJU: MAJU, BIAYA: BIAYA, SYARAT_WARGA_HARI: SYARAT_WARGA_HARI,
    tingkat: tingkat, statusVisa: statusVisa, wargaNegara: wargaNegara, isWargaAsing: isWargaAsing,
    infoNegara: infoNegara, cekPindah: cekPindah, bisaPindahLN: bisaPindahLN,
    ajukanVisa: ajukanVisa, ajukanWarga: ajukanWarga, tickHari: tickHari,
    infoEkonomiNegara: infoEkonomiNegara, daftarIbuKotaNegara: daftarIbuKotaNegara
  };
})(typeof window !== 'undefined' ? window : globalThis);
