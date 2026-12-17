/* pasar_kendaraan.js — P613 (Tahap 7): Katalog & Pasar Kendaraan Realistis Per Negara + Sistem Impor/Inden, Pajak & Ongkir */
(function (g) {
  'use strict';

  var ASAL_INFO = {
    id: { nama: 'Indonesia', bendera: '🇮🇩', wilayah: 'asean' },
    jp: { nama: 'Jepang', bendera: '🇯🇵', wilayah: 'jp' },
    de: { nama: 'Jerman', bendera: '🇩🇪', wilayah: 'eu' },
    fr: { nama: 'Prancis', bendera: '🇫🇷', wilayah: 'eu' },
    it: { nama: 'Italia', bendera: '🇮🇹', wilayah: 'eu' },
    gb: { nama: 'Inggris', bendera: '🇬🇧', wilayah: 'gb' },
    se: { nama: 'Swedia', bendera: '🇸🇪', wilayah: 'eu' },
    cz: { nama: 'Ceko', bendera: '🇨🇿', wilayah: 'eu' },
    es: { nama: 'Spanyol', bendera: '🇪🇸', wilayah: 'eu' },
    ro: { nama: 'Rumania', bendera: '🇷🇴', wilayah: 'eu' },
    at: { nama: 'Austria', bendera: '🇦🇹', wilayah: 'eu' },
    kr: { nama: 'Korea Selatan', bendera: '🇰🇷', wilayah: 'kr' },
    cn: { nama: 'Tiongkok', bendera: '🇨🇳', wilayah: 'cn' },
    tw: { nama: 'Taiwan', bendera: '🇹🇼', wilayah: 'tw' },
    us: { nama: 'Amerika Serikat', bendera: '🇺🇸', wilayah: 'us' },
    in: { nama: 'India', bendera: '🇮🇳', wilayah: 'sa' },
    my: { nama: 'Malaysia', bendera: '🇲🇾', wilayah: 'asean' },
    th: { nama: 'Thailand', bendera: '🇹🇭', wilayah: 'asean' },
    vn: { nama: 'Vietnam', bendera: '🇻🇳', wilayah: 'asean' },
    tr: { nama: 'Turki', bendera: '🇹🇷', wilayah: 'eu' }
  };

  var BLOK_NEGARA = {
    id: 'asean', my: 'asean', sg: 'asean', th: 'asean', vn: 'asean', ph: 'asean', bn: 'asean', kh: 'asean', la: 'asean', mm: 'asean', tl: 'asean',
    de: 'eu', fr: 'eu', it: 'eu', nl: 'eu', be: 'eu', es: 'eu', pt: 'eu', at: 'eu', ch: 'eu', pl: 'eu', cz: 'eu', sk: 'eu', hu: 'eu', ro: 'eu', bg: 'eu', gr: 'eu', hr: 'eu', si: 'eu', rs: 'eu', ba: 'eu', me: 'eu', mk: 'eu', al: 'eu', dk: 'eu', se: 'eu', no: 'eu', fi: 'eu', is: 'eu', lt: 'eu', lv: 'eu', ee: 'eu', ie: 'eu', cy: 'eu', lu: 'eu', mt: 'eu', tr: 'eu',
    gb: 'gb', uk: 'gb',
    jp: 'jp', kr: 'kr', kp: 'cn', cn: 'cn', tw: 'tw', mn: 'cn',
    in: 'sa', pk: 'sa', bd: 'sa', lk: 'sa', np: 'sa', bt: 'sa', mv: 'sa',
    ae: 'me', sa: 'me', qa: 'me', kw: 'me', bh: 'me', om: 'me', jo: 'me', lb: 'me', iq: 'me', ir: 'me', sy: 'me', ye: 'me', ps: 'me',
    kz: 'ca', uz: 'ca', kg: 'ca', tj: 'ca', tm: 'ca', af: 'ca', az: 'ca', ge: 'ca', am: 'ca',
    us: 'us', ca: 'us', mx: 'us', gt: 'us', bz: 'us', sv: 'us', hn: 'us', ni: 'us', cr: 'us', pa: 'us',
    cu: 'us', jm: 'us', ht: 'us', do: 'us', bs: 'us', tt: 'us', bb: 'us', lc: 'us', vc: 'us', gd: 'us', ag: 'us', dm: 'us', kn: 'us',
    co: 'us', ve: 'us', gy: 'us', sr: 'us', ec: 'us', pe: 'us', br: 'us', bo: 'us', py: 'us', cl: 'us', ar: 'us', uy: 'us',
    au: 'jp', nz: 'jp', pg: 'asean', fj: 'jp', sb: 'jp', vu: 'jp', nc: 'eu', ws: 'jp', to: 'jp', tv: 'jp', pf: 'eu', ck: 'jp', nu: 'jp', 'as': 'us', pw: 'jp', fm: 'jp', mh: 'jp', ki: 'jp', nr: 'jp', gu: 'us', mp: 'us',
    il: 'eu', xk: 'eu', fo: 'eu', gi: 'gb', sj: 'eu', gl: 'eu', bm: 'us', pr: 'us', ky: 'us', aw: 'us', cw: 'us', gp: 'eu', gf: 'eu', fk: 'gb', re: 'eu', eh: 'me', aq: 'us'
  };

  function wilayahNegara(neg) {
    return BLOK_NEGARA[neg || 'id'] || 'global';
  }

  /* Klasifikasi otomatis negara asal & pasar lokal untuk seluruh model lama di nyata.js */
  function deteksiAsal(item) {
    if (item && item.asal) return item.asal;
    var nm = String((item && item.nama) || '').toLowerCase();
    var id = String((item && item.id) || '').toLowerCase();
    if (/bmw|mercedes|merc|porsche|audi|volkswagen|vw /.test(nm) || /^bmw|^merc|^porsche|^audi|^vw_/.test(id)) return 'de';
    if (/ferrari|lamborghini|vespa|ducati|piaggio|fiat|alfa /.test(nm) || /^ferrari|^huracan|^aventador|^vespa|^scrambler|^monster/.test(id)) return 'it';
    if (/rolls-royce|mclaren|land rover|triumph|mini /.test(nm) || /^phantom|^cullinan|^mclaren/.test(id)) return 'gb';
    if (/peugeot|renault|citroen/.test(nm)) return 'fr';
    if (/volvo/.test(nm)) return 'se';
    if (/skoda|škoda/.test(nm)) return 'cz';
    if (/ktm/.test(nm)) return 'at';
    if (/tesla|ford|chevrolet|harley/.test(nm) || /^model3|^ranger|^colorado/.test(id)) return 'us';
    if (/hyundai|kia/.test(nm) || /^ioniq|^stargazer|^creta|^palisade|^staria|^k2700/.test(id)) return 'kr';
    if (/wuling|byd|chery|omoda|dfsk|geely|cfmoto/.test(nm) || /^airev|^binguo|^cloud|^byd|^omoda|^dfsk/.test(id)) return 'cn';
    if (/tvs|tata|bajaj|mahindra|royal enfield|hero|maruti/.test(nm) || /^dazz|^tata/.test(id)) return 'in';
    if (/perodua|proton|modenas|aveta|wmoto/.test(nm)) return 'my';
    if (/gpx/.test(nm)) return 'th';
    if (/vinfast/.test(nm)) return 'vn';
    if (/alva/.test(nm)) return 'id';
    if (/sym|kymco/.test(nm)) return 'tw';
    if (/togg/.test(nm)) return 'tr';
    return 'jp';
  }

  function pasarModel(item, tipe) {
    if (item && Array.isArray(item.pasar) && item.pasar.length) return item.pasar;
    var asal = deteksiAsal(item);
    var id = String((item && item.id) || '').toLowerCase();
    var nm = String((item && item.nama) || '').toLowerCase();
    var kelas = (item && item.kelas) || '';

    /* Mobil/motor LCGC & pasar khusus ASEAN/Indonesia (Avanza, Calya, Sigra, Brio, Agya, Ayla, GranMax, Carry, BeAT, Vario, Supra, Mio, dll) */
    if (tipe === 'mobil') {
      if (asal === 'de' || asal === 'it' || asal === 'gb' || asal === 'fr' || asal === 'se' || asal === 'cz') {
        if (kelas === 'sultan' || /bmw|merc|porsche|audi|ferrari|lamborghini|mclaren|rolls/.test(nm)) {
          return ['eu', 'gb', 'us', 'me', 'jp', 'kr', 'sg', 'cn', 'id'];
        }
        return ['eu', 'gb', 'me'];
      }
      if (asal === 'us') {
        if (/tesla/.test(nm)) return ['us', 'eu', 'gb', 'cn', 'jp', 'kr', 'sg', 'me', 'id', 'my', 'th'];
        if (/ranger|colorado/.test(nm)) return ['us', 'asean', 'me', 'sa'];
        return ['us', 'eu', 'gb', 'me'];
      }
      if (asal === 'kr') {
        if (/stargazer|creta/.test(nm)) return ['asean', 'sa', 'kr', 'me'];
        return ['kr', 'eu', 'gb', 'us', 'me', 'asean'];
      }
      if (asal === 'cn') {
        if (/byd|omoda/.test(nm)) return ['cn', 'asean', 'eu', 'gb', 'me', 'ca', 'jp'];
        return ['cn', 'asean', 'ca'];
      }
      if (asal === 'in') return ['sa', 'asean'];
      /* Mobil Jepang: pisahkan model lokal ASEAN (LCGC/MPV/pikap) vs model global */
      if (/agya|ayla|calya|sigra|brio|avanza|xenia|veloz|rush|terios|brv|xpander|ertiga|xl7|innova|zenix|granmax|carry|l300|traga|t120|formo|karimun|raize|rocky|wrv|cityhb|jazz/.test(id + ' ' + nm)) {
        return ['asean', 'sa'];
      }
      if (/alphard|vellfire|lexus|landcruiser|hiace|fortuner|pajero|hilux|triton|dmax|navara/.test(id + ' ' + nm)) {
        return ['jp', 'asean', 'me', 'sa', 'ca'];
      }
      /* Model global Jepang (Civic, Camry, CR-V, HR-V, Yaris Cross, Mazda 3, GR86, Jimny, Corolla, Kicks) */
      return ['jp', 'asean', 'eu', 'gb', 'us', 'me', 'kr', 'cn'];
    }

    /* Motor */
    if (asal === 'de' || asal === 'it' || asal === 'gb' || asal === 'at') {
      if (/vespa/.test(nm)) return ['eu', 'gb', 'asean', 'jp', 'kr', 'tw', 'us', 'me'];
      return ['eu', 'gb', 'us', 'jp', 'me', 'sg', 'id', 'my', 'th'];
    }
    if (asal === 'in') return ['sa', 'asean'];
    if (asal === 'id') return ['id', 'asean'];
    if (asal === 'cn') return ['cn', 'asean', 'eu'];
    if (asal === 'jp') {
      if (kelas === 'moge' || /xmax|forza|pcx|nmax|adv|cbr|r15|mt25|ninja|zx25|gsx|crf|wr155|klx|rebel|africa|goldwing|tmax|z900|mt09/.test(id + ' ' + nm)) {
        return ['jp', 'asean', 'eu', 'gb', 'us', 'tw', 'kr', 'me'];
      }
      /* Bebek & skutik harian khas Asia Tenggara (BeAT, Supra, Revo, Vario, Mio, Scoopy, Genio, Fazzio, Filano, Stylo, Lexi, Nex, Address, Satria, MX King) */
      return ['asean', 'jp', 'tw', 'sa'];
    }
    return [asal, wilayahNegara(asal)];
  }

  /* Faktor harga OTR lokal realistis dibanding baseline harga OTR Indonesia */
  function faktorHargaLokal(neg, asal, tipe) {
    var w = wilayahNegara(neg);
    if (neg === 'id') return 1.0;
    if (neg === 'sg') return tipe === 'mobil' ? 2.35 : 1.55; /* COE & ARF Singapura sangat tinggi */
    if (neg === 'my') return asal === 'my' ? 0.85 : 0.96;
    if (neg === 'th') return asal === 'th' ? 0.88 : 0.95;
    if (neg === 'in') return asal === 'in' ? 0.82 : 1.12;
    if (neg === 'jp') return asal === 'jp' ? 0.84 : 1.05;
    if (neg === 'kr') return asal === 'kr' ? 0.85 : 1.04;
    if (neg === 'cn') return asal === 'cn' ? 0.80 : 1.05;
    if (w === 'eu' || w === 'gb') {
      /* Di Eropa, mobil merek Eropa lebih murah daripada harga CBU di Indonesia (tidak kena PPnBM mewah RI!) */
      if (asal === 'de' || asal === 'fr' || asal === 'it' || asal === 'gb' || asal === 'se' || asal === 'cz' || asal === 'es' || asal === 'ro' || asal === 'at') {
        return tipe === 'mobil' ? 0.72 : 0.78;
      }
      return 0.92;
    }
    if (w === 'me') return 0.86; /* Pajak kendaraan Timur Tengah rendah (VAT 5%–15%) */
    return 0.95;
  }

  /* Tarif pajak bea masuk + VAT/PPnBM impor CBU sesuai negara tujuan & jarak wilayah */
  function aturanImpor(negTujuan, asal, tipe) {
    var wTuj = wilayahNegara(negTujuan);
    var wAsal = (ASAL_INFO[asal] && ASAL_INFO[asal].wilayah) || wilayahNegara(asal);
    var samaBlok = (wTuj === wAsal) || (wTuj === 'gb' && wAsal === 'eu') || (wTuj === 'eu' && wAsal === 'gb');
    var pajakPct, ongkir, hariInden;

    if (samaBlok) {
      /* Impor lintas negara bertetangga / satu kawasan (mis. Indonesia <-> Malaysia/Thailand, atau antar-Eropa) */
      pajakPct = negTujuan === 'sg' ? 0.45 : (wTuj === 'asean' ? 0.18 : 0.15);
      ongkir = tipe === 'mobil' ? 26000000 : 4500000;
      hariInden = tipe === 'mobil' ? 10 : 7;
    } else {
      /* Impor antar-benua / CBU luar kawasan */
      if (negTujuan === 'id') pajakPct = 0.45;          /* Bea masuk + PPnBM + PPh Impor CBU RI */
      else if (negTujuan === 'sg') pajakPct = 0.65;     /* COE + ARF + impor */
      else if (negTujuan === 'in') pajakPct = 0.58;     /* CBU duty India */
      else if (wTuj === 'eu' || wTuj === 'gb') pajakPct = 0.32; /* 10% EU duty + 19% VAT + TÜV/IVA homologasi */
      else if (wTuj === 'me') pajakPct = 0.14;          /* GCC tariff 5% + VAT */
      else if (wTuj === 'jp' || wTuj === 'kr') pajakPct = 0.22;
      else pajakPct = 0.35;
      ongkir = tipe === 'mobil' ? 65000000 : 14000000;
      hariInden = tipe === 'mobil' ? 25 : 16;
    }
    return { pajakPct: pajakPct, ongkir: ongkir, hariInden: hariInden, samaBlok: samaBlok };
  }

  function negaraSekarang(S) {
    if (g.KK_LN && g.KK_LN.negaraAktif) return g.KK_LN.negaraAktif(S) || 'id';
    return 'id';
  }

  function infoPasar(S, item, tipe, negOpt) {
    var neg = negOpt || negaraSekarang(S) || 'id';
    var wNeg = wilayahNegara(neg);
    var asal = deteksiAsal(item);
    var aInf = ASAL_INFO[asal] || { nama: asal.toUpperCase(), bendera: '🌐', wilayah: 'global' };
    var pasar = pasarModel(item, tipe || 'mobil');
    var lokal = (asal === neg) || pasar.indexOf(neg) >= 0 || pasar.indexOf(wNeg) >= 0 || pasar.indexOf('global') >= 0;

    var hargaRef = (item && item.harga) || 0;
    var hargaDasar = Math.round((hargaRef * faktorHargaLokal(neg, asal, tipe || 'mobil')) / (tipe === 'mobil' ? 500000 : 50000)) * (tipe === 'mobil' ? 500000 : 50000);
    if (hargaDasar < 1000000) hargaDasar = hargaRef;

    if (lokal) {
      return {
        neg: neg, asal: asal, asalNama: aInf.nama, bendera: aInf.bendera,
        lokal: true, impor: false,
        hargaDasar: hargaDasar, pajakPct: 0, biayaPajak: 0, biayaOngkir: 0,
        totalHarga: hargaDasar, hariInden: 0,
        labelStatus: aInf.bendera + ' Stok Lokal'
      };
    }
    var imp = aturanImpor(neg, asal, tipe || 'mobil');
    var biayaPajak = Math.round((hargaDasar * imp.pajakPct) / 100000) * 100000;
    var biayaOngkir = imp.ongkir;
    var totalHarga = hargaDasar + biayaPajak + biayaOngkir;
    return {
      neg: neg, asal: asal, asalNama: aInf.nama, bendera: aInf.bendera,
      lokal: false, impor: true,
      hargaDasar: hargaDasar, pajakPct: imp.pajakPct, biayaPajak: biayaPajak, biayaOngkir: biayaOngkir,
      totalHarga: totalHarga, hariInden: imp.hariInden,
      labelStatus: '🚢 Impor ' + aInf.bendera + ' · Inden ' + imp.hariInden + ' hr'
    };
  }

  /* Antrean inden pengiriman kendaraan impor */
  function daftarInden(S) {
    if (!S) return [];
    if (!Array.isArray(S.indenKendaraan)) S.indenKendaraan = [];
    return S.indenKendaraan;
  }

  function catatInden(S, tipe, unit, infPasar, kotaTujuan) {
    var list = daftarInden(S);
    var hariPesan = (S && S.hari) || 0;
    var hariTiba = hariPesan + Math.max(1, (infPasar && infPasar.hariInden) || 14);
    var rec = {
      id: 'ind_' + tipe + '_' + hariPesan + '_' + Math.floor(Math.random() * 9999),
      tipe: tipe,
      nama: unit.nama,
      asal: infPasar.asal,
      asalNama: infPasar.asalNama,
      bendera: infPasar.bendera,
      kotaTujuan: kotaTujuan || (S && S.kota) || 'jakarta',
      hariPesan: hariPesan,
      hariTiba: hariTiba,
      biayaPajak: infPasar.biayaPajak || 0,
      biayaOngkir: infPasar.biayaOngkir || 0,
      unit: unit
    };
    list.push(rec);
    return rec;
  }

  function prosesIndenHarian(S, nBaru) {
    var kabar = [];
    var list = daftarInden(S);
    if (!list.length) return kabar;
    var sisa = [];
    list.forEach(function (it) {
      if (!it || !it.unit) return;
      if (nBaru >= it.hariTiba) {
        it.unit.kotaLokasi = it.kotaTujuan || S.kota;
        if (it.tipe === 'mobil') {
          S.armadaMobil = S.armadaMobil || (S.mobil ? [S.mobil] : []);
          S.armadaMobil.push(it.unit);
          if (!S.mobil) { S.mobilAktif = S.armadaMobil.length - 1; S.mobil = it.unit; }
        } else {
          S.armadaMotor = S.armadaMotor || (S.motor ? [S.motor] : []);
          S.armadaMotor.push(it.unit);
          if (!S.motor) { S.motorAktif = S.armadaMotor.length - 1; S.motor = it.unit; }
        }
        var nmKt = (g.KK_RUTE && g.KK_RUTE.nama) ? g.KK_RUTE.nama(it.unit.kotaLokasi) : it.unit.kotaLokasi;
        kabar.push('🚢 Kendaraan impor ' + (it.bendera || '') + ' ' + it.nama + ' (dari ' + it.asalNama + ') sudah lolos bea cukai & tiba di garasi ' + nmKt + '!');
      } else {
        sisa.push(it);
      }
    });
    S.indenKendaraan = sisa;
    return kabar;
  }

  function namaNegaraDealer(S, negOpt) {
    var neg = negOpt || negaraSekarang(S) || 'id';
    if (g.KK_LN && g.KK_LN.infoMataUangAktif) {
      var im = g.KK_LN.infoMataUangAktif(S, neg);
      if (im && im.namaNegara) return (im.bendera ? im.bendera + ' ' : '') + im.namaNegara;
    }
    var a = ASAL_INFO[neg];
    return a ? (a.bendera + ' ' + a.nama) : '🇮🇩 Indonesia';
  }

  g.KK_PASAR_KEND = {
    ASAL_INFO: ASAL_INFO,
    wilayahNegara: wilayahNegara,
    deteksiAsal: deteksiAsal,
    pasarModel: pasarModel,
    infoPasar: infoPasar,
    daftarInden: daftarInden,
    catatInden: catatInden,
    prosesIndenHarian: prosesIndenHarian,
    namaNegaraDealer: namaNegaraDealer
  };
})(window);
