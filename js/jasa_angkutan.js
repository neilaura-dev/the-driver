/* jasa_angkutan.js — Mitra Jasa Angkutan Mobil Pikap Bebas (Kontrak Sen–Jum, Order Galon & Kargo, Negosiasi, Terpal Biru, & Kernet) */
(function (g) {
  'use strict';

  var N = g.KK_NYATA, R = g.KK_RUTE, KAL = function () { return g.KK_KAL; }, MOBIL = function () { return g.KK_MOBIL; };
  function rp(n) {
    if (g.KK_UANG && g.KK_UANG.formatUang) return g.KK_UANG.formatUang(n);
    return 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
  }
  function rpPendek(n) {
    n = Math.round(n || 0);
    if (Math.abs(n) >= 1e9) return 'Rp' + (n / 1e9).toFixed(1).replace('.', ',') + 'M';
    if (Math.abs(n) >= 1e6) return 'Rp' + (n / 1e6).toFixed(1).replace('.', ',') + 'jt';
    if (Math.abs(n) >= 1e3) return 'Rp' + Math.round(n / 1e3) + 'rb';
    return 'Rp' + n;
  }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bulat(n, p) { p = p || 5000; return Math.round((n || 0) / p) * p; }
  function fh(S) { return g.KK_SEJARAH ? g.KK_SEJARAH.fh(S) : 1; }
  function namaKota(id) { return (R && R.kota && R.kota[id] && R.kota[id].nama) || id || 'Kota'; }
  function dow(S) { return (KAL() && S) ? KAL().tgl(S.hari).dow : 1; }
  function mnt(S) { return Math.floor((S && S.menit) || 480) % 1440; }

  /* 1. Spesifikasi Nyata Kapasitas Muatan, Galon 19L & Konsumsi BBM Tiap Pikap */
  var KAPASITAS_PIKAP = {
    granmax:      { tonKg: 1000, galonMax: 42, kml: 11, bak: 'Bak 2,35×1,58 m' },
    carry:        { tonKg: 1000, galonMax: 46, kml: 11, bak: 'Flat-Deck Lebar 2,50 m' },
    t120ss:       { tonKg: 900,  galonMax: 40, kml: 12, bak: 'Bak Ringan 2,20 m' },
    formo_pu:     { tonKg: 900,  galonMax: 40, kml: 13, bak: 'Bak Ekonomis 2,28 m' },
    dfsksupercab: { tonKg: 1250, galonMax: 52, kml: 12, bak: 'Bak Extra Lebar 2,47 m' },
    dfskdiesel:   { tonKg: 1300, galonMax: 54, kml: 14, bak: 'Bak Turbo Diesel 2,47 m' },
    tatasuperace: { tonKg: 1000, galonMax: 44, kml: 12, bak: 'Bak Compact 2,63 m' },
    hilux:        { tonKg: 1200, galonMax: 50, kml: 11, bak: 'Bak Hilux Rangga 2,38 m' },
    l300:         { tonKg: 1400, galonMax: 58, kml: 10, bak: 'Bak L300 Legendaris 2,63 m' },
    traga:        { tonKg: 1600, galonMax: 66, kml: 11, bak: 'Bak Ekstra Panjang 2,81 m' },
    k2700:        { tonKg: 1550, galonMax: 64, kml: 10, bak: 'Bak K2700 2,81 m' },
    triton:       { tonKg: 1350, galonMax: 50, kml: 10, bak: 'Bak 4×4 Heavy Duty' },
    dmax_sc:      { tonKg: 1500, galonMax: 56, kml: 11, bak: 'Bak D-Max Diesel 4×4' },
    navara_sc:    { tonKg: 1500, galonMax: 58, kml: 11, bak: 'Bak Navara 4×4 Ladder' }
  };

  function spekPikap(unit) {
    if (!unit) return { tonKg: 1000, galonMax: 42, kml: 11, bbm: 'pertalite', bbmAktif: 'pertalite', tangki: 43, bak: 'Bak Standar' };
    var bid = String(unit.id || '').replace(/-bekas$/, '');
    var sp = KAPASITAS_PIKAP[bid];
    var tonKg = sp ? sp.tonKg : Math.max(850, Math.round((unit.muat || 400) * 2.35));
    var galonMax = sp ? sp.galonMax : Math.max(36, Math.round(tonKg / 22));
    var kml = Math.max(7, +(unit.kml || (sp && sp.kml) || 11));
    var bbm = unit.bbm || 'pertalite';
    return { tonKg: tonKg, galonMax: galonMax, kml: kml, bbm: bbm, bbmAktif: unit.bbmJenisAktif || bbm, tangki: +(unit.tangki || 45), bak: (sp && sp.bak) || 'Bak Pikap' };
  }

  /* 2. Jenis Muatan Nyata + Kebutuhan Terpal Biru */
  var JENIS_MUATAN = {
    galon:      { id: 'galon',      ikon: '💧', nama: 'Air Galon 19L',            satuan: 'galon', kgPerUnit: 20,  butuhTerpal: false, rapuh: 0.25, tarifMult: 1.08, ket: 'Kerjasama depot air galon (bisa 3–5× ret/hari).' },
    dus:        { id: 'dus',        ikon: '📦', nama: 'Dus Kardus & Paket',       satuan: 'dus',   kgPerUnit: 16,  butuhTerpal: true,  rapuh: 0.70, tarifMult: 1.05, ket: 'Wajib tutup terpal biru agar tidak kebasahan.' },
    semen:      { id: 'semen',      ikon: '🧱', nama: 'Sak Semen 50 kg',          satuan: 'sak',   kgPerUnit: 50,  butuhTerpal: true,  rapuh: 0.55, tarifMult: 1.02, ket: 'WAJIB terpal biru! Kena hujan semen langsung mengeras.' },
    elektronik: { id: 'elektronik', ikon: '📺', nama: 'Elektronik & Pecah Belah', satuan: 'peti',  kgPerUnit: 28,  butuhTerpal: true,  rapuh: 1.45, tarifMult: 1.38, ket: 'Muatan bernilai tinggi, wajib terpal biru & pelan di jalan rusak.' },
    drum:       { id: 'drum',       ikon: '🛢️', nama: 'Drum Minyak / Oli 200L',   satuan: 'drum',  kgPerUnit: 185, butuhTerpal: false, rapuh: 0.30, tarifMult: 1.18, ket: 'Muatan berat drum besi; aman tanpa terpal asal terikat kuat.' },
    mesin:      { id: 'mesin',      ikon: '⚙️', nama: 'Mesin Industri & Genset',  satuan: 'unit',  kgPerUnit: 160, butuhTerpal: true,  rapuh: 0.85, tarifMult: 1.32, ket: 'Komponen besi presisi, wajib lindungi terpal biru dari hujan.' },
    pasir:      { id: 'pasir',      ikon: '🪨', nama: 'Pasir & Kerikil Bangunan', satuan: 'm³',    kgPerUnit: 950, butuhTerpal: false, rapuh: 0.05, tarifMult: 0.96, ket: 'Muatan curah bak terbuka, tidak perlu pasang terpal.' },
    kayu:       { id: 'kayu',       ikon: '🪵', nama: 'Kayu Balok & Papan',       satuan: 'ikat',  kgPerUnit: 45,  butuhTerpal: false, rapuh: 0.15, tarifMult: 1.04, ket: 'Balok bangunan / mebel, cukup ikat tambang tanpa terpal.' }
  };

  /* 3. Ratusan Usaha Mitra Nyata (15 sektor × 8 variasi = 120 perusahaan Indonesia) */
  var SEKTOR_USAHA = [
    { jenis: 'galon',      awalan: ['Depot Galon', 'Agen Air Mineral', 'Pabrik Air RO', 'Distributor Galon'],    boss: ['Pak Hendra', 'Bang Yono', 'Bu Sari', 'Mas Rian', 'Koh Ahong', 'Pak Slamet'] },
    { jenis: 'galon',      awalan: ['Sumber Bening', 'Tirta Segar', 'Aqua Barokah', 'Gunung Jernih'],             boss: ['Pak Bambang', 'Mas Adi', 'Bu Dewi', 'Pak Ujang', 'Bang Fahmi', 'Ko Beni'] },
    { jenis: 'dus',        awalan: ['Pabrik Kardus', 'Gudang Kemasan', 'Indopack Karton', 'Nusantara Box'],      boss: ['Bu Ratna', 'Pak Agus', 'Koh David', 'Mba Nia', 'Pak Taufik', 'Mas Ilham'] },
    { jenis: 'dus',        awalan: ['Grosir Sembako', 'UD Pangan Makmur', 'Agen Beras & Minyak', 'Gudang FMCG'],  boss: ['Haji Karim', 'Bu Lilis', 'Pak Wahyu', 'Koh Rudy', 'Bu Yanti', 'Pak Dedi'] },
    { jenis: 'semen',      awalan: ['TB Sinar Jaya', 'TB Sumber Rezeki', 'Material Karya', 'Distributor Semen'],    boss: ['Pak Heri', 'Koh William', 'Bang Jeki', 'Pak Maman', 'Bu Wati', 'Mas Yoga'] },
    { jenis: 'semen',      awalan: ['Toko Bangunan Berkah', 'CV Beton Kuat', 'Gudang Keramik', 'UD Baja Ringan'], boss: ['Pak Ridwan', 'Bang Ucok', 'Bu Erna', 'Pak Karto', 'Mas Bayu', 'Koh Steven'] },
    { jenis: 'elektronik', awalan: ['Gudang Elektronik', 'Sentra AC & Kulkas', 'Audio Visi', 'Distributor TV'],   boss: ['Ko Hendri', 'Bu Michelle', 'Mas Kevin', 'Pak Surya', 'Bu Vera', 'Ko Andre'] },
    { jenis: 'drum',       awalan: ['Depot Oli', 'Agen Pelumas Industri', 'Petro Niaga', 'Suplai BBM Drum'],    boss: ['Pak Darwis', 'Bang Haris', 'Pak Sugeng', 'Ko Benny', 'Pak Hasan', 'Mas Farhan'] },
    { jenis: 'drum',       awalan: ['CV Kimia Jaya', 'Gudang Minyak Sawit', 'Pabrik Cat Warna', 'Lubrikasi ID'], boss: ['Bu Inge', 'Pak Gunawan', 'Mas Denny', 'Pak Toni', 'Ko Ricky', 'Pak Soleh'] },
    { jenis: 'mesin',      awalan: ['Bengkel Bubut', 'Teknik Diesel', 'Sewa Genset Jaya', 'Sparepart Pabrik'],    boss: ['Pak Eko', 'Koh Jimmy', 'Mas Arif', 'Pak Zulkifli', 'Pak Prapto', 'Bang Rahman'] },
    { jenis: 'mesin',      awalan: ['CV Bengkel Las', 'Mesin Pertanian Maju', 'Kompresor Indo', 'Elektro Motor'], boss: ['Pak Teguh', 'Mas Bagus', 'Pak Anwar', 'Bang Oji', 'Pak Widodo', 'Ko Edwin'] },
    { jenis: 'pasir',      awalan: ['Depo Pasir Kali', 'Material Alam', 'Tambang Batu Split', 'Urug Mandiri'],   boss: ['Pak Tarjo', 'Bang Deden', 'Pak Karno', 'Mas Guntur', 'Pak Rojak', 'Bang Iwan'] },
    { jenis: 'kayu',       awalan: ['Panglong Kayu', 'Penggergajian Jati', 'Mebel Jepara CV', 'Kayu Borneo'],     boss: ['Pak Supri', 'Mas Wawan', 'Bu Endang', 'Pak Sabar', 'Ko Tommy', 'Bang Rusli'] },
    { jenis: 'dus',        awalan: ['Konveksi Garment', 'Gudang Tekstil', 'Pabrik Plastik', 'Agen Sepatu'],       boss: ['Bu Fitri', 'Ko Johan', 'Mba Rina', 'Pak Irfan', 'Bu Maya', 'Mas Reza'] },
    { jenis: 'pasir',      awalan: ['Batako & Paving', 'Suplai Proyek Sipil', 'Koral Konstruksi', 'Bata Merah'],  boss: ['Pak Junaedi', 'Bang Asep', 'Pak Marzuki', 'Mas Toro', 'Pak Rohim', 'Bang Syaiful'] }
  ];
  var AKHIR_USAHA = ['Makmur', 'Abadi', 'Sentosa', 'Mandiri', 'Utama', 'Nusantara', 'Sejahtera', 'Bersama'];

  function ambilUsahaByIdx(idx, S) {
    var sec = SEKTOR_USAHA[Math.abs(idx) % SEKTOR_USAHA.length];
    var aw = sec.awalan[Math.floor(Math.abs(idx) / SEKTOR_USAHA.length) % sec.awalan.length];
    var ak = AKHIR_USAHA[Math.floor(Math.abs(idx) / 7) % AKHIR_USAHA.length];
    var negJ = (S && g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var boss = (negJ && negJ !== 'id' && g.KK_NAMA && g.KK_NAMA.acak)
      ? g.KK_NAMA.acak(S, { gender: (Math.abs(idx) % 4 === 0 ? 'cewek' : 'cowok'), negara: negJ })
      : sec.boss[Math.abs(idx * 3 + 1) % sec.boss.length];
    return { id: 'u_' + (idx % 120), nama: aw + ' ' + ak, jenis: sec.jenis, boss: boss };
  }

  /* 4. Nama Singkatan / Panggilan Pemain Alami Indonesia */
  function namaSingkatPemain(S) {
    var st = state(S);
    if (st.panggilan && String(st.panggilan).trim()) return String(st.panggilan).trim().slice(0, 12);
    var full = String((S && S.namaPemain) || 'Bos').trim();
    var kata = full.split(/\s+/)[0] || 'Bos';
    var kl = kata.toLowerCase();
    if (kl === 'ananda' || kl === 'nanda') return 'Nan';
    if (kl === 'muhammad' || kl === 'mohammad') {
      var kata2 = full.split(/\s+/)[1];
      if (kata2) kata = kata2;
      else return 'Mad';
    }
    if (kata.length <= 4) return kata.charAt(0).toUpperCase() + kata.slice(1);
    if (/^[aiueo]/i.test(kata) && /^[bcdfghjklmnpqrstvwxyz][aiueo][bcdfghjklmnpqrstvwxyz]/i.test(kata.slice(1))) {
      var mid = kata.slice(1, 4);
      return mid.charAt(0).toUpperCase() + mid.slice(1).toLowerCase();
    }
    var p = kata.slice(0, 3);
    if (/^[bcdfghjklmnpqrstvwxyz]$/i.test(kata.charAt(3)) && /^[aiueo]/i.test(kata.charAt(2))) p = kata.slice(0, 4);
    return p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
  }

  /* 5. Pool Kernet + Standar Upah Harian Indonesia & Negosiasi Kernet */
  var KANDIDAT_KERNET = [
    { id: 'kr1', nama: 'Udin Saputra',    usia: 23, status: 'sangat_butuh', sifat: 'Lagi butuh kerja banget (siap upah miring)', bonusCepat: 1.00 },
    { id: 'kr2', nama: 'Tono Wijaya',     usia: 31, status: 'senior',       sifat: 'Kernet senior kuat angkat semen & drum',    bonusCepat: 1.18 },
    { id: 'kr3', nama: 'Bayu Pratama',    usia: 21, status: 'sangat_butuh', sifat: 'Anak muda lincah, butuh ongkos harian',     bonusCepat: 1.05 },
    { id: 'kr4', nama: 'Rudi Hartono',    usia: 28, status: 'standar',      sifat: 'Rajin, hafal jalur pasar & gudang',         bonusCepat: 1.10 },
    { id: 'kr5', nama: 'Joko Susanto',    usia: 34, status: 'senior',       sifat: 'Tahan angkut jauh & terampil ikat terpal',  bonusCepat: 1.16 },
    { id: 'kr6', nama: 'Anto Kurniawan',  usia: 25, status: 'standar',      sifat: 'Pekerja lepas jujur & tepat waktu',         bonusCepat: 1.06 },
    { id: 'kr7', nama: 'Maman Surahman',  usia: 27, status: 'sangat_butuh', sifat: 'Butuh uang keluarga, mau diajak lembur',    bonusCepat: 1.04 },
    { id: 'kr8', nama: 'Dedi Setiawan',   usia: 29, status: 'standar',      sifat: 'Tenaga stabil, cocok angkut galon 4+ ret',  bonusCepat: 1.12 }
  ];

  function upahStandarKernet(S, status) {
    if (g.KK_LN && g.KK_LN.negaraAktif && g.KK_LN.umrNegara && g.KK_LN.negaraAktif(S) !== 'id') {
      var uLn = g.KK_LN.umrNegara(S).rp;
      var harianLn = uLn / 26;
      var multSt = status === 'senior' ? 1.15 : status === 'sangat_butuh' ? 0.82 : 0.95;
      return bulat(Math.max(40000, harianLn * multSt), 5000);
    }
    var kotaObj = (g.KK_DIRI && g.KK_DIRI.kota) ? g.KK_DIRI.kota(S) : (N && N.kota || []).filter(function (x) { return x.id === (S && S.kota); })[0];
    var umkF = kotaObj && kotaObj.umk ? Math.max(0.85, Math.min(1.35, kotaObj.umk / 4200000)) : 1;
    var base = status === 'senior' ? 115000 : status === 'sangat_butuh' ? 85000 : 95000;
    return bulat(base * fh(S) * umkF, 5000);
  }

  function state(S) {
    if (!S.angkutanMitra) {
      S.angkutanMitra = {
        panggilan: '',
        terpalBiru: false,
        posisiKota: null,
        reputasi: 10,
        kontrak: null,
        papan: null,
        balikan: null,
        notif: null,
        kernetDipilih: [],
        kernetGaji: {},
        kernetDibayarHari: -1,
        kernetSudahDibayarIds: [],
        aktif: null,
        fase: null,
        total: { trip: 0, galon: 0, tonKg: 0, kotor: 0, biaya: 0, bersih: 0 },
        hariIni: { hari: -1, trip: 0, ritKota: 0, bersih: 0 }
      };
    }
    var st = S.angkutanMitra;
    if (!st.kernetGaji) st.kernetGaji = {};
    if (!Array.isArray(st.kernetDipilih)) st.kernetDipilih = [];
    if (!st.hariIni || st.hariIni.hari !== S.hari) st.hariIni = { hari: S.hari, trip: 0, ritKota: 0, bersih: 0 };
    return st;
  }

  function kernetList(S) {
    var st = state(S);
    var negJ = (S && g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    if (negJ && negJ !== 'id' && g.KK_NAMA && g.KK_NAMA.acak) {
      if (!st.kernetNamaNeg || st.kernetNamaNeg.neg !== negJ) {
        var mapN = {}, sudahK = [];
        KANDIDAT_KERNET.forEach(function (k) {
          var nmK = g.KK_NAMA.acak(S, { gender: 'cowok', negara: negJ, hindari: sudahK });
          sudahK.push(nmK);
          mapN[k.id] = nmK;
        });
        st.kernetNamaNeg = { neg: negJ, map: mapN };
      }
    }
    return KANDIDAT_KERNET.map(function (k) {
      var std = upahStandarKernet(S, k.status);
      var minTerima = bulat(std * (k.status === 'sangat_butuh' ? 0.62 : k.status === 'standar' ? 0.80 : 0.88), 5000);
      var gaji = st.kernetGaji[k.id] != null ? st.kernetGaji[k.id] : std;
      var rasio = gaji / Math.max(1, std);
      var moral = Math.max(0.75, Math.min(1.30, 0.72 + rasio * 0.30));
      var nmKernet = (negJ && negJ !== 'id' && st.kernetNamaNeg && st.kernetNamaNeg.map && st.kernetNamaNeg.map[k.id]) ? st.kernetNamaNeg.map[k.id] : k.nama;
      return {
        id: k.id, nama: nmKernet, usia: k.usia, status: k.status, sifat: k.sifat,
        standar: std, minTerima: minTerima, gaji: gaji, bonusCepat: k.bonusCepat,
        moral: moral, terpilih: st.kernetDipilih.indexOf(k.id) !== -1
      };
    });
  }

  function toggleKernet(S, kid) {
    var st = state(S), idx = st.kernetDipilih.indexOf(kid);
    if (idx >= 0) st.kernetDipilih.splice(idx, 1);
    else {
      if (st.kernetDipilih.length >= 4) return 'Maksimal 4 kernet ikut dalam 1 armada pikap.';
      st.kernetDipilih.push(kid);
    }
    return { ok: true };
  }

  function negoKernet(S, kid, nominal) {
    var k = kernetList(S).filter(function (x) { return x.id === kid; })[0];
    if (!k) return 'Kernet tidak ditemukan.';
    nominal = bulat(+nominal || 0, 5000);
    var minAbs = Math.max(30000, bulat(k.standar * 0.4, 5000));
    var fmtRpA = function (v) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, v) : rp(v); };
    if (nominal < minAbs) return k.nama.split(' ')[0] + ' menolak: "Jangan kelewatan murahnya bang, buat makan anak istri gak cukup."';
    if (nominal < k.minTerima) {
      return k.nama.split(' ')[0] + ': "Maaf bang, paling mentok ' + fmtRpA(k.minTerima) + '/hari baru saya bisa ikut angkat-angkat."';
    }
    state(S).kernetGaji[kid] = nominal;
    if (state(S).kernetDipilih.indexOf(kid) === -1 && state(S).kernetDipilih.length < 4) state(S).kernetDipilih.push(kid);
    var ket = nominal > k.standar * 1.15 ? 'Semangat maksimal! Bonus bikin kerja lebih ngebut.' : nominal < k.standar ? 'Sepakat upah hemat (kerjanya sedikit santai).' : 'Sepakat upah standar harian.';
    return { ok: true, teks: '🤝 Deal dengan ' + k.nama.split(' ')[0] + ' di ' + fmtRpA(nominal) + '/hari. ' + ket };
  }

  function totalUpahKernetHariIni(S, perluIds) {
    var st = state(S), list = kernetList(S);
    var ids = perluIds || st.kernetDipilih || [];
    var sudah = st.kernetDibayarHari === S.hari ? (st.kernetSudahDibayarIds || []) : [];
    var totalSemua = 0, belumBayar = 0, kruNama = [];
    ids.forEach(function (id) {
      var k = list.filter(function (x) { return x.id === id; })[0];
      if (!k) return;
      kruNama.push(k.nama.split(' ')[0]);
      totalSemua += k.gaji;
      if (sudah.indexOf(id) === -1) belumBayar += k.gaji;
    });
    return { n: kruNama.length, kruNama: kruNama, totalHarian: totalSemua, belumBayar: belumBayar, list: list.filter(function (x) { return ids.indexOf(x.id) !== -1; }) };
  }

  function durasiMuatBongkar(S, kg, isMuat) {
    var st = state(S), list = kernetList(S).filter(function (x) { return st.kernetDipilih.indexOf(x.id) !== -1; });
    var tenaga = 0.65;
    list.forEach(function (k) { tenaga += k.bonusCepat * k.moral; });
    var base = isMuat ? (28 + Math.round(kg / 55)) : (22 + Math.round(kg / 65));
    return Math.max(8, Math.min(60, Math.round(base / tenaga)));
  }

  /* 6. Perhitungan Biaya Jalan Realistis (BBM terpengaruh muatan, Tol, Kapal, Jemput, Kernet) */
  function lokasiPikapSekarang(S) {
    var st = state(S);
    return st.posisiKota || (S.mobil && S.mobil.kotaLokasi) || S.kota || 'pontianak';
  }

  function cariRuteCepat(asal, tujuan) {
    if (!R || !R.jalur) return null;
    if (asal === tujuan) return { km: acak(8, 22), tol: 0, kapalMobil: 0, ruas: [{ km: 14, kondisi: 'mulus', jalan: 'Jalan Kota' }], simpul: [asal, tujuan], dalamKota: true };
    return R.jalur(asal, tujuan);
  }

  function hitungRincianOrder(S, order, unitOpt) {
    var m = unitOpt || S.mobil, sp = spekPikap(m), st = state(S);
    var posNow = lokasiPikapSekarang(S);
    var bbmPakai = sp.bbmAktif || sp.bbm;
    var hBbm = (g.KK_MOTOR && g.KK_MOTOR.hargaBbm) ? g.KK_MOTOR.hargaBbm(S, bbmPakai) : (bbmPakai === 'solar' ? 6800 : 10000);
    var jJemput = posNow === order.asal ? null : R.jalur(posNow, order.asal);
    var kmJemput = jJemput ? jJemput.km : 0;
    var jMuat = order.dalamKota ? { km: order.km, tol: 0, kapalMobil: 0, ruas: [{ km: order.km, kondisi: 'mulus' }], simpul: [order.asal, order.tujuan], dalamKota: true } : R.jalur(order.asal, order.tujuan);
    if (!jMuat) return null;
    var overload = Math.max(0, (order.kg - sp.tonKg) / Math.max(1, sp.tonKg));
    var beban = 1 + 0.16 * Math.min(1.4, order.kg / Math.max(1, sp.tonKg)) + overload * 0.25;
    var kmMuat = jMuat.km;
    var literJemput = kmJemput / Math.max(1, sp.kml);
    var literMuat = kmMuat / Math.max(1, sp.kml) * beban;
    var literTotal = literJemput + literMuat;
    var biayaBbm = Math.round(literTotal * hBbm);
    var tol = (jJemput ? (jJemput.tol || 0) : 0) + (jMuat.tol || 0);
    var kapal = (jJemput ? (jJemput.kapalMobil || 0) : 0) + (jMuat.kapalMobil || 0);
    var jam = 0;
    (jJemput ? jJemput.ruas : []).concat(jMuat.ruas).forEach(function (r) {
      if (r.laut) { jam += (r.jam || 2) + 1.5; return; }
      var k = r.kondisi || (r.tol > 0 ? 'tol' : 'mulus');
      var spd = k === 'tol' ? 105 : k === 'mulus' ? 76 : k === 'bergelombang' ? 48 : k === 'rusak' ? 30 : 22;
      if (overload > 0.05) spd *= 0.88;
      jam += r.km / spd;
    });
    if (order.dalamKota) jam = Math.max(0.18, order.km / 45);
    var malam = !order.dalamKota && jam > 11 ? Math.ceil(jam / 10) - 1 : 0;
    var menit = Math.max(10, Math.round((jam + malam * 7) * 60));
    var kotaObj = (N && N.kota || []).filter(function (x) { return x.id === S.kota; })[0];
    var makan = order.dalamKota ? 0 : Math.round(Math.max(1, Math.ceil(menit / 720)) * ((kotaObj && kotaObj.makan) || 15000) * 1.4);
    var inap = malam ? Math.round(malam * 110000 * fh(S)) : 0;
    var kr = totalUpahKernetHariIni(S);
    var sewaTerpal = (JENIS_MUATAN[order.jenis] && JENIS_MUATAN[order.jenis].butuhTerpal && !st.terpalBiru) ? 15000 : 0;
    var biayaLangsung = biayaBbm + tol + kapal + makan + inap + sewaTerpal;
    var biayaDenganKernet = biayaLangsung + kr.belumBayar;
    return {
      posNow: posNow, kmJemput: Math.round(kmJemput), kmMuat: Math.round(kmMuat), kmTotal: Math.round(kmJemput + kmMuat),
      jJemput: jJemput, jMuat: jMuat, overload: overload, beban: beban,
      liter: Math.round(literTotal * 10) / 10, bbm: biayaBbm, tol: tol, kapal: kapal, makan: makan, inap: inap,
      sewaTerpal: sewaTerpal, kernetBiaya: kr.belumBayar, kernetHarian: kr.totalHarian, kernetN: kr.n,
      biayaLangsung: biayaLangsung, biayaTotal: biayaDenganKernet, jam: Math.round(jam * 10) / 10, menit: menit, malam: malam
    };
  }

  /* 7. Penentuan Harga Awal Pasar & Batas Maksimum Negosiasi */
  function buatOrderObj(S, opts) {
    var m = S.mobil, sp = spekPikap(m), st = state(S);
    var jns = JENIS_MUATAN[opts.jenis] || JENIS_MUATAN.dus;
    var ush = opts.usaha || ambilUsahaByIdx(acak(0, 119), S);
    var dalamKota = opts.asal === opts.tujuan;
    var km = opts.km || (dalamKota ? acak(8, 26) : null);
    var rute = dalamKota ? null : R.jalur(opts.asal, opts.tujuan);
    if (!dalamKota && !rute) return null;
    if (!km) km = Math.round(rute.km);

    var qty = 0, kg = 0;
    if (jns.id === 'galon') {
      qty = opts.qty || Math.max(30, Math.min(sp.galonMax, Math.round(sp.galonMax * (0.78 + Math.random() * 0.24))));
      kg = qty * jns.kgPerUnit;
    } else if (jns.id === 'drum') {
      qty = Math.max(2, Math.min(Math.floor(sp.tonKg / 185), acak(3, 8)));
      kg = qty * 185;
    } else if (jns.id === 'pasir') {
      qty = Math.round((sp.tonKg / 950) * (0.85 + Math.random() * 0.25) * 10) / 10;
      kg = Math.round(qty * 950);
    } else {
      var targetKg = Math.round(sp.tonKg * (0.45 + Math.random() * 0.62));
      qty = Math.max(4, Math.round(targetKg / jns.kgPerUnit));
      kg = qty * jns.kgPerUnit;
    }
    var ord = {
      id: 'ang_' + S.hari + '_' + acak(1000, 999999),
      usahaId: ush.id, usaha: ush.nama, boss: ush.boss,
      jenis: jns.id, jenisNama: jns.nama, ikon: jns.ikon,
      satuan: jns.satuan, qty: qty, kg: kg, butuhTerpal: !!jns.butuhTerpal,
      asal: opts.asal, asalNama: namaKota(opts.asal),
      tujuan: opts.tujuan, tujuanNama: dalamKota ? (namaKota(opts.tujuan) + ' (Dalam Kota)') : namaKota(opts.tujuan),
      dalamKota: dalamKota, km: km, kontrak: !!opts.kontrak,
      statusNego: 'awal', tawarKe: 0
    };
    var rc = hitungRincianOrder(S, ord);
    if (!rc) return null;
    /* Kalkulasi upah dasar agar selalu masuk akal menutupi BBM/tol/kernet + margin sehat, sesuai negara & tahun berjalan */
    var fTrNeg = (g.KK_LN && g.KK_LN.faktorTarifTransport && S) ? g.KK_LN.faktorTarifTransport(S) : 1;
    var fTarifAng = fh(S) * fTrNeg;
    var upahDasar;
    if (jns.id === 'galon' && dalamKota) {
      /* Contoh real: 40 galon dalam kota = ~Rp160rb - Rp230rb; 60 galon Traga = ~Rp220rb - Rp310rb (skala negara saat di LN) */
      var perGalon = (3500 + km * 95) * fTarifAng;
      upahDasar = Math.max(rc.biayaLangsung * 2.1, qty * perGalon);
    } else if (dalamKota) {
      upahDasar = Math.max(rc.biayaLangsung * 2.2, (115000 + km * 6500 + kg * 75) * jns.tarifMult * fTarifAng);
    } else {
      var biayaBalikEst = (rc.bbm + rc.tol + rc.kapal) * 0.65;
      var dasarJarak = rc.kmTotal * (3400 + 3200 * Math.min(1.2, kg / Math.max(1, sp.tonKg))) * jns.tarifMult * fTarifAng;
      var dasarModal = (rc.biayaLangsung + biayaBalikEst + Math.min(Math.round(130000 * fTrNeg), rc.kernetHarian)) * 1.42;
      upahDasar = Math.max(dasarJarak, dasarModal);
    }
    var urgensi = 0.90 + Math.random() * 0.25 + Math.min(0.18, (st.reputasi || 0) * 0.002);
    ord.upahAwal = bulat(upahDasar * urgensi, 5000);
    ord.upah = ord.upahAwal;
    ord.upahMaks = bulat(ord.upahAwal * (1.16 + Math.random() * 0.22 + Math.min(0.12, (st.reputasi || 0) * 0.0015)), 5000);
    return ord;
  }

  /* 8. Generator Papan Muatan, Muatan Balikan, Kontrak Senin–Jumat & Notif Dadakan */
  function kotaTetanggaAtauJauh(asal, minKm, maxKm) {
    if (!R || !R.kota) return asal;
    var ids = Object.keys(R.kota), kand = [];
    for (var i = 0; i < 60; i++) {
      var t = ids[Math.floor(Math.random() * ids.length)];
      if (t === asal) continue;
      var j = R.jalur(asal, t);
      if (j && j.km >= minKm && j.km <= maxKm) kand.push({ id: t, km: j.km });
    }
    if (!kand.length) return asal;
    return kand[Math.floor(Math.random() * kand.length)].id;
  }

  function papanOrder(S, paksaBaru) {
    var st = state(S), asal = lokasiPikapSekarang(S);
    if (!paksaBaru && st.papan && st.papan.v === 2 && st.papan.hari === S.hari && st.papan.kota === asal && st.papan.daftar.length) {
      return st.papan;
    }
    var daftar = [];
    /* Selalu hadirkan minimal 2 order Air Galon (bisa 3-5x ret sehari) + material + kargo antarprovinsi */
    for (var gI = 0; gI < 2; gI++) {
      var uG = ambilUsahaByIdx(acak(0, 15) * 1, S);
      var oG = buatOrderObj(S, { jenis: 'galon', asal: asal, tujuan: asal, usaha: { id: 'ug_' + gI, nama: uG.nama, jenis: 'galon', boss: uG.boss }, km: acak(7, 19) });
      if (oG) daftar.push(oG);
    }
    /* Order dalam kota & tetangga */
    ['pasir', 'semen', 'kayu', 'dus'].forEach(function (jn) {
      var ke = Math.random() < 0.55 ? asal : kotaTetanggaAtauJauh(asal, 18, 130);
      var uS = ambilUsahaByIdx(acak(0, 119), S);
      var oo = buatOrderObj(S, { jenis: jn, asal: asal, tujuan: ke, usaha: { id: uS.id, nama: uS.nama, jenis: jn, boss: uS.boss } });
      if (oo) daftar.push(oo);
    });
    /* Order jarak jauh / lintas provinsi (Jakarta-Surabaya, Surabaya-Bandung, dll) */
    ['drum', 'mesin', 'elektronik', 'dus'].forEach(function (jn) {
      var keJ = kotaTetanggaAtauJauh(asal, 160, 950);
      if (keJ !== asal) {
        var uJ = ambilUsahaByIdx(acak(0, 119), S);
        var oj = buatOrderObj(S, { jenis: jn, asal: asal, tujuan: keJ, usaha: { id: uJ.id, nama: uJ.nama, jenis: jn, boss: uJ.boss } });
        if (oj) daftar.push(oj);
      }
    });
    daftar.sort(function (a, b) { return a.km - b.km; });
    st.papan = { v: 2, hari: S.hari, kota: asal, daftar: daftar };
    return st.papan;
  }

  function orderBalikan(S) {
    var st = state(S), pos = lokasiPikapSekarang(S);
    if (pos === S.kota) return [];
    if (st.balikan && st.balikan.kota === pos && st.balikan.hari === S.hari) return st.balikan.daftar;
    var daftar = [];
    var jenisList = ['dus', 'elektronik', 'drum', 'mesin', 'kayu', 'semen'];
    for (var i = 0; i < 4; i++) {
      var jn = jenisList[acak(0, jenisList.length - 1)];
      var ke = i < 2 ? S.kota : kotaTetanggaAtauJauh(pos, 80, 450);
      var uB = ambilUsahaByIdx(acak(0, 119), S);
      var ob = buatOrderObj(S, { jenis: jn, asal: pos, tujuan: ke, usaha: { id: uB.id, nama: uB.nama, jenis: jn, boss: uB.boss } });
      if (ob) daftar.push(ob);
    }
    st.balikan = { hari: S.hari, kota: pos, daftar: daftar };
    return daftar;
  }

  /* Kontrak Mitra Senin–Jumat (5 hari kerja, bebas berhenti / pindah usaha) */
  function kontrakList(S) {
    var asal = S.kota || 'pontianak', daftar = [];
    var spekK = [
      { jenis: 'galon', usaha: 'Depot Air Galon Tirta Segar', boss: 'Pak Hendra', ritMax: 5, dalamKota: true, ket: 'Antar 3–5× ret/hari air galon ke warung & kos.' },
      { jenis: 'dus', usaha: 'Pabrik Kardus Nusantara Pack', boss: 'Bu Ratna', ritMax: 2, dalamKota: false, ket: 'Antar dus kemasan ke agen kota tetangga (1–2×/hari).' },
      { jenis: 'semen', usaha: 'TB Sinar Jaya Material', boss: 'Koh William', ritMax: 4, dalamKota: true, ket: 'Antar sak semen & bahan bangunan area kota (Sen–Jum).' },
      { jenis: 'drum', usaha: 'Depot Oli Petro Niaga', boss: 'Bang Haris', ritMax: 2, dalamKota: false, ket: 'Kirim drum oli/minyak ke bengkel & pabrik (Sen–Jum).' },
      { jenis: 'pasir', usaha: 'Depo Pasir Kali Mandiri', boss: 'Pak Tarjo', ritMax: 4, dalamKota: true, ket: 'Angkut pasir & kerikil ke proyek bangunan (tanpa terpal).' },
      { jenis: 'mesin', usaha: 'Bengkel Mesin Teknika', boss: 'Pak Eko', ritMax: 2, dalamKota: false, ket: 'Antar mesin & sparepart industri (Sen–Jum).' }
    ];
    spekK.forEach(function (sk, idx) {
      var tujuan = sk.dalamKota ? asal : kotaTetanggaAtauJauh(asal, 35, 190);
      var contoh = buatOrderObj(S, { jenis: sk.jenis, asal: asal, tujuan: tujuan, kontrak: true, usaha: { id: 'kt_' + idx, nama: sk.usaha, jenis: sk.jenis, boss: sk.boss } });
      if (contoh) daftar.push({ id: 'kt_' + idx, jenis: sk.jenis, usaha: sk.usaha, boss: sk.boss, asal: asal, tujuan: tujuan, dalamKota: sk.dalamKota, ritMax: sk.ritMax, contoh: contoh, ket: sk.ket });
    });
    return daftar;
  }

  function ambilKontrak(S, idx) {
    var st = state(S), kl = kontrakList(S), pilih = kl[+idx];
    if (!pilih) return 'Kontrak mitra tidak tersedia.';
    st.kontrak = {
      id: pilih.id, usaha: pilih.usaha, boss: pilih.boss, jenis: pilih.jenis,
      asal: pilih.asal, tujuan: pilih.tujuan, dalamKota: pilih.dalamKota,
      ritMax: pilih.ritMax, mulaiHari: S.hari, sampaiHari: S.hari + 6,
      hariRit: S.hari, ritHariIni: 0, tugasKini: null
    };
    siapkanTugasKontrak(S);
    return { ok: true, teks: '🤝 Kemitraan Senin–Jumat bersama ' + pilih.usaha + ' aktif! Kamu tetap driver jasa bebas.' };
  }

  function putusKontrak(S) {
    var st = state(S);
    if (!st.kontrak) return 'Tidak ada kemitraan yang sedang berjalan.';
    var nm = st.kontrak.usaha;
    st.kontrak = null;
    return { ok: true, teks: 'Kemitraan jasa dengan ' + nm + ' disudahi. Silakan ambil order usaha lain kapan saja!' };
  }

  function siapkanTugasKontrak(S) {
    var st = state(S), kt = st.kontrak;
    if (!kt) return null;
    if (S.hari > kt.sampaiHari) { kt.selesaiPekan = true; return null; }
    var d = dow(S);
    if (d === 0 || d === 6) return null; /* Senin–Jumat */
    if (kt.hariRit !== S.hari) { kt.hariRit = S.hari; kt.ritHariIni = 0; kt.tugasKini = null; }
    if (kt.ritHariIni >= kt.ritMax) return null;
    if (!kt.tugasKini) {
      var tujuan = kt.dalamKota ? kt.asal : kotaTetanggaAtauJauh(kt.asal, 35, 190);
      kt.tugasKini = buatOrderObj(S, {
        jenis: kt.jenis, asal: kt.asal, tujuan: tujuan, kontrak: true,
        usaha: { id: kt.id, nama: kt.usaha, jenis: kt.jenis, boss: kt.boss }
      });
    }
    return kt.tugasKini;
  }

  /* 9. Notif Chat Masuk Dadakan dengan Panggilan Nama Singkatan Pemain */
  function cekNotifOrder(S) {
    var st = state(S);
    if (!S || !S.mobil || !MOBIL().pikap(S) || !MOBIL().siapPakai(S)) return null;
    if (S.kunjunganIstriLn || S.diMessKapal) return null;
    var sedangPulangKosong = !!(S.transit && (S.transit.ke === 'angkutan_mitra' || S.transit.ke === 'angkutan_balik') && S.transit.angkutan && S.transit.angkutan.pulangKosong);
    if (st.aktif && !sedangPulangKosong) return st.notif;
    if (st.fase || (S.transit && !sedangPulangKosong)) return st.notif;
    if (st.notif && st.notif.hari === S.hari && !st.notif.ditolak) return st.notif;
    var m = mnt(S);
    if (m < 390 || m > 1260) return null; /* 06.30 - 21.00 */
    if (st._lastNotifHari === S.hari && st._lastNotifJam === Math.floor(m / 180)) return st.notif;
    if (Math.random() > 0.35) return st.notif;
    st._lastNotifHari = S.hari; st._lastNotifJam = Math.floor(m / 180);

    var pos = lokasiPikapSekarang(S);
    var jenisPool = ['galon', 'dus', 'semen', 'drum', 'mesin', 'elektronik', 'kayu', 'pasir'];
    var jn = jenisPool[acak(0, jenisPool.length - 1)];
    var asal = pos, tuj;
    if (Math.random() < 0.35) {
      tuj = asal; /* Order dalam kota / galon */
    } else if (Math.random() < 0.28) {
      asal = Math.random() < 0.5 ? pos : kotaTetanggaAtauJauh(pos, 50, 420);
      tuj = kotaTetanggaAtauJauh(asal, 100, 680);
    } else {
      tuj = kotaTetanggaAtauJauh(asal, 50, 750);
    }
    var uN = ambilUsahaByIdx(acak(0, 119), S);
    var ord = buatOrderObj(S, { jenis: jn, asal: asal, tujuan: tuj, usaha: { id: uN.id, nama: uN.nama, jenis: jn, boss: uN.boss } });
    if (!ord) return null;
    var panggil = namaSingkatPemain(S);
    var muatTxt = ord.qty + ' ' + ord.satuan + ' ' + ord.jenisNama + ' (~' + ord.kg + ' kg)';
    var jJmpN = ord.asal !== pos ? R.jalur(pos, ord.asal) : null;
    var jmpInfo = (jJmpN && jJmpN.km > 0) ? (' (jemput ' + Math.round(jJmpN.km) + ' km + antar ' + ord.km + ' km)') : '';
    ord.pesan = '"' + panggil + ', mau bawa barangku gak? ' + muatTxt + (ord.dalamKota ? ' di area ' + ord.asalNama : ' dari ' + ord.asalNama + ' bawain ke ' + ord.tujuanNama) + jmpInfo + ', upahnya ' + rpPendek(ord.upah) + '."';
    ord.hari = S.hari;
    ord.v = 2;
    ord._muncul = true;
    st.notif = ord;
    return st.notif;
  }

  /* 10. Negosiasi Harga dengan Klien */
  function cariOrderSumber(S, oid, sumber) {
    var st = state(S);
    if (sumber === 'notif') return st.notif && st.notif.id === oid ? { ord: st.notif, sumber: 'notif' } : null;
    if (sumber === 'kontrak') return st.kontrak && st.kontrak.tugasKini && st.kontrak.tugasKini.id === oid ? { ord: st.kontrak.tugasKini, sumber: 'kontrak' } : null;
    if (sumber === 'balikan' && st.balikan) {
      var b = st.balikan.daftar.filter(function (x) { return x.id === oid; })[0];
      if (b) return { ord: b, sumber: 'balikan' };
    }
    if (st.papan) {
      var p = st.papan.daftar.filter(function (x) { return x.id === oid; })[0];
      if (p) return { ord: p, sumber: 'papan' };
    }
    return null;
  }

  function hapusOrderSumber(S, oid, sumber) {
    var st = state(S);
    if (sumber === 'notif') st.notif = null;
    else if (sumber === 'kontrak' && st.kontrak) st.kontrak.tugasKini = null;
    else if (sumber === 'balikan' && st.balikan) st.balikan.daftar = st.balikan.daftar.filter(function (x) { return x.id !== oid; });
    else if (st.papan) st.papan.daftar = st.papan.daftar.filter(function (x) { return x.id !== oid; });
  }

  function tawarOrder(S, oid, sumber, hargaTawar) {
    var f = cariOrderSumber(S, oid, sumber);
    if (!f) return 'Order sudah tidak tersedia.';
    var o = f.ord, st = state(S), panggil = namaSingkatPemain(S);
    hargaTawar = bulat(+hargaTawar || 0, 5000);
    if (hargaTawar <= o.upah) {
      o.upah = Math.max(o.upah, hargaTawar);
      o.statusNego = 'deal';
      return { ok: true, status: 'deal', ord: o, teks: '🤝 ' + o.boss + ': "Oke deal ' + panggil + ' di ' + rp(o.upah) + '! Langsung meluncur muat."' };
    }
    o.tawarKe = (o.tawarKe || 0) + 1;
    if (hargaTawar <= o.upahMaks) {
      o.upah = hargaTawar;
      o.statusNego = 'deal';
      return { ok: true, status: 'deal', ord: o, teks: '🤝 ' + o.boss + ': "Ya sudah ' + panggil + ', cocok segitu ' + rp(hargaTawar) + '! Jangan lupa jaga barangnya."' };
    }
    if (o.tawarKe >= 3 || hargaTawar > o.upahMaks * 1.38) {
      hapusOrderSumber(S, oid, sumber);
      return { ok: false, status: 'batal', teks: '❌ ' + o.boss + ': "Waduh kemahalan ' + panggil + ', anggaran saya gak nyampe segitu. Saya cari pikap lain dulu ya."' };
    }
    /* Counter-offer mendekati upahMaks */
    var naik = bulat((o.upah + o.upahMaks) * 0.52, 5000);
    o.upah = Math.min(o.upahMaks, Math.max(o.upah + 5000, naik));
    o.statusNego = 'counter';
    return { ok: true, status: 'counter', ord: o, teks: '💬 ' + o.boss + ': "Belum dapet kalau ' + rp(hargaTawar) + ', ' + panggil + '. Paling saya bisa naikin jadi ' + rp(o.upah) + ', gimana?"' };
  }

  function tolakOrder(S, oid, sumber) {
    var f = cariOrderSumber(S, oid, sumber);
    if (!f) return { ok: true, teks: 'Order dilewati.' };
    var o = f.ord, panggil = namaSingkatPemain(S);
    /* Jika belum pernah nawar, 45% peluang klien membujuk naikkan bayaran! */
    if (!o.tawarKe && Math.random() < 0.45 && o.upah < o.upahMaks) {
      o.tawarKe = 1;
      o.upah = o.upahMaks;
      o.statusNego = 'bujuk';
      return { ok: true, bujuk: true, ord: o, teks: '💬 ' + o.boss + ': "Eh tunggu ' + panggil + ', jangan ditolak dulu! Saya naikin mentok ke ' + rp(o.upah) + ', mau ya?"' };
    }
    hapusOrderSumber(S, oid, sumber);
    return { ok: true, bujuk: false, teks: 'Order dari ' + o.usaha + ' ditolak.' };
  }

  /* 11. Perlengkapan Terpal Biru */
  var HARGA_TERPAL_BIRU = 145000;
  function beliTerpalBiru(S) {
    var st = state(S);
    if (st.terpalBiru) return 'Kamu sudah punya Terpal Biru Tebal + tali tambang.';
    var modal = Math.max(0, (S.uang && S.uang.dompet) || 0) + Math.max(0, (S.bank && S.bank.saldo) || 0);
    if (modal < HARGA_TERPAL_BIRU) return 'Saldo kurang. Terpal Biru Tebal harganya ' + rp(HARGA_TERPAL_BIRU) + '.';
    bayar(S, HARGA_TERPAL_BIRU, 'Beli Terpal Biru Pikap & Tambang');
    st.terpalBiru = true;
    return { ok: true, teks: '🟦 Terpal Biru Tebal & tambang terpasang permanen di pikap! Muatan dus, semen, elektronik, dan mesin kini aman dari hujan.' };
  }

  function bayar(S, jml, ket) {
    jml = Math.round(jml || 0); if (jml <= 0) return 0;
    var sisa = jml;
    if (S.bank && S.bank.saldo > 0) {
      var d = Math.min(S.bank.saldo, sisa); S.bank.saldo -= d;
      if (g.KK_MOTOR && g.KK_MOTOR.catatBank) { if (!S.bank.mutasi) S.bank.mutasi = []; g.KK_MOTOR.catatBank(S, ket, -d); }
      sisa -= d;
    }
    if (sisa > 0 && S.uang && S.uang.dompet > 0) { var d2 = Math.min(S.uang.dompet, sisa); S.uang.dompet -= d2; sisa -= d2; }
    return jml - sisa;
  }
  function modalTersedia(S) { return Math.max(0, (S.bank && S.bank.saldo) || 0) + Math.max(0, (S.uang && S.uang.dompet) || 0); }

  /* 12. Eksekusi Order: Muat -> Terpal Biru -> Berangkat Transit -> Bongkar -> Bayar */
  function cekSiapJalan(S) {
    if (!S || !S.mobil || !MOBIL().pikap(S)) return 'Wajib memakai mobil pikap (Gran Max, Carry, L300, Traga, Hilux, dll).';
    if (MOBIL().disewakan && MOBIL().disewakan(S)) return 'Pikap aktif sedang disewakan.';
    if (S.mobil.mogokAir) return 'Pikap sedang mogok banjir. Kuras mesin di Garasi dulu.';
    if (S.mobil.kredit && S.mobil.kredit.tunggakan > 0) return 'Lunasi tunggakan cicilan pikap dulu.';
    if (S.ojek && S.ojek.online) return 'Matikan mode driver online dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan mode Travel dulu.';
    if (g.KK_KERJA_SUPIR && g.KK_KERJA_SUPIR.terkunci(S)) return g.KK_KERJA_SUPIR.terkunci(S);
    if ((S.diri && S.diri.stamina || 0) < 12) return 'Stamina terlalu rendah. Makan atau istirahat dulu.';
    return null;
  }

  function mulaiOrder(S, oid, sumber) {
    var er = cekSiapJalan(S); if (er) return er;
    var st = state(S);
    var sedangPulangKosong = !!(S.transit && (S.transit.ke === 'angkutan_mitra' || S.transit.ke === 'angkutan_balik') && S.transit.angkutan && S.transit.angkutan.pulangKosong);
    if (sedangPulangKosong) {
      var Tpk = S.transit, uPk = (Tpk.km > 0 && Tpk.kmSelesai != null) ? Math.max(0, Math.min(1, Tpk.kmSelesai / Tpk.km)) : (Tpk.total > 0 ? Math.max(0, Math.min(1, 1 - (Tpk.sisa || 0) / Tpk.total)) : 0);
      if (uPk >= 0.55 && S.kota) st.posisiKota = S.kota;
      S.transit = null; st.aktif = null; st.fase = null;
    }
    if (st.aktif || st.fase) return 'Selesaikan order angkutan yang sedang berjalan dulu.';
    var f = cariOrderSumber(S, oid, sumber);
    if (!f) return 'Order sudah tidak tersedia.';
    var o = f.ord, rc = hitungRincianOrder(S, o);
    if (!rc) return 'Rute menuju tujuan tidak ditemukan.';
    if (modalTersedia(S) < rc.tol + rc.kapal + rc.makan + rc.inap + rc.kernetBiaya) {
      return 'Dana kurang untuk uang jalan & kernet (' + rp(rc.tol + rc.kapal + rc.makan + rc.inap + rc.kernetBiaya) + ').';
    }
    hapusOrderSumber(S, oid, sumber);
    var kr = totalUpahKernetHariIni(S);
    var menMuat = durasiMuatBongkar(S, o.kg, true);
    var posMulai = lokasiPikapSekarang(S);
    st.aktif = { order: o, rincian: rc, kernetIds: st.kernetDipilih.slice(), kruNama: kr.kruNama, terpal: false, sumber: f.sumber, menMuat: menMuat };
    var WkJ = g.KK_WILAYAH, mJ = S.mobil, spJ = spekPikap(mJ);
    var asalT = WkJ && WkJ.titikAwal ? WkJ.titikAwal(posMulai) : null;
    var tujT = WkJ && WkJ.titikAwal ? WkJ.titikAwal(o.asal) : null;
    var jJmpR = o.asal !== posMulai ? (rc.jJemput || (R && R.jalur ? R.jalur(posMulai, o.asal) : null)) : null;
    var kmJemputAkt;
    if (o.asal !== posMulai) {
      if (jJmpR && jJmpR.km > 0) kmJemputAkt = Math.round(jJmpR.km);
      else if (asalT && tujT && WkJ && WkJ.jarakKm) kmJemputAkt = Math.max(15, Math.round(WkJ.jarakKm(asalT, tujT) * 1.25));
      else kmJemputAkt = Math.max(25, rc.kmJemput || 40);
    } else {
      kmJemputAkt = acak(3, 7);
    }
    var antarkotaJemput = o.asal !== posMulai;
    var tangkiLJ = Math.max(1, spJ.tangki), punyaLJ = Math.max(0, Math.min(1, Number(mJ && mJ.isi) || 0)) * tangkiLJ;
    var literJemput = kmJemputAkt / Math.max(1, spJ.kml);
    var mntJemput = Math.max(5, Math.round((kmJemputAkt / (antarkotaJemput ? 70 : 42)) * 60));
    var ruasUJ = [], kmAJ = 0, kmTotJ = Math.max(1, kmJemputAkt);
    if (jJmpR && jJmpR.ruas && jJmpR.ruas.length) {
      jJmpR.ruas.forEach(function (r) {
        var kJ = r.laut ? 'laut' : (r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'));
        ruasUJ.push({ u0: kmAJ / kmTotJ, u1: (kmAJ + (r.km || 1)) / kmTotJ, k: kJ, km: r.km || 1 });
        kmAJ += (r.km || 1);
      });
    } else {
      ruasUJ.push({ u0: 0, u1: 1, k: 'mulus', km: kmJemputAkt });
    }
    return {
      ok: true,
      transit: {
        ke: 'angkutan_jemput',
        tujuanNama: o.usaha + ' (' + o.asalNama + ')',
        asalTitik: asalT, tujuanTitik: tujT,
        medan: null, total: mntJemput, sisa: mntJemput, km: kmJemputAkt, kmSelesai: 0,
        kend: 'mobil', bawaDus: false, terpal: false,
        kernetN: kr.kruNama.length,
        bbmTarget: 'mobil', bbmSisa: Math.min(punyaLJ, literJemput) / tangkiLJ,
        mult: 3, kabar: [],
        angkutan: { jemput: true, ruasU: ruasUJ, peristiwa: [] }
      },
      teks: '🚚 Berangkat menuju ' + o.usaha + ' (' + o.asalNama + ', ' + kmJemputAkt + ' km) untuk memuat barang...'
    };
  }

  function mulaiMuatSetelahJemput(S) {
    var st = state(S);
    if (!st.aktif) return null;
    var a = st.aktif, o = a.order, menMuat = a.menMuat || durasiMuatBongkar(S, o.kg, true);
    st.posisiKota = o.asal;
    if (S.mobil) S.mobil.kotaLokasi = o.asal;
    if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0]) S.armadaMobil[S.mobilAktif || 0].kotaLokasi = o.asal;
    st.fase = {
      jenis: 'muat', total: menMuat, sisa: menMuat, mult: Math.max(1.8, menMuat / 6),
      muatJenis: o.jenis, usaha: o.usaha, barang: o.qty + ' ' + o.satuan + ' ' + o.jenisNama,
      kruNama: (a.kruNama || []).slice()
    };
    return { ok: true, fase: st.fase, teks: '📦 Tiba di ' + o.usaha + ' (' + o.asalNama + '). Mulai memuat ' + o.qty + ' ' + o.satuan + ' ' + o.jenisNama + '...' };
  }

  function selesaikanMuat(S) {
    var st = state(S);
    if (!st.aktif) return null;
    st.fase = null;
    var o = st.aktif.order;
    /* Untuk pasir & kayu langsung jalan tanpa terpal! Barang butuhTerpal / galon tanyakan terpal biru */
    if (o.jenis === 'pasir' || o.jenis === 'kayu') {
      return berangkatJalan(S, false);
    }
    return { butuhKonfirmTerpal: true, ord: o, punyaTerpal: !!st.terpalBiru };
  }

  function berangkatJalan(S, pakaiTerpal) {
    var st = state(S);
    if (!st.aktif) return 'Tidak ada order aktif.';
    var o = st.aktif.order, rc = hitungRincianOrder(S, o) || st.aktif.rincian;
    var m = S.mobil, sp = spekPikap(m);
    if (pakaiTerpal && !st.terpalBiru) {
      if (modalTersedia(S) < 15000) return 'Saldo tidak cukup untuk sewa terpal biru gudang (Rp15.000).';
      bayar(S, 15000, 'Sewa terpal biru pikap sementara');
    }
    st.aktif.terpal = !!pakaiTerpal;
    bayar(S, rc.tol + rc.kapal + rc.makan + rc.inap, 'Uang jalan angkutan pikap');
    /* Bayar upah kernet harian sekali di rit pertama mereka hari ini */
    var kr = totalUpahKernetHariIni(S, st.aktif.kernetIds);
    if (kr.belumBayar > 0) {
      bayar(S, kr.belumBayar, 'Upah kernet pikap (' + kr.kruNama.join(', ') + ')');
      if (st.kernetDibayarHari !== S.hari) { st.kernetDibayarHari = S.hari; st.kernetSudahDibayarIds = []; }
      st.aktif.kernetIds.forEach(function (id) { if (st.kernetSudahDibayarIds.indexOf(id) === -1) st.kernetSudahDibayarIds.push(id); });
      st.aktif.kernetDibayarDiTripIni = kr.belumBayar;
    } else {
      st.aktif.kernetDibayarDiTripIni = 0;
    }

    var tangkiL = Math.max(1, sp.tangki), punyaL = Math.max(0, Math.min(1, Number(m.isi) || 0)) * tangkiL;
    var bbmPakaiB = sp.bbmAktif || sp.bbm;
    var hBbm = (g.KK_MOTOR && g.KK_MOTOR.hargaBbm) ? g.KK_MOTOR.hargaBbm(S, bbmPakaiB) : 10000;
    var bbmAwal = Math.min(punyaL, rc.liter) / tangkiL, kurangL = rc.liter - punyaL;
    var ev = [], tambahMnt = 0, kmTot = Math.max(1, rc.kmTotal);
    if (kurangL > 0) {
      ev.push({ u: Math.max(0.06, Math.min(0.88, punyaL / Math.max(1, rc.liter) * 0.9)), jenis: 'spbu', liter: tangkiL, sisaPakai: kurangL / tangkiL, harga: hBbm, menit: 12 });
      tambahMnt += 12;
    }
    /* Risiko hujan di jalan tanpa terpal biru pada barang anti-hujan */
    var pHujan = (g.KK_DUNIA && g.KK_DUNIA.hujanSekarang && g.KK_DUNIA.hujanSekarang(S)) ? 0.85 : 0.22;
    var rusak = 0;
    if (o.butuhTerpal && !pakaiTerpal && Math.random() < pHujan) {
      rusak += 0.20 + Math.random() * 0.22;
      ev.push({ u: 0.35 + Math.random() * 0.4, jenis: 'info', teks: '🌧️ Hujan turun di jalan! Muatan ' + o.jenisNama.toLowerCase() + ' basah karena tidak ditutup terpal biru!' });
    }
    /* Risiko ODOL / tilang Dishub jika overload */
    if (rc.overload > 0.05 && Math.random() < Math.min(0.45, rc.overload * 1.4)) {
      var dendaOdol = bulat(150000 * fh(S), 10000);
      ev.push({ u: 0.48, jenis: 'biaya', biaya: dendaOdol, menit: 25, teks: '⚖️ Kena pemeriksaan jembatan timbang (muatan berlebih ODOL), denda ' + rp(dendaOdol) });
      tambahMnt += 25;
    }
    var ruasU = [], kmA = 0;
    var semuaRuas = (rc.jJemput ? rc.jJemput.ruas : []).concat(rc.jMuat.ruas || []);
    semuaRuas.forEach(function (r) {
      var k = r.laut ? 'laut' : (r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'));
      ruasU.push({ u0: kmA / kmTot, u1: (kmA + (r.km || 1)) / kmTot, k: k, km: r.km || 1 });
      kmA += (r.km || 1);
    });
    if (rc.malam > 0) ev.push({ u: 0.55, jenis: 'inap', teks: '🛏️ Menginap di jalan semalam sebelum lanjut kirim ke tujuan.' });
    ev.sort(function (a, b) { return a.u - b.u; });
    m.km = (m.km || 0) + rc.kmTotal;
    var Wk = g.KK_WILAYAH;
    var asalT = Wk && Wk.titikAwal ? Wk.titikAwal(o.asal) : null;
    var tujT = Wk && Wk.titikAwal ? Wk.titikAwal(o.tujuan) : null;
    var totalMnt = Math.max(16, rc.menit + tambahMnt);

    return {
      ok: true,
      transit: {
        ke: 'angkutan_mitra',
        tujuanNama: o.dalamKota ? o.usaha : o.tujuanNama,
        asalTitik: asalT, tujuanTitik: tujT,
        medan: null, total: totalMnt, sisa: totalMnt, km: rc.kmTotal,
        kend: 'mobil', bawaDus: true, muatJenis: o.jenis, terpal: !!pakaiTerpal,
        kernetN: (st.aktif.kruNama || []).length,
        bbmTarget: 'mobil', bbmSisa: bbmAwal,
        mult: o.dalamKota ? 3 : (totalMnt > 300 ? 5 : 4),
        kabar: [],
        angkutan: { rusak: rusak, peristiwa: ev, ruasU: ruasU, liter: rc.liter, tolKapal: rc.tol + rc.kapal, biayaBbmEst: rc.bbm }
      },
      teks: '🚚 Berangkat mengantar ' + o.qty + ' ' + o.satuan + ' ' + o.jenisNama + (pakaiTerpal ? ' (Terpal Biru terpasang)' : ' (Bak terbuka)') + ' ke ' + (o.dalamKota ? o.tujuanNama : o.tujuanNama) + ' (' + rc.kmTotal + ' km).'
    };
  }

  function langkah(S, T, u) {
    var ang = T.angkutan, out = [];
    if (!ang || !ang.peristiwa) return out;
    ang.peristiwa.forEach(function (p) {
      if (p.sudah || u < p.u) return;
      p.sudah = true;
      if (p.jenis === 'spbu') {
        var biaya = Math.round(p.liter * p.harga / 100) * 100;
        bayar(S, biaya, 'Isi BBM SPBU angkutan pikap');
        if (S.hariIni) S.hariIni.bensin = (S.hariIni.bensin || 0) + biaya;
        if (S.mobil) S.mobil.isi = 1;
        T.bbmSisa = p.sisaPakai;
        T.bbmTarget = 'mobil';
        out.push('⛽ Isi BBM ' + Math.round(p.liter) + ' L di SPBU (' + rp(biaya) + ').');
      } else if (p.jenis === 'biaya') {
        var dib = bayar(S, p.biaya, p.teks);
        ang.dendaExtra = (ang.dendaExtra || 0) + dib;
        out.push(p.teks + ' (-' + rp(dib) + ').');
      } else {
        out.push(p.teks);
      }
    });
    return out;
  }

  function mulaiBongkarTiba(S, T) {
    var st = state(S);
    if (!st.aktif) return { ok: false, teks: 'Perjalanan selesai.' };
    var o = st.aktif.order, ang = T.angkutan || {};
    st.aktif.rusakAkhir = ang.rusak || 0;
    st.aktif.dendaExtra = ang.dendaExtra || 0;
    st.aktif.biayaJalanTotal = (st.aktif.rincian ? st.aktif.rincian.tol + st.aktif.rincian.kapal + st.aktif.rincian.makan + st.aktif.rincian.inap + st.aktif.rincian.bbm : 0) + (st.aktif.kernetDibayarDiTripIni || 0) + (ang.dendaExtra || 0);
    if (S.diri) {
      var bebasAngkat = st.aktif.kruNama.length > 0 ? 1 : 2.1;
      S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round((o.km / 18 + (o.kg / 220)) * bebasAngkat));
      S.diri.kenyang = Math.max(0, (S.diri.kenyang || 0) - Math.round(o.km / 35));
      S.diri.minum = Math.max(0, (S.diri.minum || 0) - Math.round(o.km / 30));
    }
    var menBongkar = durasiMuatBongkar(S, o.kg, false);
    st.fase = {
      jenis: 'bongkar', total: menBongkar, sisa: menBongkar, mult: Math.max(1.8, menBongkar / 5),
      muatJenis: o.jenis, terpal: st.aktif.terpal, usaha: o.tujuanNama,
      barang: o.qty + ' ' + o.satuan + ' ' + o.jenisNama,
      kruNama: (st.aktif.kruNama || []).slice()
    };
    return { ok: true, teks: '📦 Tiba di ' + o.tujuanNama + '. Mulai bongkar muatan (~' + menBongkar + ' mnt)...' };
  }

  function selesaikanBongkar(S) {
    var st = state(S);
    st.fase = null;
    if (!st.aktif) return '';
    var a = st.aktif, o = a.order, rusak = a.rusakAkhir || 0;
    var terima = bulat(o.upah * (1 - rusak), 5000);
    if (S.uang) S.uang.dompet = (S.uang.dompet || 0) + terima;
    if (S.mobil) S.mobil.totalHasil = (S.mobil.totalHasil || 0) + terima;
    S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + terima;
    if (S.hariIni) S.hariIni.mobil = (S.hariIni.mobil || 0) + terima;
    if (S.bisnisMobil) { S.bisnisMobil.hariIni.trip++; S.bisnisMobil.hariIni.bersih += terima; S.bisnisMobil.total.trip++; S.bisnisMobil.total.bersih += terima; }

    var bersihEst = terima - (a.biayaJalanTotal || 0);
    st.total.trip++;
    if (o.jenis === 'galon') st.total.galon += o.qty;
    st.total.tonKg += o.kg;
    st.total.kotor += terima;
    st.total.biaya += (a.biayaJalanTotal || 0);
    st.total.bersih += bersihEst;
    st.hariIni.trip++;
    if (o.dalamKota) st.hariIni.ritKota++;
    st.hariIni.bersih += terima;

    if (rusak > 0.05) st.reputasi = Math.max(0, (st.reputasi || 10) - 4);
    else st.reputasi = Math.min(100, (st.reputasi || 10) + (o.dalamKota ? 1 : 2));

    st.posisiKota = o.tujuan;
    if (S.mobil) S.mobil.kotaLokasi = o.tujuan;
    if (S.armadaMobil && S.armadaMobil[S.mobilAktif || 0]) S.armadaMobil[S.mobilAktif || 0].kotaLokasi = o.tujuan;

    if (a.sumber === 'kontrak' && st.kontrak) {
      st.kontrak.ritHariIni++;
      st.kontrak.tugasKini = null;
      siapkanTugasKontrak(S);
    }
    st.aktif = null;
    if (o.tujuan !== S.kota) orderBalikan(S);

    var potTxt = rusak > 0.05 ? (' (Terpotong ' + Math.round(rusak * 100) + '% karena barang basah/rusak!)') : '';
    var backTxt = o.tujuan !== S.kota ? ' Langsung balik ke pangkalan ' + namaKota(S.kota) + ' (order masuk di jalan tetap bisa diambil!).' : ' Langsung balik ke pangkalan warkop.';
    return '✅ Bongkar ' + o.qty + ' ' + o.satuan + ' ' + o.jenisNama + ' selesai! Upah +' + rp(terima) + ' masuk ke dompet' + potTxt + '.' + backTxt;
  }

  function pulangKePangkalan(S) {
    var st = state(S), pos = lokasiPikapSekarang(S), dom = S.kota || 'pontianak';
    var m = S.mobil, sp = spekPikap(m), Wk = g.KK_WILAYAH;
    var wkList = (g.KK_OJEK && g.KK_OJEK.WARKOP && g.KK_OJEK.WARKOP.length) ? g.KK_OJEK.WARKOP : [{ id: 'wk_p1', nama: 'Warkop Pangkalan', kafe: false }];
    var wkTarget = (S.ojek && S.ojek.pangkalan && S.ojek.pangkalan.wk) || wkList[Math.floor(Math.random() * wkList.length)];
    var lintasKota = pos !== dom;
    var jBalik = lintasKota && R && R.jalur ? R.jalur(pos, dom) : null;
    var asalTB = Wk && Wk.titikAwal ? Wk.titikAwal(pos) : null;
    var tujTB = Wk && Wk.titikAwal ? Wk.titikAwal(dom) : null;
    var kmBalik;
    if (lintasKota) {
      if (jBalik && jBalik.km > 0) kmBalik = Math.round(jBalik.km);
      else if (asalTB && tujTB && Wk && Wk.jarakKm) kmBalik = Math.max(15, Math.round(Wk.jarakKm(asalTB, tujTB) * 1.25));
      else kmBalik = 45;
    } else {
      kmBalik = acak(3, 6);
    }
    var mntBalik = Math.max(5, Math.round((kmBalik / (lintasKota ? 72 : 42)) * 60));
    var tangkiL = Math.max(1, sp.tangki), punyaL = Math.max(0, Math.min(1, Number(m && m.isi) || 0)) * tangkiL;
    var literBalik = kmBalik / Math.max(1, sp.kml);
    var bbmPakai = sp.bbmAktif || sp.bbm;
    var hBbm = (g.KK_MOTOR && g.KK_MOTOR.hargaBbm) ? g.KK_MOTOR.hargaBbm(S, bbmPakai) : 10000;
    var ev = [], ruasU = [], kmA = 0;
    if (literBalik > punyaL) ev.push({ u: 0.45, jenis: 'spbu', liter: tangkiL, sisaPakai: (literBalik - punyaL) / tangkiL, harga: hBbm, menit: 12 });
    if (jBalik && jBalik.ruas && jBalik.ruas.length) {
      jBalik.ruas.forEach(function (r) {
        var kR = r.laut ? 'laut' : (r.kondisi || (r.tol > 0 ? 'tol' : 'mulus'));
        ruasU.push({ u0: kmA / Math.max(1, kmBalik), u1: (kmA + (r.km || 1)) / Math.max(1, kmBalik), k: kR, km: r.km || 1 });
        kmA += (r.km || 1);
      });
    } else {
      ruasU.push({ u0: 0, u1: 1, k: 'mulus', km: kmBalik });
    }
    return {
      ok: true,
      transit: {
        ke: 'angkutan_balik',
        tujuanNama: wkTarget.nama + (lintasKota ? (' (' + namaKota(dom) + ')') : ''),
        warkopData: { id: wkTarget.id, jenis: wkTarget.kafe ? 'coffeeshop' : 'warkop', nama: wkTarget.nama, kafe: !!wkTarget.kafe, _pikap: true },
        asalTitik: Wk && Wk.titikAwal ? Wk.titikAwal(pos) : null,
        tujuanTitik: Wk && Wk.titikAwal ? Wk.titikAwal(dom) : null,
        total: mntBalik, sisa: mntBalik, km: kmBalik, kmSelesai: 0,
        kend: 'mobil', bawaDus: false, terpal: false,
        kernetN: (st.kernetDipilih || []).length,
        bbmTarget: 'mobil', bbmSisa: Math.min(punyaL, literBalik) / tangkiL,
        mult: 3, kabar: [],
        angkutan: { pulangKosong: true, balikPangkalan: true, rusak: 0, peristiwa: ev, ruasU: ruasU }
      }
    };
  }

  function pulangKosong(S) {
    var st = state(S), pos = lokasiPikapSekarang(S);
    if (pos === S.kota) return 'Pikap sudah berada di kota domisili.';
    var er = cekSiapJalan(S); if (er) return er;
    var o = { id: 'pk_pulang', usaha: 'Pulang ke ' + namaKota(S.kota), boss: '', jenis: 'pasir', jenisNama: 'Kosong', ikon: '🏠', satuan: 'rit', qty: 0, kg: 0, butuhTerpal: false, asal: pos, asalNama: namaKota(pos), tujuan: S.kota, tujuanNama: namaKota(S.kota), dalamKota: false, km: 0, upah: 0 };
    var rc = hitungRincianOrder(S, o); if (!rc) return 'Rute pulang tidak ditemukan.';
    if (modalTersedia(S) < rc.tol + rc.kapal + rc.makan + rc.inap) return 'Dana tidak cukup untuk tol/kapal pulang.';
    bayar(S, rc.tol + rc.kapal + rc.makan + rc.inap, 'Biaya pulang kosong pikap');
    var tangkiL = Math.max(1, (S.mobil && S.mobil.tangki) || 45), punyaL = Math.max(0, Math.min(1, Number(S.mobil.isi) || 0)) * tangkiL;
    var bbmPakaiP = (S.mobil && (S.mobil.bbmJenisAktif || S.mobil.bbm)) || 'pertalite';
    var hBbm = (g.KK_MOTOR && g.KK_MOTOR.hargaBbm) ? g.KK_MOTOR.hargaBbm(S, bbmPakaiP) : 10000;
    var ev = [], tambahM = 0;
    if (rc.liter > punyaL) { ev.push({ u: 0.4, jenis: 'spbu', liter: tangkiL, sisaPakai: (rc.liter - punyaL) / tangkiL, harga: hBbm, menit: 12 }); tambahM = 12; }
    st.aktif = { order: o, rincian: rc, kernetIds: [], kruNama: [], terpal: false, sumber: 'pulang', pulangKosong: true, biayaJalanTotal: rc.biayaLangsung };
    var Wk = g.KK_WILAYAH;
    return {
      ok: true,
      transit: {
        ke: 'angkutan_mitra', tujuanNama: namaKota(S.kota) + ' (Pulang Kosong)',
        asalTitik: Wk && Wk.titikAwal ? Wk.titikAwal(pos) : null, tujuanTitik: Wk && Wk.titikAwal ? Wk.titikAwal(S.kota) : null,
        total: rc.menit + tambahM, sisa: rc.menit + tambahM, km: rc.kmTotal,
        kend: 'mobil', bawaDus: false, terpal: false, kernetN: 0,
        bbmTarget: 'mobil', bbmSisa: Math.min(punyaL, rc.liter) / tangkiL, mult: 5, kabar: [],
        angkutan: { pulangKosong: true, rusak: 0, peristiwa: ev }
      },
      teks: '🏠 Pulang kosong ke ' + namaKota(S.kota) + ' (' + rc.kmTotal + ' km).'
    };
  }

  function selesaiPulangKosong(S) {
    var st = state(S);
    st.aktif = null; st.fase = null; st.posisiKota = S.kota; st.balikan = null;
    if (S.mobil) S.mobil.kotaLokasi = S.kota;
    return '🏠 Pikap sudah kembali di ' + namaKota(S.kota) + '.';
  }

  function gantiHari(S, nLama, nBaru) {
    var st = state(S);
    st.papan = null; st.notif = null; st.balikan = null;
    st.hariIni = { hari: nBaru, trip: 0, ritKota: 0, bersih: 0 };
    if (st.kontrak) {
      if (nBaru > st.kontrak.sampaiHari) {
        var nm = st.kontrak.usaha; st.kontrak = null;
        return ['📅 Kontrak mingguan Sen–Jum dengan ' + nm + ' selesai! Kamu bebas pilih mitra baru atau order lepas.'];
      }
      st.kontrak.hariRit = nBaru; st.kontrak.ritHariIni = 0; st.kontrak.tugasKini = null;
    }
    return [];
  }

  function gudangAdegan(S) {
    var st = S && S.angkutanMitra;
    if (!st || !st.fase) return null;
    var f = st.fase, m = S.mobil || { id: 'granmax', kotor: 0, jenisKotor: '' };
    return {
      mode: f.jenis === 'muat' ? 'gudang' : 'tujuan',
      kru: f.kruNama || [],
      unitId: m.id,
      kotor: m.kotor || 0,
      jenisKotor: m.jenisKotor || '',
      muatJenis: f.muatJenis || 'dus',
      terpal: !!f.terpal,
      nama: f.usaha || namaKota(lokasiPikapSekarang(S)),
      sub: f.jenis === 'muat' ? ('Memuat ' + f.barang + '...') : ('Menurunkan ' + f.barang + '...'),
      anim: { jenis: f.jenis, u: Math.max(0, Math.min(1, 1 - f.sisa / Math.max(1, f.total))) }
    };
  }

  /* 13. UI Helper untuk main.js */
  function kartuOrderHtml(S, o, sumber, escFn) {
    var esc = escFn || function (s) { return String(s || ''); };
    var rc = hitungRincianOrder(S, o) || { kmTotal: o.km, jam: 1, bbm: 0, tol: 0, kapal: 0, kernetBiaya: 0, biayaTotal: 0, overload: 0, liter: 0 };
    var estBersih = o.upah - rc.biayaTotal;
    var perluTrpl = o.butuhTerpal ? '🟦 Wajib Terpal Biru' : (o.jenis === 'galon' ? '💧 Bak Terbuka / Terpal Opsional' : '🪵 Bak Terbuka (Tanpa Terpal)');
    return '<div class="kartu-item" style="flex-direction:column;align-items:stretch;gap:6px">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">' +
      '<div><div class="ki-top"><span class="ki-tag">' + o.ikon + ' ' + esc(o.jenisNama) + '</span><span class="ki-tag">' + rc.kmTotal + ' km · ~' + rc.jam + 'j</span>' +
      (rc.overload > 0.05 ? '<span class="ki-tag bahaya">⚖️ Berat ' + Math.round((1 + rc.overload) * 100) + '%</span>' : '') +
      '</div><b>' + esc(o.usaha) + '</b><small>' + o.qty + ' ' + esc(o.satuan) + ' (' + o.kg + ' kg) · ' + esc(o.asalNama) + ' → ' + esc(o.tujuanNama) + '</small>' +
      '<small style="display:block;color:var(--tinta-lembut)">' + perluTrpl + ' · BBM ' + rc.liter + ' L (' + rpPendek(rc.bbm) + ')' + (rc.tol + rc.kapal > 0 ? ' + Tol/Kapal ' + rpPendek(rc.tol + rc.kapal) : '') + (rc.kernetBiaya > 0 ? ' + Kernet ' + rpPendek(rc.kernetBiaya) : '') + '</small></div>' +
      '<div style="text-align:right;white-space:nowrap"><div class="ki-harga" style="font-size:15px">' + rp(o.upah) + '</div><small style="color:' + (estBersih > 0 ? '#16a34a' : '#dc2626') + '">Bersih ~' + rpPendek(estBersih) + '</small></div></div>' +
      '<div class="chip-baris">' +
      '<button type="button" class="chip-tombol pilih" data-aksi="mitraPikap:ambil|' + esc(o.id) + '|' + esc(sumber) + '">🚚 Ambil & Muat</button>' +
      '<button type="button" class="chip-tombol" data-aksi="mitraPikap:bukaNego|' + esc(o.id) + '|' + esc(sumber) + '">💬 Tawar Harga</button>' +
      '<button type="button" class="chip-tombol bahaya-kecil" data-aksi="mitraPikap:tolak|' + esc(o.id) + '|' + esc(sumber) + '">Tolak</button>' +
      '</div></div>';
  }

  function renderHtml(S, appState, escFn) {
    var esc = escFn || function (s) { return String(s || ''); };
    var st = state(S), m = S.mobil, isPikap = m && MOBIL().pikap(S);
    var panggil = namaSingkatPemain(S), pos = lokasiPikapSekarang(S);
    var sp = isPikap ? spekPikap(m) : null;
    var tab = (appState && appState.angkutanTab) || 'order';
    var kr = totalUpahKernetHariIni(S);
    var diWarkopSkr = !!(S.diri && S.diri.diTempat && (S.diri.diTempat.id === 'warkop' || S.diri.diTempat.id === 'coffeeshop'));
    var nmWkSkr = diWarkopSkr ? S.diri.diTempat.nama : '';
    var nmBbmAkt = sp ? ((N && N.bbm && N.bbm.nama && N.bbm.nama[sp.bbmAktif]) || sp.bbmAktif.toUpperCase()) : '';
    var efekBbmAkt = (sp && g.KK_TANKI && g.KK_TANKI.infoEfekBbm) ? g.KK_TANKI.infoEfekBbm(sp.bbm, sp.bbmAktif) : '';

    var hdr = '<div class="saldo-ringkas" style="margin-bottom:8px">' +
      '<div class="saldo-besar"><small>Halo <b>' + esc(panggil) + '</b> · ' + (isPikap ? esc(m.nama) + ' (' + sp.galonMax + ' galon / ' + sp.tonKg + ' kg · ' + sp.kml + ' km/L' + (efekBbmAkt ? ' · ' + esc(nmBbmAkt) + ' ' + esc(efekBbmAkt) : '') + ')' : 'Belum aktifkan Mobil Pikap') + '</small>' +
      '<b>Rep ' + (st.reputasi || 10) + ' · ' + st.total.trip + ' Trip · ' + (st.terpalBiru ? '🟦 Terpal Biru Siap' : '⚠️ Belum punya Terpal Biru') + '</b></div>' +
      '<div class="saldo-kecil"><div><small>Posisi Mangkal</small><b>' + (diWarkopSkr ? '☕ ' + esc(nmWkSkr) : esc(namaKota(pos))) + '</b></div><div><small>Kernet Diajak</small><b>' + (kr.n ? (kr.n + ' org (' + rpPendek(kr.totalHarian) + '/hr)') : 'Belum ada (Sendiri)') + '</b></div></div></div>';

    if (!isPikap) {
      return hdr + '<div class="isbat peringatan"><b>🚚 Khusus Mobil Pikap</b>Mode kemitraan jasa angkutan (galon, material, dus, drum, mesin, pasir, kayu) membutuhkan mobil pikap (Gran Max, Carry, L300, Traga, Hilux, Triton, dll). Pilih pikap di Garasi atau beli di Dealer/Agen Bekas.</div>' +
        '<div class="chip-baris"><button type="button" class="chip-tombol pilih" data-app="dealerMobil">Buka Dealer Mobil</button><button type="button" class="chip-tombol" data-app="agenBekas">Buka Agen Bekas</button></div>';
    }

    var tabs = '<div class="cat-strip" style="margin-bottom:8px">' +
      [['order', '📦 Order & Balikan'], ['kontrak', '📅 Kontrak Sen–Jum'], ['kernet', '👷 Kernet (' + kr.n + ')'], ['alat', '🟦 Terpal & Spek']].map(function (t) {
        return '<button type="button" class="chip-tombol' + (tab === t[0] ? ' pilih' : '') + '" data-aksi="mitraPikap:tab|' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div>';

    var body = '';
    if (st.aktif) {
      body += '<div class="isbat sukses"><b>🚚 Sedang Menjalankan Order: ' + esc(st.aktif.order.usaha) + '</b>Muatan: ' + st.aktif.order.qty + ' ' + esc(st.aktif.order.satuan) + ' ' + esc(st.aktif.order.jenisNama) + ' → ' + esc(st.aktif.order.tujuanNama) + '.</div>';
    }

    if (tab === 'order') {
      body += '<div class="kartu-item" style="margin-bottom:8px;align-items:center;justify-content:space-between;gap:8px">' +
        '<div><small style="display:block">' + (diWarkopSkr ? ('☕ Sedang mangkal menunggu muatan di <b>' + esc(nmWkSkr) + '</b>') : '☕ Belum mangkal di pangkalan warkop') + ' · 👷 Kru: <b>' + (kr.n ? esc(kr.kruNama.join(', ')) : 'Belum ajak kernet (kerja sendiri)') + '</b></small></div>' +
        '<div class="chip-baris" style="flex-shrink:0">' +
        (!diWarkopSkr ? '<button type="button" class="chip-tombol pilih" data-aksi="mitraPikap:keWarkop">☕ Mangkal Warkop</button>' : '') +
        '<button type="button" class="chip-tombol" data-aksi="mitraPikap:tab|kernet">' + (kr.n ? '👷 Atur Kernet' : '➕ Ajak Kernet') + '</button></div></div>';
      /* Notif dadakan calling nickname */
      var nt = cekNotifOrder(S);
      if (nt && !nt.ditolak) {
        body += '<div class="isbat" style="border-left:4px solid #f59e0b;background:rgba(245,158,11,0.12)"><b>💬 Chat Masuk dari ' + esc(nt.boss) + ' (' + esc(nt.usaha) + ')</b><p style="margin:4px 0 8px">' + esc(nt.pesan) + '</p>' +
          kartuOrderHtml(S, nt, 'notif', esc) + '</div>';
      }
      if (pos !== S.kota) {
        var bList = orderBalikan(S);
        body += '<div class="isbat peringatan"><b>📍 Pikap berada di ' + esc(namaKota(pos)) + '</b>Cari muatan balikan supaya pulang ke ' + esc(namaKota(S.kota)) + ' tidak rugi BBM kosong!<div class="chip-baris" style="margin-top:6px"><button type="button" class="chip-tombol" data-aksi="mitraPikap:pulangKosong">🏠 Pulang Kosong ke ' + esc(namaKota(S.kota)) + '</button></div></div>';
        body += bList.map(function (o) { return kartuOrderHtml(S, o, 'balikan', esc); }).join('');
      }
      var pp = papanOrder(S);
      body += '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0"><h3 class="subjudul" style="margin:0">📋 Papan Order Usaha Hari Ini</h3><button type="button" class="chip-tombol" data-aksi="mitraPikap:refresh">🔄 Cari Order Lain</button></div>';
      body += pp.daftar.map(function (o) { return kartuOrderHtml(S, o, 'papan', esc); }).join('');
    } else if (tab === 'kontrak') {
      var kt = st.kontrak;
      if (kt) {
        var tg = siapkanTugasKontrak(S), dK = dow(S);
        body += '<div class="isbat sukses"><b>🤝 Kemitraan Aktif: ' + esc(kt.usaha) + '</b>PIC: ' + esc(kt.boss) + ' · Rit hari ini: <b>' + kt.ritHariIni + ' / ' + kt.ritMax + '</b> · Senin–Jumat<div class="chip-baris" style="margin-top:6px"><button type="button" class="chip-tombol bahaya-kecil" data-aksi="mitraPikap:putusKontrak">Putus / Ganti Usaha</button></div></div>';
        if (dK === 0 || dK === 6) body += '<p class="catatan">Hari ini akhir pekan (Sabtu/Minggu). Kemitraan rutin berjalan Senin–Jumat; silakan ambil order lepas di tab Order.</p>';
        else if (tg) body += kartuOrderHtml(S, tg, 'kontrak', esc);
        else body += '<p class="catatan">Semua ret tugas kontrak hari ini (' + kt.ritMax + '×) sudah beres! Cek tab Order jika masih mau narik lepas.</p>';
      } else {
        body += '<p class="catatan">Pilih mitra usaha rutin Senin–Jumat (bukan pegawai tetap — bebas pindah usaha kapan saja):</p>';
        body += kontrakList(S).map(function (k, i) {
          return '<div class="kartu-item"><div><div class="ki-top"><span class="ki-tag">' + k.contoh.ikon + ' ' + esc(k.contoh.jenisNama) + '</span><span class="ki-tag milik">Maks ' + k.ritMax + '×/hr</span></div><b>' + esc(k.usaha) + '</b><small>' + esc(k.ket) + ' Estimasi upah ~' + rpPendek(k.contoh.upah) + '/ret.</small></div><div class="ki-aksi"><button type="button" class="chip-tombol pilih" data-aksi="mitraPikap:ambilKontrak|' + i + '">Bermitra</button></div></div>';
        }).join('');
      }
    } else if (tab === 'kernet') {
      body += '<p class="catatan">Ajak 1 atau lebih kernet untuk mempercepat muat & bongkar (atau muat sendiri Rp0 tapi lama & kuras stamina). Kamu bebas menawar upah kernet!</p>';
      body += kernetList(S).map(function (k) {
        return '<div class="kartu-item" style="flex-direction:column;align-items:stretch;gap:4px"><div style="display:flex;justify-content:space-between;align-items:center"><div><div class="ki-top"><span class="ki-tag' + (k.terpilih ? ' milik' : '') + '">' + (k.terpilih ? '✓ Ikut Kru' : 'Standby') + '</span><span class="ki-tag">' + k.usia + ' thn</span></div><b>' + esc(k.nama) + '</b><small>' + esc(k.sifat) + ' · Standar ' + rpPendek(k.standar) + '/hr</small></div><div style="text-align:right"><b>' + rp(k.gaji) + '/hr</b><br><button type="button" class="chip-tombol' + (k.terpilih ? ' pilih' : '') + '" data-aksi="mitraPikap:toggleKernet|' + k.id + '">' + (k.terpilih ? 'Lepas' : 'Ajak') + '</button></div></div>' +
          '<div class="chip-baris">' +
          '<button type="button" class="chip-tombol" data-aksi="mitraPikap:negoKernet|' + k.id + '|' + Math.max(40000, k.gaji - 15000) + '">Turunkan (-15rb)</button>' +
          '<button type="button" class="chip-tombol" data-aksi="mitraPikap:negoKernet|' + k.id + '|' + k.standar + '">Standar (' + rpPendek(k.standar) + ')</button>' +
          '<button type="button" class="chip-tombol" data-aksi="mitraPikap:negoKernet|' + k.id + '|' + (k.gaji + 25000) + '">Naikkan (+25rb)</button>' +
          '</div></div>';
      }).join('');
    } else {
      body += '<div class="kartu-item"><div><b>🟦 Terpal Biru Tebal + Tambang Pengikat</b><small>Wajib melindungi dus, semen, elektronik & mesin saat hujan di jalan. Sekali beli awet selamanya (atau sewa Rp15rb/trip di gudang).</small><div class="ki-harga">' + (st.terpalBiru ? 'Sudah Dimiliki ✓' : rp(HARGA_TERPAL_BIRU)) + '</div></div><div class="ki-aksi">' +
        (st.terpalBiru ? '<span class="ki-tag milik">SIAP</span>' : '<button type="button" class="chip-tombol pilih" data-aksi="mitraPikap:beliTerpal">Beli Terpal</button>') + '</div></div>';
      body += '<div class="kartu-item" style="flex-direction:column;align-items:stretch;gap:6px"><b>📛 Nama Panggilan di Chat Klien</b><small>Pengusaha akan memanggil namamu dengan singkatan/panggilan akrab saat menawarkan order masuk (saat ini: <b>' + esc(panggil) + '</b>).</small><div style="display:flex;gap:6px"><input id="in-panggilan-pikap" type="text" maxlength="12" value="' + esc(panggil) + '" style="flex:1;padding:6px 10px;border-radius:8px;border:1px solid var(--garis)"><button type="button" class="chip-tombol pilih" data-aksi="mitraPikap:setPanggilan">Simpan</button></div></div>';
      body += '<div class="kartu-item"><div><b>📊 Spesifikasi Bak ' + esc(m.nama) + '</b><small>' + esc(sp.bak) + ' · Muat maks ' + sp.tonKg + ' kg / ' + sp.galonMax + ' galon 19L · Konsumsi ' + sp.kml + ' km/L (Anjuran ' + esc(sp.bbm.toUpperCase()) + ', isi ' + esc(nmBbmAkt) + (efekBbmAkt ? ' · ' + esc(efekBbmAkt) : '') + ').</small><small>Total Galon Terkirim: <b>' + st.total.galon.toLocaleString('id-ID') + '</b> · Total Muatan: <b>' + (st.total.tonKg / 1000).toFixed(1) + ' ton</b> · Pendapatan Bersih: <b>' + rp(st.total.bersih) + '</b></small></div></div>';
    }
    return hdr + tabs + body;
  }

  g.KK_ANGKUTAN = {
    KAPASITAS_PIKAP: KAPASITAS_PIKAP, JENIS_MUATAN: JENIS_MUATAN,
    state: state, spekPikap: spekPikap, namaSingkatPemain: namaSingkatPemain,
    kernetList: kernetList, toggleKernet: toggleKernet, negoKernet: negoKernet, totalUpahKernetHariIni: totalUpahKernetHariIni,
    papanOrder: papanOrder, orderBalikan: orderBalikan, kontrakList: kontrakList, ambilKontrak: ambilKontrak, putusKontrak: putusKontrak, siapkanTugasKontrak: siapkanTugasKontrak,
    cekNotifOrder: cekNotifOrder, cariOrderSumber: cariOrderSumber, tawarOrder: tawarOrder, tolakOrder: tolakOrder,
    beliTerpalBiru: beliTerpalBiru, hitungRincianOrder: hitungRincianOrder,
    mulaiOrder: mulaiOrder, mulaiMuatSetelahJemput: mulaiMuatSetelahJemput, selesaikanMuat: selesaikanMuat, berangkatJalan: berangkatJalan,
    langkah: langkah, mulaiBongkarTiba: mulaiBongkarTiba, selesaikanBongkar: selesaikanBongkar,
    pulangKosong: pulangKosong, pulangKePangkalan: pulangKePangkalan, selesaiPulangKosong: selesaiPulangKosong,
    gantiHari: gantiHari, gudangAdegan: gudangAdegan, renderHtml: renderHtml,
    namaKota: namaKota, lokasiPikapSekarang: lokasiPikapSekarang
  };
})(window);
