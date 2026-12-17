/* kerja_distributor.js — P201–P202: Supir distrik distributor (dinas luar kota mingguan).
   Pemain jadi supir truk distrik. Satu truk berisi 3 orang: supir (pemain), sales, dan helper; di sub agent helper yang
   menurunkan dus dan sales yang mengurus transaksi. Senin muat di POS (±1 jam), keliling sub agent sesuai distrik order, menginap di penginapan
   distrik, lalu pulang ke POS untuk closing. Semua sub agent wajib selesai dalam minggu itu.
   Data PT Surya Madistrindo (distributor Gudang Garam) POS Ketapang 2020 dari pengalaman nyata pemain:
   gaji pokok Rp2.860.000 (ikut UMK wilayah POS), tunjangan rumah Rp500.000/bulan, uang makan Rp25.000/hari kerja,
   SPD Rp60.000/hari di luar kota (dirapel ke gaji), potongan Rp100.000/hari mangkir, uang minyak Rp3.000.000 tiap Senin
   (sisa dan nota dikembalikan ke kantor), reward kuartal 1× gaji pokok bila penjualan POS ≥100% dan tidak ada SP,
   THR 1× gaji pokok, lembur ambil barang ke AO Pontianak di akhir bulan Rp300.000/hari + SPD.
   Perusahaan lain (Sampoerna, Indofood, Wings) memakai pola kerja sama dengan angka perkiraan. */
(function (g) {
  'use strict';
  var KAL = function () { return g.KK_KAL; }, W = function () { return g.KK_WILAYAH; };
  var UMK_DASAR_2026 = 3054552; /* UMK kabupaten Kalbar di data game; Pontianak lebih tinggi */
  /* nominal 2020 (wilayah UMK kabupaten Kalbar). unit = satuan selisih barang; hargaUnit = harga 2026 per unit */
  var PERUSAHAAN = [
    { id: 'gg', nama: 'PT Surya Madistrindo', induk: 'Gudang Garam', singkat: 'SM', produk: 'rokok', merek: ['Surya 16', 'Surya 12', 'Gudang Garam Filter', 'GG Mild'], hari: 5,
      pokok: 2860000, rumah: 500000, kemahalan: 500000, makan: 25000, spd: 60000, potong: 100000, minyak: 3000000, minyakLembur: 1500000, reward: 1, thr: 1, lembur: 300000,
      truk: { id: 'hino_gg', nama: 'Hino Dutro 130 MDL Long Chassis (box)' }, unit: 'slop', isiUnit: '10 bungkus', hargaUnit: 380000, rokok: true, nyata: true,
      ket: 'Data nyata POS Ketapang 2020. Gaji di atas UMR, tunjangan rumah, reward kuartal 2× gaji pokok, lembur ambil barang ke Pontianak.' },
    { id: 'smp', nama: 'PT Panamas', induk: 'Sampoerna', singkat: 'PNM', produk: 'rokok', merek: ['Sampoerna Mild', 'Dji Sam Soe', 'U Mild', 'Magnum Filter'], hari: 5,
      pokok: 2730000, rumah: 400000, makan: 30000, spd: 65000, potong: 100000, minyak: 2500000, reward: 1, thr: 1, lembur: 0,
      truk: { id: 'hino_smp', nama: 'Mitsubishi Colt Diesel FE 74 Long (box)' }, unit: 'slop', isiUnit: '10 bungkus', hargaUnit: 400000, rokok: true,
      ket: 'Angka perkiraan. 5 hari, gaji di atas UMR, uang makan dan SPD lebih besar, tanpa lembur Pontianak.' },
    { id: 'idf', nama: 'PT Indomarco Adi Prima', induk: 'Indofood', singkat: 'IAP', produk: 'mie instan & sembako', merek: ['Indomie Goreng', 'Supermi', 'Sarimi', 'Bimoli'], hari: 6,
      pokok: 2440000, rumah: 0, makan: 20000, spd: 50000, potong: 80000, minyak: 2400000, reward: 0.5, thr: 1, lembur: 0,
      truk: { id: 'hino_idf', nama: 'Mitsubishi Colt Diesel FE 74 (box)' }, unit: 'dus', isiUnit: '40 bungkus', hargaUnit: 120000, rokok: false,
      ket: 'Angka perkiraan. 6 hari (Sabtu dalam kota), gaji pas UMR, tanpa tunjangan rumah, reward kuartal ½ gaji pokok.' },
    { id: 'wgs', nama: 'PT Sayap Mas Utama', induk: 'Wings', singkat: 'SMU', produk: 'sabun, deterjen & minuman', merek: ['Mie Sedaap', 'So Klin', 'Daia', 'Ale-Ale'], hari: 6,
      pokok: 2440000, rumah: 0, makan: 20000, spd: 45000, potong: 80000, minyak: 2200000, reward: 0.5, thr: 1, lembur: 0,
      truk: { id: 'hino_wgs', nama: 'Isuzu Elf NMR 71 Long (box)' }, unit: 'karton', isiUnit: '1 karton', hargaUnit: 150000, rokok: false,
      ket: 'Angka perkiraan. 6 hari, gaji pas UMR, uang makan dan SPD paling kecil.' }
  ];
  var MUAT_MENIT = 60, CLOSING_MENIT = 30, ISI_MENIT = 15, MUAT_AO = 90, BONGKAR_POS = 60, SA_BUKA = 0, SA_TUTUP = 24 * 60; /* P222: sub agent bisa dikunjungi kapan saja, sampai subuh pun */
  var POS_BUKA = 6 * 60, POS_MASUK_AKHIR = 10 * 60, SENIN_MASUK_AKHIR = 12 * 60;
  var TANGKI = 100, KML = 6, HARI_NAMA = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BATANG_PER_DUS = 9600;

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bulat(n, p) { return Math.round(n / p) * p; }
  function mnt(S) { return Math.floor(S.menit) % 1440; }
  function jamTeks(m) { m = Math.floor(m) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); }
  function dow(n) { return KAL().tgl(n).dow; }
  function seninDari(n) { var d = dow(n); return n - ((d + 6) % 7); }
  function titik(kab, kec, desa) { var w = W(); return w && w.cariTitik ? w.cariTitik(kab, kec, desa) : null; }
  function kecObj(kab, kec) { var w = W(), kb = w && w.kab ? w.kab(kab) : null; return kb ? kb.kec.filter(function (x) { return x.id === kec; })[0] || null : null; }
  function namaKec(kab, kec) { var k = kecObj(kab, kec); return k ? k.nama : kec; }
  function samaTitik(a, b) { return !!(a && b && a.kabId === b.kabId && a.kecId === b.kecId && a.desa === b.desa); }
  function lokPemain(S) { return g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function hargaBbm(S, j) { return g.KK_MOTOR && g.KK_MOTOR.hargaBbm ? g.KK_MOTOR.hargaBbm(S, j) : (j === 'solar' ? 5150 : 10500); }

  /* ---------- faktor upah: nominal 2020 → tahun game ---------- */
  var _fu2020 = null;
  function fu2020() { if (_fu2020 == null) { var SJ = g.KK_SEJARAH; _fu2020 = SJ && SJ.faktorUpah ? SJ.faktorUpah(KAL().dn(2020, 1, 1)) : 1; } return _fu2020; }
  function faktorNominal(S) { var SJ = g.KK_SEJARAH; return SJ && SJ.fu ? SJ.fu(S) / fu2020() : 1; }
  function nilai(S, v, p) { return bulat(v * faktorNominal(S), p || 1000); }
  /* uang minyak ikut harga solar (2020: Rp5.150/L) */
  function nilaiMinyak(S, v) { return bulat(v * hargaBbm(S, 'solar') / 5150, 50000); }
  function hargaUnit(S, P) { var SJ = g.KK_SEJARAH, f = !SJ ? 1 : P.rokok ? (SJ.faktorRokok ? SJ.faktorRokok(S.hari) : 1) : (SJ.fh ? SJ.fh(S) : 1); return bulat(P.hargaUnit * f, 1000); }

  /* ---------- data POS dan distrik order ---------- */
  var KTP = 'ketapang', KU = 'kayongutara';
  function sa(kec, n, kab) { return [kab || KTP, kec, n]; }
  var DISTRIK_KETAPANG = [
    { id: 'd1', nama: 'Distrik Order 1 · Kendawangan', ringkas: 'Kendawangan', hariLuar: 3, hari: [
      { spd: true, inap: [KTP, 'ktp_kendawangan'], sa: [sa('ktp_mhs', 2), sa('ktp_kendawangan', [1, 2])], ket: 'Muat, lalu ke Kendawangan sambil singgah sub agent di sepanjang jalan' },
      { spd: true, inap: [KTP, 'ktp_kendawangan'], sa: [sa('ktp_singkup', 3)], ket: 'Ke Singkup, lalu balik menginap di Kendawangan' },
      { spd: true, inap: null, sa: [sa('ktp_kendawangan', 1), sa('ktp_mhs', 3), sa('ktp_dpawan', 2)], ket: 'Pulang ke kota sambil singgah, masih dihitung SPD' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2), sa('ktp_mpawan', 1)], ket: 'Sub agent dalam kota' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 2), sa('ktp_bkayong', 2)], ket: 'Sub agent dalam kota, lalu closing' }
    ] },
    { id: 'd2', nama: 'Distrik Order 2 · Air Upas', ringkas: 'Air Upas', hariLuar: 5, hari: [
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_mhs', 2), sa('ktp_smrayak', 2)], ket: 'Muat, lalu 4 toko sepanjang jalan ke Air Upas (Matan Hilir Selatan, Sungai Melayu Rayak)' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_singkup', 7)], ket: 'Singkup bagian dalam sampai SP2, pulang ke Air Upas sekitar maghrib' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_mmata', 3), sa('ktp_aupas', [3, 4])], ket: 'Manis Mata, lalu sub agent di Air Upas dekat penginapan' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_marau', 6)], ket: 'Ke Marau, balik ke Air Upas sore atau malam' },
      { spd: true, inap: null, sa: [sa('ktp_marau', 2), sa('ktp_ttiti', 2), sa('ktp_pemahan', 2), sa('ktp_mhs', 2)], ket: '8 toko sepanjang jalan pulang ke POS (Marau, Tumbang Titi, Pemahan, Matan Hilir Selatan), lalu closing' }
    ] },
    { id: 'd3', nama: 'Distrik Order 3 · Sandai', ringkas: 'Sandai', hariLuar: 5, hari: [
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [], ket: 'Muat, lalu perjalanan ke Sandai lewat Siduk' },
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [sa('ktp_sandai', 3)], ket: 'Sub agent Sandai, dekat. Pulang paling awal (siang)' },
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [sa('ktp_slaur', 1), sa('ktp_shulu', 4)], ket: 'Ke Balai Berkuak (terjauh), mulai dari Laur' },
      { spd: true, inap: [KTP, 'ktp_smrayak'], sa: [sa('ktp_ntayap', 2)], ket: 'Pulang lewat Tayap, lanjut menginap di Sungai Melayu' },
      { spd: true, inap: null, sa: [sa('ktp_smrayak', 6)], ket: 'Sub agent Sungai Melayu, lalu pulang ke POS' }
    ] },
    { id: 'd4', nama: 'Distrik Order 4 · Kayong Utara (Sukadana)', ringkas: 'Sukadana', hariLuar: 4, hari: [
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ktp_mpawan', 1), sa('ktp_mhu', 2), sa('ku_sukadana', 2, KU)], ket: 'Muat, lalu ke Sukadana sambil singgah sub agent' },
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ku_shilir', 4, KU)], ket: 'Ke Melano, balik ke penginapan Sukadana' },
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ku_seponti', 3, KU)], ket: 'Ke Paket 5 (Seponti), balik ke Sukadana' },
      { spd: true, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2)], ket: 'Balik ke Ketapang, sub agent kota. Masih dihitung SPD' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2)], ket: 'Sub agent dalam kota, lalu closing' }
    ] }
  ];
  var POS = {
    ketapang: { id: 'ketapang', nama: 'POS Ketapang', status: 'POS', kemahalan: true, kab: KTP, kec: 'ktp_dpawan', desa: 'Sampit', kotaKec: ['ktp_dpawan', 'ktp_bkayong', 'ktp_mpawan'], umk: UMK_DASAR_2026, distrik: DISTRIK_KETAPANG },
    pontianak: { id: 'pontianak', nama: 'AO Pontianak', status: 'AO', kab: 'pontianak', kec: null, kotaKec: null, umk: 3250000, wilayah: ['kuburaya', 'mempawah', 'landak'] },
    singkawang: { id: 'singkawang', nama: 'POS Singkawang', status: 'POS', kab: 'singkawang', kec: null, kotaKec: null, umk: UMK_DASAR_2026, wilayah: ['sambas', 'bengkayang'] },
    sintang: { id: 'sintang', nama: 'POS Sintang', status: 'POS', kemahalan: true, kab: 'sintang', kec: null, kotaKec: null, umk: UMK_DASAR_2026, wilayah: ['melawi', 'sekadau'] }
  };
  /* distrik POS lain disusun otomatis dari kecamatan di sekitarnya (pola 3, 4, 5, dan 5 hari luar kota) */
  function haversine(a, b) { var R = 6371, dLa = (b.lat - a.lat) * Math.PI / 180, dLo = (b.lon - a.lon) * Math.PI / 180, x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return 2 * R * Math.asin(Math.sqrt(x)); }
  function siapkanPos(p) {
    if (p.distrik) return p;
    var w = W(), kb = w && w.kab(p.kab); if (!kb) { p.distrik = []; return p; }
    var pusat = kb.kec[0]; p.kec = p.kec || pusat.id; p.desa = pusat.desa[0];
    var kota = kb.kec.filter(function (k) { return haversine(k, pusat) < 14; }).map(function (k) { return k.id; });
    p.kotaKec = kota.length ? kota : [pusat.id];
    var kand = [];
    [p.kab].concat(p.wilayah || []).forEach(function (kid) {
      var kk = w.kab(kid); if (!kk) return;
      kk.kec.forEach(function (k) { if (k.pulau || p.kotaKec.indexOf(k.id) >= 0 && kid === p.kab) return; kand.push({ kab: kid, kec: k.id, lat: k.lat, lon: k.lon, d: haversine(k, pusat) }); });
    });
    kand.sort(function (a, b) { return a.d - b.d; });
    var pakai = {}, dalam = p.kotaKec.map(function (k) { return [p.kab, k]; });
    function cariInap(min, max) { var c = kand.filter(function (x) { return x.d >= min && x.d <= max && !pakai[x.kec]; }); if (!c.length) c = kand.filter(function (x) { return !pakai[x.kec]; }); var x = c[Math.floor(c.length / 2)] || kand[0]; if (x) pakai[x.kec] = 1; return x; }
    function sekitar(inap, n) { return kand.filter(function (x) { return x.kec !== inap.kec; }).sort(function (u, v) { return haversine(u, inap) - haversine(v, inap); }).filter(function (x) { return haversine(x, inap) < 55; }).slice(0, n); }
    function diJalan(inap) { return kand.filter(function (x) { return x.d < inap.d - 8 && haversine(x, inap) + x.d < inap.d * 1.3; }).slice(-2); }
    function bagi(list, total) { var out = [], n = Math.max(1, list.length); list.forEach(function (x, i) { var j = Math.floor(total / n) + (i < total % n ? 1 : 0); if (j > 0) out.push([x.kab, x.kec, j]); }); return out; }
    function kotaSa(total) { return bagi(dalam.map(function (x) { return { kab: x[0], kec: x[1] }; }), total); }
    var a = cariInap(35, 70), b = cariInap(95, 150), c = cariInap(80, 140), d = cariInap(50, 90);
    var L = [];
    if (a) L.push({ id: 'd1', nama: 'Distrik Order 1 · ' + namaKec(a.kab, a.kec), ringkas: namaKec(a.kab, a.kec), hariLuar: 3, hari: [
      { spd: true, inap: [a.kab, a.kec], sa: bagi(diJalan(a).concat([a]), 4), ket: 'Muat, lalu berangkat sambil singgah sub agent' },
      { spd: true, inap: [a.kab, a.kec], sa: bagi(sekitar(a, 2), 4), ket: 'Sub agent di sekitar penginapan' },
      { spd: true, inap: null, sa: bagi(diJalan(a), 3).concat(kotaSa(2)), ket: 'Pulang ke kota sambil singgah, masih dihitung SPD' },
      { spd: false, inap: null, sa: kotaSa(6), ket: 'Sub agent dalam kota' },
      { spd: false, inap: null, sa: kotaSa(4), ket: 'Sub agent dalam kota, lalu closing' }] });
    [[b, 'd2'], [c, 'd3']].forEach(function (pv, i) {
      var x = pv[0]; if (!x) return; var sk = sekitar(x, 3);
      L.push({ id: pv[1], nama: 'Distrik Order ' + (i + 2) + ' · ' + namaKec(x.kab, x.kec), ringkas: namaKec(x.kab, x.kec), hariLuar: 5, hari: [
        { spd: true, inap: [x.kab, x.kec], sa: [], ket: 'Muat, lalu perjalanan ke penginapan distrik' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(0, 1).concat([x]), 6), ket: 'Sub agent di sekitar penginapan' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(1, 2).length ? sk.slice(1, 2) : [x], 5), ket: 'Sub agent lebih jauh, balik ke penginapan' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(2, 3).length ? sk.slice(2, 3) : [x], 5), ket: 'Sub agent sisi lain, balik ke penginapan' },
        { spd: true, inap: null, sa: bagi(diJalan(x), 3), ket: 'Perjalanan pulang ke POS sambil singgah, lalu closing' }] });
    });
    if (d) L.push({ id: 'd4', nama: 'Distrik Order 4 · ' + namaKec(d.kab, d.kec), ringkas: namaKec(d.kab, d.kec), hariLuar: 4, hari: [
      { spd: true, inap: [d.kab, d.kec], sa: bagi(diJalan(d).concat([d]), 5), ket: 'Muat, lalu berangkat sambil singgah sub agent' },
      { spd: true, inap: [d.kab, d.kec], sa: bagi(sekitar(d, 1).length ? sekitar(d, 1) : [d], 4), ket: 'Sub agent sekitar, balik ke penginapan' },
      { spd: true, inap: [d.kab, d.kec], sa: bagi(sekitar(d, 2).slice(1).length ? sekitar(d, 2).slice(1) : [d], 3), ket: 'Sub agent sisi lain, balik ke penginapan' },
      { spd: true, inap: null, sa: kotaSa(5), ket: 'Balik ke kota, sub agent kota. Masih dihitung SPD' },
      { spd: false, inap: null, sa: kotaSa(5), ket: 'Sub agent dalam kota, lalu closing' }] });
    p.distrik = L;
    return p;
  }
  function posDari(id) { var p = POS[id]; return p ? siapkanPos(p) : null; }
  function posUntukKota(kota) { return POS[kota] ? posDari(kota) : null; }
  function titikPos(p) { return titik(p.kab, p.kec, p.desa); }
  function dalamKota(p, t) { return !!(t && p && t.kabId === p.kab && p.kotaKec.indexOf(t.kecId) >= 0); }

  var NAMA_SA = ['Sinar Jaya', 'Maju Bersama', 'Sumber Rezeki', 'Harapan Baru', 'Usaha Mandiri', 'Berkah Abadi', 'Cahaya Baru', 'Mitra Usaha', 'Sentosa', 'Karya Baru', 'Bintang Terang', 'Rezeki Lancar', 'Hok Seng', 'Aneka Jaya', 'Sido Mulyo', 'Sinar Harapan', 'Jaya Makmur', 'Surya Baru', 'Sumber Makmur', 'Kurnia', 'Lestari', 'Bahagia', 'Mulia Jaya', 'Tunas Baru', 'Mekar Sari', 'Setia Kawan', 'Abadi Jaya', 'Barokah', 'Nusantara', 'Fajar Baru'];
  var NAMA_PENGINAPAN = ['Losmen Sederhana', 'Penginapan Harapan', 'Losmen Sri Rejeki', 'Wisma Bahagia', 'Penginapan Mekar'];
  /* P261 (Poin 7): Sales pendamping rokok sekarang CEWEK (12 pilihan bisa diatur bebas oleh pemain!) + Total 85 Karyawan Kantor POS (termasuk pemain)! */
  var SALES_CEWEK_LIST = [
    { id: 'sls_ayu', nama: 'Ayu Lestari', usia: 23, hbSkill: 78, gaya: 'Ramah & jago negosiasi sub agent' },
    { id: 'sls_nadia', nama: 'Nadia Putri', usia: 24, hbSkill: 84, gaya: 'Cekatan rekap faktur & rapi' },
    { id: 'sls_sinta', nama: 'Sinta Maharani', usia: 25, hbSkill: 88, gaya: 'Luwes, supel & disukai pemilik toko' },
    { id: 'sls_rina', nama: 'Rina Anggraini', usia: 22, hbSkill: 74, gaya: 'Ceria, teliti hitung pita cukai' },
    { id: 'sls_tiara', nama: 'Tiara Kusuma', usia: 24, hbSkill: 86, gaya: 'Elegan, target kuartal selalu tembus' },
    { id: 'sls_dinda', nama: 'Dinda Permata', usia: 23, hbSkill: 80, gaya: 'Sabar di jalur jauh & perhatian' },
    { id: 'sls_citra', nama: 'Citra Kirana', usia: 26, hbSkill: 91, gaya: 'Senior sales andalan area luar kota' },
    { id: 'sls_melati', nama: 'Melati Sari', usia: 22, hbSkill: 76, gaya: 'Kalem, rapi pembukuan nota kontan' },
    { id: 'sls_vina', nama: 'Vina Oktavia', usia: 25, hbSkill: 89, gaya: 'Energik, asik diajak ngopi sore' },
    { id: 'sls_bella', nama: 'Bella Safitri', usia: 23, hbSkill: 82, gaya: 'Modis, cepat akrab dengan kru truk' },
    { id: 'sls_nisa', nama: 'Nisa Amelia', usia: 24, hbSkill: 79, gaya: 'Santun, disiplin & tepat waktu' },
    { id: 'sls_laras', nama: 'Larasati Dewi', usia: 26, hbSkill: 93, gaya: 'Dewasa, tenang & paling berpengalaman' }
  ];
  var NAMA_KRU = {
    sales: SALES_CEWEK_LIST.map(function (s) { return s.nama; }),
    helper: ['Ujang', 'Iwan', 'Bayu', 'Rian', 'Andi', 'Eko']
  };
  var SALES_COWOK_LAMA = { Rizal: 1, Hendra: 1, Fajar: 1, Yudi: 1, Arif: 1, Dodi: 1 };
  var NAMA_OPERATOR = ['Bang Jali', 'Mas Teguh', 'Pak Rusdi', 'Bang Ucok', 'Kak Yanti', 'Mas Bowo', 'Pak Herman', 'Bang Iyan'];
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0; return h; }
  function buatTampilanKantor(seedStr, gender, idx) {
    var ED = g.KK_KARAKTER_ED;
    var h = hashStr(seedStr + '|' + idx);
    var kulitArr = (ED && ED.KULIT && ED.KULIT.length) ? ED.KULIT : [{ id: 'putih_susu', mid: '#fde4d2' }, { id: 'kuning_langsat', mid: '#f7d3ba' }];
    var kl = kulitArr[h % kulitArr.length];
    var wrArr = (ED && ED.WARNA_RAMBUT && ED.WARNA_RAMBUT.length) ? ED.WARNA_RAMBUT : [{ id: 'hitam', hex: '#1e1b18' }, { id: 'coklat_tua', hex: '#3b261d' }];
    var wr = wrArr[(h >>> 3) % wrArr.length];
    var wmArr = (ED && ED.WARNA_MATA && ED.WARNA_MATA.length) ? ED.WARNA_MATA : [{ id: 'coklat_tua' }];
    var wm = wmArr[(h >>> 5) % wmArr.length];
    var rMax = gender === 'cowok' ? 40 : 46; /* hindari indeks acak aneh, pakai rambut rapi/cantik */
    return {
      kulit: kl.id,
      kulitHex: kl.mid || '#fde4d2',
      bentukWajah: ['oval', 'tirus', 'hati', 'bulat_manis'][(h >>> 2) % 4],
      detailWajah: 'polos',
      tubuh: gender === 'cewek' ? ['langsing', 'ideal', 'berisi'][(h >>> 4) % 3] : 'ideal',
      rambut: (h >>> 6) % rMax,
      warnaRambut: wr.id,
      mata: (h >>> 8) % 10,
      warnaMata: wm.id,
      alis: (h >>> 10) % 8,
      hidung: (h >>> 12) % 6,
      mulut: (h >>> 14) % 8,
      atasan: 'kemeja',
      warnaBaju: gender === 'cewek' ? '#be123c' : '#1e3a8a'
    };
  }
  function daftarSalesCewek() {
    return SALES_CEWEK_LIST.map(function (s, idx) {
      return {
        id: s.id,
        nama: s.nama,
        gender: 'cewek',
        usia: s.usia,
        hbSkill: s.hbSkill,
        gaya: s.gaya,
        jabatan: 'Sales Rokok',
        tampilan: buatTampilanKantor('sales_gg_' + s.id, 'cewek', idx)
      };
    });
  }
  function cariSalesObj(namaAtauId) {
    var list = daftarSalesCewek();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === namaAtauId || list[i].nama === namaAtauId) return list[i];
    }
    return list[0];
  }
  /* Daftar lengkap 85 Karyawan Kantor POS (84 rekan kerja + 1 Pemain = tepat 85 orang!) */
  var _cacheKaryawan84 = null;
  function daftar84RekanKantor() {
    if (_cacheKaryawan84) return _cacheKaryawan84;
    var out = [];
    /* 1 Kepala POS + 3 Supervisor (4) */
    var pimpinan = [
      { nama: 'Hendra Kusuma', gender: 'cowok', usia: 42, jabatan: 'Kepala Kantor POS' },
      { nama: 'Bambang Suryanto', gender: 'cowok', usia: 38, jabatan: 'Supervisor Distribusi' },
      { nama: 'Ratna Wulandari', gender: 'cewek', usia: 35, jabatan: 'Supervisor Sales Area' },
      { nama: 'Agung Prasetyo', gender: 'cowok', usia: 37, jabatan: 'Kepala Gudang Utama' }
    ];
    pimpinan.forEach(function (p, i) { out.push({ id: 'pos_pmp_' + i, nama: p.nama, gender: p.gender, usia: p.usia, divisi: 'Pimpinan & SPV', jabatan: p.jabatan, tampilan: buatTampilanKantor(p.nama, p.gender, i) }); });
    /* 12 Sales Cewek (total 16) */
    daftarSalesCewek().forEach(function (s) {
      out.push({ id: s.id, nama: s.nama, gender: 'cewek', usia: s.usia, divisi: 'Sales Rokok (Cewek)', jabatan: 'Sales Rokok', gaya: s.gaya, hbSkill: s.hbSkill, bisaPilihSales: true, tampilan: s.tampilan });
    });
    /* 17 Supir Distrik Rekan (total 33) */
    var nmSupir = ['Slamet Riyadi', 'Wahyu Hidayat', 'Dedi Kurniawan', 'Lukman Hakim', 'Ridwan Kamiludin', 'Surya Darma', 'Taufik Rahman', 'Gunawan Wibowo', 'Joko Susilo', 'Aris Munandar', 'Feri Irawan', 'Heri Setiawan', 'Ilham Saputra', 'Kurnia Sandi', 'Mulyadi Putra', 'Nanang Kosim', 'Rahmat Hidayat'];
    nmSupir.forEach(function (nm, i) { out.push({ id: 'pos_drv_' + i, nama: nm, gender: 'cowok', usia: 26 + (i % 14), divisi: 'Supir Distrik', jabatan: 'Supir Truk Distrik', tampilan: buatTampilanKantor(nm, 'cowok', 20 + i) }); });
    /* 18 Helper / Kernet Truk (total 51) */
    var nmHelper = ['Ujang Suryana', 'Iwan Falsafah', 'Bayu Anggara', 'Rian Pratama', 'Andi Permana', 'Eko Purnomo', 'Dimas Aditya', 'Galih Prakoso', 'Reza Mahendra', 'Yoga Saputra', 'Bagus Setiawan', 'Candra Wijaya', 'Dani Ramdani', 'Farhan Akbar', 'Gilang Ramadhan', 'Hafiz Maulana', 'Irvan Hakim', 'Kevin Sanjaya'];
    nmHelper.forEach(function (nm, i) { out.push({ id: 'pos_hlp_' + i, nama: nm, gender: 'cowok', usia: 20 + (i % 10), divisi: 'Helper Distribusi', jabatan: 'Helper / Kernet Truk', tampilan: buatTampilanKantor(nm, 'cowok', 40 + i) }); });
    /* 16 Staf Gudang & Logistik (total 67) */
    var nmGudang = ['Anton Wijaya', 'Budi Santoso', 'Cecep Supriadi', 'Darmawan Putra', 'Edi Supono', 'Firman Utina', 'Guntur Bumi', 'Hasan Basri', 'Imam Bonjolito', 'Jajang Nurjaman', 'Kiki Amaliawan', 'Lutfi Halim', 'Maman Abdurrahman', 'Nugroho Adi', 'Oki Setiawan', 'Pandu Dewanata'];
    nmGudang.forEach(function (nm, i) { out.push({ id: 'pos_gdg_' + i, nama: nm, gender: 'cowok', usia: 22 + (i % 13), divisi: 'Staf Gudang', jabatan: 'Staf Gudang & Muat', tampilan: buatTampilanKantor(nm, 'cowok', 60 + i) }); });
    /* 10 Admin Faktur & Kasir Cewek (total 77) */
    var nmAdmin = ['Putri Oktaviani', 'Dewi Sartika', 'Mega Utami', 'Novita Sari', 'Fitriani Nur', 'Intan Permatasari', 'Kartika Putri', 'Lia Ramadhani', 'Maya Estianty', 'Yuni Shara'];
    nmAdmin.forEach(function (nm, i) { out.push({ id: 'pos_adm_' + i, nama: nm, gender: 'cewek', usia: 22 + (i % 8), divisi: 'Admin & Kasir', jabatan: i < 4 ? 'Kasir Closing POS' : 'Admin Faktur & Pita', tampilan: buatTampilanKantor(nm, 'cewek', 80 + i) }); });
    /* 7 Security, Mekanik Truk & Umum (total 84 + 1 Pemain = 85 Karyawan!) */
    var nmUmum = ['Pak Mahmud', 'Bang Tigor', 'Mas Wawan', 'Kang Deden', 'Bang Roy', 'Mas Sigit', 'Bu Sri Wahyuni'];
    nmUmum.forEach(function (nm, i) {
      var gdU = i === 6 ? 'cewek' : 'cowok';
      var jbU = i < 3 ? 'Security Gerbang POS' : i < 5 ? 'Mekanik Armada Hino' : 'Staf Kebersihan & Dapur POS';
      out.push({ id: 'pos_umm_' + i, nama: nm, gender: gdU, usia: 28 + (i % 15), divisi: 'Umum & Mekanik', jabatan: jbU, tampilan: buatTampilanKantor(nm, gdU, 95 + i) });
    });
    _cacheKaryawan84 = out;
    return out;
  }
  function daftarKaryawanKantor(S) {
    var gPem = (S && S.profil && S.profil.gender) || 'cowok';
    var uPem = (S && g.KK_KAL && S.profil && S.profil.tglLahir) ? g.KK_KAL.usia(S.hari || 0, S.profil.tglLahir) : 24;
    var pemainRow = {
      id: 'pemain',
      nama: (S && S.namaPemain) || 'Kamu',
      gender: gPem,
      usia: uPem,
      divisi: 'Supir Distrik',
      jabatan: 'Supir Truk Distrik (Kamu)',
      adalahPemain: true,
      tampilan: (S && S.profil && S.profil.tampilan) || null
    };
    return [pemainRow].concat(daftar84RekanKantor());
  }
  function namaSa(kab, kec, idx) { return NAMA_SA[hashStr(kab + kec + idx) % NAMA_SA.length]; }
  function namaInap(kec) { return NAMA_PENGINAPAN[hashStr(kec) % NAMA_PENGINAPAN.length]; }
  function operatorSpbu(kec) { return NAMA_OPERATOR[hashStr('spbu' + kec) % NAMA_OPERATOR.length]; }

  /* ---------- state ---------- */
  function D(S) {
    if (!S.distrib) S.distrib = { aktif: false, perusahaan: 'gg', pos: null, distrik: null, mulai: 0, mulaiKerja: 0, sp: [], absen: [], hadir: {}, bulan: null, minggu: null, fase: null, riwayat: [], slip: null, kru: null, truk: { km: 0, bbm: 60 }, spbu: {}, kuartal: null, lembur: null, thrTahun: 0, utang: 0 };
    var d = S.distrib;
    if (!d.perusahaan) d.perusahaan = 'gg';
    if (!d.p213) {
      d.p213 = 1; d.sp = d.sp || [];
      var bn = d.bulan, adaSp = false;
      d.sp = d.sp.filter(function (x) { if (/memalsukan nota/.test(x.alasan || '')) { adaSp = true; if (bn && bn.ganti) bn.ganti = Math.max(0, bn.ganti - (x.ganti || 725700)); return false; } return true; });
    }
    if (!d.p222) d.p222 = 1;
    if (!d.p221) d.p221 = 1;
    if (!d.p220) d.p220 = 1;
    if (!d.p219) d.p219 = 1;
    if (!d.p216) { d.p216 = 1; d.sp = (d.sp || []).filter(function (x) { return !/^\s*closing terlambat\.?\s*$/.test(x.alasan || ''); }); } /* P216: SP lama karena closing terlambat diputihkan */
    if (d.aktif && d.cuti == null) d.cuti = Math.max(0, Math.floor((S.hari - (d.mulaiKerja || S.hari)) / 30)); /* P215: saldo cuti untuk simpanan lama */
    if (!d.spbu) d.spbu = {};
    if (!d.truk) d.truk = { km: 0, bbm: 60 };
    if (d.truk.bbm == null) d.truk.bbm = 60;
    /* P261 (Poin 7): Migrasi otomatis sales cowok lama ke Sales Cewek pilihan */
    if (d.kru && (!d.kru.salesId || SALES_COWOK_LAMA[d.kru.sales] || d.kru.salesGender !== 'cewek')) {
      var slsDef = cariSalesObj(d.kru.salesId || d.kru.sales);
      d.kru.sales = slsDef.nama;
      d.kru.salesId = slsDef.id;
      d.kru.salesGender = 'cewek';
    }
    return d;
  }
  function aktif(S) { return !!(S && S.distrib && S.distrib.aktif); }
  function perusahaanDari(id) { return PERUSAHAAN.filter(function (x) { return x.id === id; })[0] || PERUSAHAAN[0]; }
  function PK(S) { return perusahaanDari(D(S).perusahaan); }
  function posKu(S) { var d = D(S); return d.pos ? posDari(d.pos) : null; }
  var _cacheDs = {};
  /* distrik untuk perusahaan 6 hari kerja mendapat hari Sabtu dalam kota */
  function distrikUntuk(p, id, P) {
    var asal = p.distrik.filter(function (x) { return x.id === id; })[0]; if (!asal) return null;
    if (P.hari !== 6) return asal;
    var k = p.id + id + P.id; if (_cacheDs[k]) return _cacheDs[k];
    var kota = p.kotaKec.map(function (kc, i) { return [p.kab, kc, i === 0 ? 2 : 1]; });
    var ds = { id: asal.id, nama: asal.nama, ringkas: asal.ringkas, hariLuar: asal.hariLuar, hari: asal.hari.concat([{ spd: false, inap: null, sa: kota, ket: 'Sabtu: sub agent dalam kota, lalu closing' }]) };
    ds.hari[4] = { spd: asal.hari[4].spd, inap: null, sa: asal.hari[4].sa, ket: asal.hari[4].ket.replace(', lalu closing', '') };
    _cacheDs[k] = ds; return ds;
  }
  function distrikKu(S) { var p = posKu(S), d = D(S); return p ? distrikUntuk(p, d.distrik, PK(S)) : null; }
  function nHari(S) { return PK(S).hari; }
  function hariKerjaP(P, n) { var x = dow(n); return x >= 1 && x <= P.hari; }
  function hariKerja(S, n) { return hariKerjaP(PK(S), n); }

  /* ---------- P215: kalender kerja perusahaan (data nyata POS Ketapang) ----------
     - Cuti bersama nasional tidak diikuti; yang libur hanya tanggal merah dan libur perusahaan.
     - Lebaran: jatuh Senin–Jumat → libur Senin–Jumat minggu itu; jatuh Sabtu/Minggu → libur Rabu–Jumat sebelumnya. Masuk Senin berikutnya.
     - Natal: libur 24–27 Desember (masuk H+3), 31 Desember libur bila hari kerja.
     - Tanggal merah di minggu dinas tetap dikerjakan; liburnya ditukar ke Senin (2 tanggal merah → Senin & Selasa) dan muat mundur,
       toko 5 hari tetap dikerjakan. Tanggal merah di hari terakhir (Jumat): pulang sehari lebih awal, toko hari itu dikerjakan Senin depan.
     - Minggu Lebaran/Natal/akhir tahun, atau sisa hari kerja < 3: minggu kantor (tanpa dinas): bersih-bersih kantor, program ke toko kota, atau cuti. */
  function liburNasional(n) { var K0 = KAL(); return K0 && K0.hariIni ? K0.hariIni(n).filter(function (x) { return x.jenis === 'libur'; }) : []; }
  var _blokLeb = {};
  function blokLebaran(y) {
    if (_blokLeb[y] !== undefined) return _blokLeb[y];
    var L = KAL().lebaranTahun ? KAL().lebaranTahun(y) : null, r = null;
    if (L != null) { var dw = dow(L); r = dw >= 1 && dw <= 5 ? { mulai: seninDari(L), akhir: seninDari(L) + 5, L: L } : dw === 6 ? { mulai: L - 3, akhir: L, L: L } : { mulai: L - 4, akhir: L - 1, L: L }; }
    return (_blokLeb[y] = r);
  }
  function liburPerusahaan(n) {
    var t = KAL().tgl(n), bl = blokLebaran(t.y);
    if (bl && n >= bl.mulai && n <= bl.akhir) return 'Libur Lebaran';
    if (t.m === 12 && t.d >= 24 && t.d <= 27) return 'Libur Natal';
    if (t.m === 12 && t.d === 31) return 'Libur akhir tahun';
    var ln = liburNasional(n).filter(function (x) { return x.nama !== 'Idulfitri'; });
    return ln.length ? ln[0].nama : null;
  }
  function liburKhusus(nama) { return nama === 'Libur Lebaran' || nama === 'Libur Natal' || nama === 'Libur akhir tahun'; }
  var _im = {};
  function infoMingguP(P, senin) {
    var k = P.hari + ':' + senin; if (_im[k]) return _im[k];
    var hk = P.hari, last = hk - 1, off = [], khusus = false, i;
    for (i = 0; i < hk; i++) { off[i] = liburPerusahaan(senin + i); if (off[i] && liburKhusus(off[i])) khusus = true; }
    var r = { senin: senin, mulai: 0, akhir: last, kantor: false, libur: {}, dikerja: {}, potongAkhir: false, nLibur: 0, hk: hk, kosong: false };
    function semuaLibur() { r.kantor = true; r.mulai = 0; r.akhir = last; r.libur = {}; r.dikerja = {}; r.potongAkhir = false; for (i = 0; i < hk; i++) if (off[i]) r.libur[i] = off[i]; }
    if (khusus) semuaLibur();
    else {
      var nama = []; for (i = 0; i < last; i++) if (off[i]) nama.push(off[i]);
      r.mulai = nama.length; r.potongAkhir = !!off[last]; r.akhir = last - (r.potongAkhir ? 1 : 0);
      if (r.akhir - r.mulai + 1 < 3) semuaLibur();
      else {
        for (i = r.mulai; i <= r.akhir; i++) if (off[i]) r.dikerja[i] = off[i];
        var tukar = Object.keys(r.dikerja).map(function (x) { return r.dikerja[x]; }), j = 0;
        for (i = 0; i < r.mulai; i++) r.libur[i] = off[i] || ('Libur pengganti ' + (tukar[j++] || 'tanggal merah'));
        if (r.potongAkhir) r.libur[last] = off[last];
      }
    }
    for (i in r.libur) r.nLibur++;
    if (r.kantor) r.kosong = r.nLibur >= hk;
    return (_im[k] = r);
  }
  function infoMinggu(S, senin) { return infoMingguP(PK(S), senin); }
  /* wajib masuk kerja (datang ke POS atau dinas) pada hari n */
  function hariMasuk(S, n) { if (!hariKerja(S, n)) return false; var im = infoMinggu(S, seninDari(n)); return !im.libur[n - im.senin]; }
  function namaLiburHari(S, n) { if (!hariKerja(S, n)) return null; var im = infoMinggu(S, seninDari(n)); return im.libur[n - im.senin] || null; }
  function hariMuat(S, n) { var im = infoMinggu(S, seninDari(n)); return !im.kantor && n === im.senin + im.mulai; }
  function muatMinggu(S, senin) { var im = infoMinggu(S, senin); return im.kantor ? null : senin + im.mulai; }
  function akhirW(S, w) { return w && w.akhir != null ? w.akhir : nHari(S) - 1; }
  function teksMinggu(S, im) {
    var H = HARI_NAMA, nm = [], i, bersih = function (x) { return x.replace('Libur pengganti ', ''); };
    for (i in im.libur) if (nm.indexOf(bersih(im.libur[i])) < 0) nm.push(bersih(im.libur[i]));
    if (im.kantor) return im.kosong ? 'Libur seminggu penuh (' + nm.join(', ') + '). Masuk lagi Senin depan.' : 'Minggu kantor, tidak ada dinas luar kota (' + nm.join(', ') + '). Hari kerja diisi bersih-bersih kantor atau program ke toko dalam kota, atau ambil cuti.';
    if (!im.nLibur) return '';
    var t = [];
    if (im.mulai > 0) t.push(H.slice(0, im.mulai).map(function (x, k) { return x + ': ' + im.libur[k]; }).join(', ') + (Object.keys(im.dikerja).length ? ' (' + Object.keys(im.dikerja).map(function (x) { return H[x] + ' ' + im.dikerja[x]; }).join(', ') + ' tetap dinas)' : '') + ', muat ' + H[im.mulai]);
    if (im.potongAkhir) t.push(H[im.hk - 1] + ' libur (' + im.libur[im.hk - 1] + '): pulang ' + H[im.akhir] + ', toko ' + H[im.hk - 1] + ' dikerjakan Senin depan');
    return t.join('. ') + '. Toko tetap dikerjakan dalam ' + (im.akhir - im.mulai + 1) + ' hari.';
  }
  var _gaji = {};
  function akhirBulanN(n) { var m = KAL().tgl(n).m, e = n; while (KAL().tgl(e + 1).m === m) e++; return e; }
  /* gajian: hari kerja (Senin-Jumat, bukan libur nasional/cuti bersama) terakhir tiap bulan, masuk rekening pukul 07.00 */
  function hariGaji(n) {
    var t = KAL().tgl(n), k = t.y + '-' + t.m; if (_gaji[k]) return _gaji[k];
    var e = akhirBulanN(n); while (e > n - 40 && (dow(e) === 0 || dow(e) === 6 || liburPerusahaan(e))) e--;
    /* Lebaran tanggal 25 ke atas: gaji bulan itu keluar serentak dengan THR */
    var bl = blokLebaran(t.y);
    if (bl) { var tl = KAL().tgl(bl.L), th = hariThr(t.y); if (tl.m === t.m && tl.d >= 25 && th != null && KAL().tgl(th).m === t.m) e = th; }
    return (_gaji[k] = e);
  }
  /* THR: hari kerja terakhir sebelum libur Lebaran perusahaan, masuk pukul 07.00 */
  function hariThr(y) { var bl = blokLebaran(y); if (!bl) return null; var n = bl.mulai - 1; while (dow(n) === 0 || dow(n) === 6 || liburPerusahaan(n)) n--; return n; }
  function kunciBulan(n) { var t = KAL().tgl(n); if (n < hariGaji(n)) return t.y + '-' + t.m; var u = KAL().tgl(akhirBulanN(n) + 1); return u.y + '-' + u.m; }
  function kunciKuartal(n) { var t = KAL().tgl(n); return t.y + '-Q' + Math.ceil(t.m / 3); }
  function bulanIni(S) { var d = D(S), k = kunciBulan(S.hari); if (!d.bulan || d.bulan.kunci !== k) { if (d.bulan && !d.bulan.dibayar) d.bulanTunda = d.bulan; d.bulan = { kunci: k, izin: {}, faktor: {}, tk: 0, gaji: (k === (function () { var t = KAL().tgl(S.hari); return t.y + '-' + t.m; })() ? hariGaji(S.hari) : hariGaji(akhirBulanN(S.hari) + 6)), hadir: {}, spd: {}, potong: 0, ganti: 0, lembur: 0, hariLembur: 0, catatan: [], dibayar: false }; if (d.lemburTunda) { d.bulan.lembur += d.lemburTunda; d.bulan.hariLembur += 1; d.lemburTunda = 0; } } return d.bulan; }
  function siapBulan(b) { if (b) { if (!b.izin) b.izin = {}; if (!b.faktor) b.faktor = {}; if (b.tk == null) b.tk = 0; } return b; }
  function bulanUntuk(S, n) { var d = D(S), b = bulanIni(S); if (kunciBulan(n) === b.kunci) return siapBulan(b); return siapBulan(d.bulanTunda && d.bulanTunda.kunci === kunciBulan(n) ? d.bulanTunda : b); }
  function tandaiHadir(S, n) {
    var d = D(S); if (n == null) n = S.hari; if (!hariMasuk(S, n) || n < d.mulaiKerja) return;
    var iz = d.izin && d.izin[n]; if (iz === 'karantina') return;
    if (iz === 'cuti' || iz === 'cuti nikah') { delete d.izin[n]; if (iz === 'cuti nikah') d.cutiNikah = (d.cutiNikah || 0) + 1; else d.cuti = (d.cuti || 0) + 1; }
    d.hadir[n] = true; bulanUntuk(S, n).hadir[n] = true; if (n === S.hari) d.sakitMulai = null;
  }
  function tandaiSpd(S, n) { var d = D(S); if (n == null) n = S.hari; if (!hariMasuk(S, n) || n < d.mulaiKerja || (d.izin && d.izin[n] === 'karantina')) return; bulanUntuk(S, n).spd[n] = true; tandaiHadir(S, n); }
  function cekThr(S) {
    var d = D(S), y = KAL().tgl(S.hari).y; if (!aktif(S) || d.thrTahun === y) return null;
    var th = hariThr(y), bl = blokLebaran(y); if (th == null) return null;
    if (S.hari < th || (S.hari === th && mnt(S) < 420) || S.hari > bl.akhir + 14 || th < d.mulai) return null;
    d.thrTahun = y; var P = PK(S), bln = Math.floor((th - d.mulaiKerja) / 30);
    if (bln < 1) return null;
    var tTh = KAL().tgl(th), thr = bulat(gajiPokok(S, null, null, tTh.y + '-' + tTh.m) * P.thr * Math.min(1, bln / 12), 1000); masukBank(S, thr, 'THR ' + P.singkat + ' ' + y);
    return '🕌 THR Lebaran dari ' + P.nama + ' ' + rp(thr) + (bln < 12 ? ' (proporsional ' + bln + ' bulan kerja)' : '') + ' masuk rekening.';
  }
  function cekGajian(S) {
    if (!aktif(S)) return null; var d = D(S), out = [], tr = cekThr(S); if (tr) out.push(tr);
    bulanIni(S); var t = d.bulanTunda;
    if (t && !t.dibayar && (t.gaji == null || S.hari > t.gaji || (S.hari === t.gaji && S.menit % 1440 >= 420))) { var sl = bayarTunda(S); if (sl) out.push(teksSlip(S, sl)); }
    return out.length ? out.join(' ') : null;
  }
  function bayarTunda(S) { var d = D(S), t = d.bulanTunda; if (!t || t.dibayar) return null; var sl = bayarGaji(S, t); d.bulanTunda = null; return sl; }
  var NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function namaBulanKunci(k) { var pr = String(k).split('-'); return (NAMA_BULAN[+pr[1] - 1] || pr[1]) + ' ' + pr[0]; }
  /* baris slip gaji: [label, nilai (+ pendapatan, - potongan), catatan] */
  function barisSlip(sl) {
    var r = [['Gaji pokok', sl.pokok, '']];
    if (sl.potSakit) r.push(['Penyesuaian sakit panjang', -sl.potSakit, sl.ketSakit || '']);
    if (sl.rumah) r.push(['Tunjangan rumah', sl.rumah, '']);
    if (sl.kemahalan) r.push(['Tunjangan kemahalan', sl.kemahalan, '']);
    r.push(['Uang makan', sl.makan, sl.hadir + ' hari hadir']);
    r.push(['SPD dinas luar kota', sl.spd, sl.hariSpd + ' hari']);
    if (sl.lembur) r.push(['Lembur', sl.lembur, '']);
    if (sl.klaim) r.push(['Klaim kesehatan', sl.klaim, '']);
    if (sl.potong) r.push(['Potongan ketidakhadiran', -sl.potong, (sl.hariTk || 0) + ' hari tanpa keterangan']);
    if (sl.bpjs) r.push(['BPJS Kesehatan Kelas 2 (1%)', -sl.bpjs, '']);
    if (sl.jht) r.push(['JHT BPJS Ketenagakerjaan (2%)', -sl.jht, '']);
    if (sl.ganti) r.push(['Ganti rugi', -sl.ganti, '']);
    return r;
  }
  function teksSlip(S, sl) {
    var iz = sl.izin || {}, ket = [];
    ['cuti', 'cuti nikah', 'sakit', 'karantina'].forEach(function (k) { if (iz[k]) ket.push(k + ' ' + iz[k] + ' hari'); });
    return '💰 Gaji ' + PK(S).singkat + ' ' + namaBulanKunci(sl.bulan) + ' masuk rekening ' + rp(sl.total) + ': ' + barisSlip(sl).map(function (x) { return x[0] + ' ' + (x[1] < 0 ? '−' : '') + rp(Math.abs(x[1])); }).join(', ') + '.' + (ket.length ? ' Izin: ' + ket.join(', ') + '.' : '') + (sl.utang ? ' Sisa ganti rugi ' + rp(sl.utang) + ' dipotong bulan depan.' : '') + ' Slip lengkap di menu Karier.';
  }
  function masukBank(S, jml, ket) { if (jml <= 0) return; S.bank.saldo = (S.bank.saldo || 0) + jml; if (g.KK_MOTOR && g.KK_MOTOR.catatBank) g.KK_MOTOR.catatBank(S, ket, jml); S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + jml; }
  function keluarUang(S, jml, ket) {
    var sisa = Math.round(jml);
    if (S.uang && S.uang.dompet > 0) { var a = Math.min(S.uang.dompet, sisa); S.uang.dompet -= a; sisa -= a; }
    if (sisa > 0) { S.bank.saldo -= sisa; if (g.KK_MOTOR && g.KK_MOTOR.catatBank) g.KK_MOTOR.catatBank(S, ket, -sisa); }
    if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + Math.round(jml);
  }
  function dana(S) { return Math.max(0, (S.uang && S.uang.dompet) || 0) + Math.max(0, (S.bank && S.bank.saldo) || 0); }

  /* ---------- SP ---------- */
  function spAktif(S) { var d = D(S); return (d.sp || []).filter(function (x) { return S.hari - x.hari < 365; }).sort(function (a, b) { return b.lv - a.lv; })[0] || null; }
  function terbitSp(S, alasan, minLv) {
    var d = D(S), a = spAktif(S), lv = Math.max(a ? a.lv + 1 : 1, minLv || 1);
    if (lv >= 4) { var t = phk(S, alasan); return { lv: 4, teks: t }; }
    d.sp.push({ lv: lv, hari: S.hari, alasan: alasan });
    return { lv: lv, teks: '📄 Kamu menerima SP' + lv + ': ' + alasan + ' Berlaku 1 tahun. Selama SP belum putih, reward kuartal tidak cair.' };
  }
  function keluarKerja(S) {
    var d = D(S); bayarTunda(S); var bkK = bulanIni(S); if (d.lemburTunda) { bkK.lembur += d.lemburTunda; d.lemburTunda = 0; } bayarGaji(S, bkK, true);
    d.aktif = false; d.minggu = null; d.fase = null; d.lembur = null; d.bawa = null; d.klaimTawar = null; d.sakitMulai = null; d.izin = {};
    aturBpjs(S, false);
    return cairJht(S);
  }
  function phk(S, alasan, ket) {
    var tj = keluarKerja(S);
    return '🚫 PHK dari ' + PK(S).nama + ': ' + alasan + (ket || ' (SP3 masih berlaku). Gaji bulan berjalan dibayar sampai hari ini.') + tj;
  }

  /* ---------- gaji bulanan (dirapel) ---------- */
  /* P215: gaji pokok naik 12–17% tiap UMR naik, berlaku mulai gajian April. UMP Kalbar 2021 tidak naik (naik Rp0,65). */
  var UMR_TETAP = { 2021: 1 };
  function naikTahun(y) { return UMR_TETAP[y] ? 0 : 0.12 + (hashStr('naikGaji' + y) % 6) / 100; }
  function faktorGaji(kunci) { var pr = String(kunci).split('-'), y = +pr[0], m = +pr[1], f = 1; for (var t = 2021; t <= y; t++) if (t < y || m >= 4) f *= 1 + naikTahun(t); return f; }
  function posAcuan(S) { return posKu(S) || posUntukKota(S.kota) || POS.ketapang; }
  function gajiPokok(S, p, P, kunci) { p = p || posAcuan(S); P = P || PK(S); return bulat(P.pokok * faktorGaji(kunci || kunciBulan(S.hari)) * ((p && p.umk) || UMK_DASAR_2026) / UMK_DASAR_2026, 1000); }
  function tarif(S, P, kunci) { P = P || PK(S); var p = posAcuan(S); return { pokok: gajiPokok(S, p, P, kunci), rumah: P.rumah || 0, kemahalan: p && p.kemahalan ? (P.kemahalan || 0) : 0, makan: nilai(S, P.makan, 500), spd: nilai(S, P.spd, 500), potong: nilai(S, P.potong), minyak: nilaiMinyak(S, P.minyak), lembur: nilai(S, P.lembur || 0), reward: P.reward, thr: P.thr }; }
  function hariDalamBulan(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function bayarGaji(S, b, sebagian) {
    var d = D(S); if (!b || b.dibayar) return null;
    var pr = b.kunci.split('-'), y = +pr[0], m = +pr[1], nH = hariDalamBulan(y, m), awal = KAL().dn(y, m, 1), akhir = awal + nH - 1;
    var dari = Math.max(awal, d.mulaiKerja || d.mulai), sampai = sebagian ? Math.min(akhir, S.hari) : akhir, porsi = Math.max(0, Math.min(1, (sampai - dari + 1) / nH));
    siapBulan(b);
    var tf = tarif(S, null, b.kunci), hadir = Object.keys(b.hadir).length, spd = Object.keys(b.spd).length;
    var pokok = bulat(tf.pokok * porsi, 1000), rumah = bulat(tf.rumah * porsi, 1000), mahal = bulat(tf.kemahalan * porsi, 1000), makan = hadir * tf.makan, uspd = spd * tf.spd, lembur = b.lembur || 0;
    /* sakit berkepanjangan: bulan 4–6 gaji pokok 50%, bulan 7–9 25%, bulan 10–12 10% (dihitung per hari kalender) */
    var potSakit = 0, hs = 0, fMin = 1; for (var kf in b.faktor) { potSakit += tf.pokok / nH * (1 - b.faktor[kf]); hs++; fMin = Math.min(fMin, b.faktor[kf]); }
    potSakit = bulat(Math.min(pokok, potSakit), 1000);
    var klaim = ambilKlaim(d, b.kunci, sebagian), dasar = pokok - potSakit + rumah + mahal;
    var bpjs = d.aktif ? bulat(dasar * 0.01, 100) : 0, jht = d.aktif ? bulat(dasar * 0.02, 100) : 0, jhtP = d.aktif ? bulat(dasar * 0.037, 100) : 0;
    var utangLalu = d.utang || 0, kotor = dasar + makan + uspd + lembur + klaim - b.potong - bpjs - jht - b.ganti - utangLalu, total = Math.max(0, kotor);
    d.utang = kotor < 0 ? -kotor : 0;
    b.dibayar = true;
    if (jht + jhtP > 0) { var J = akunJht(S); J.saldo = Math.round(J.saldo || 0) + jht + jhtP; }
    if (!sebagian) d.cuti = (d.cuti || 0) + 1;
    var izinN = {}; for (var ki in b.izin) izinN[b.izin[ki]] = (izinN[b.izin[ki]] || 0) + 1;
    masukBank(S, total, 'Gaji ' + PK(S).singkat + ' ' + b.kunci);
    d.slip = { bulan: b.kunci, pokok: pokok, potSakit: potSakit, ketSakit: hs ? hs + ' hari, sisa ' + Math.round(fMin * 100) + '%' : '', rumah: rumah, kemahalan: mahal, makan: makan, hadir: hadir, spd: uspd, hariSpd: spd, lembur: lembur, klaim: klaim, potong: b.potong, hariTk: b.tk || 0, bpjs: bpjs, jht: jht, jhtPerusahaan: jhtP, ganti: b.ganti + utangLalu, total: total, utang: d.utang, izin: izinN, hari: S.hari };
    return d.slip;
  }

  /* ---------- target penjualan dan reward kuartal ---------- */
  function targetMingguPos(S) {
    var p = posKu(S), P = PK(S); if (!p) return 0;
    return Math.round(p.distrik.reduce(function (t, x) { var ds = distrikUntuk(p, x.id, P); return t + ds.hari.reduce(function (u, h) { return u + h.sa.reduce(function (v, s) { return v + (Array.isArray(s[2]) ? (s[2][0] + s[2][1]) / 2 : s[2]); }, 0); }, 0) * 5; }, 0) * 1.02);
  }
  function kuartal(S) { var d = D(S), k = kunciKuartal(S.hari); if (!d.kuartal || d.kuartal.kunci !== k) { if (d.kuartal && !d.kuartal.dinilai) d.kuartalTunda = d.kuartal; d.kuartal = { kunci: k, target: 0, real: 0, minggu: 0, dinilai: false }; } return d.kuartal; }
  /* catat satu minggu penjualan POS: distrik pemain (nyata) + 3 distrik lain (supir lain, acak) */
  function catatPenjualan(S, dusPemain, senin) {
    var p = posKu(S); if (!p) return;
    var q = kuartal(S), tgt = targetMingguPos(S), musim = KAL().apakahRamadan && KAL().apakahRamadan(senin + 2) > 0 ? 1.1 : 1, lain = 0;
    p.distrik.forEach(function (x) { if (x.id === D(S).distrik) return; var ds = distrikUntuk(p, x.id, PK(S)); var e = ds.hari.reduce(function (u, h) { return u + h.sa.reduce(function (v, s) { return v + (Array.isArray(s[2]) ? (s[2][0] + s[2][1]) / 2 : s[2]); }, 0); }, 0) * 5; lain += e * (0.92 + Math.random() * 0.24) * musim; });
    q.target += tgt; q.real += Math.round(dusPemain + lain); q.minggu++;
  }
  function nilaiKuartal(S, q) {
    var d = D(S), P = PK(S); if (!q || q.dinilai) return null; q.dinilai = true;
    var pct = q.target ? q.real / q.target : 0, sp = spAktif(S), pokok = gajiPokok(S);
    var hasil = { kunci: q.kunci, pct: pct, target: q.target, real: q.real, reward: 0, sp: !!sp };
    if (pct >= 1 && !sp && P.reward > 0 && q.minggu >= 6) { hasil.reward = bulat(pokok * P.reward, 1000); masukBank(S, hasil.reward, 'Reward kuartal ' + q.kunci + ' ' + P.singkat); }
    d.riwayatKuartal = [hasil].concat(d.riwayatKuartal || []).slice(0, 8);
    var satuan = P.rokok ? ' batang' : ' ' + P.unit;
    var angka = function (x) { return P.rokok ? Math.round(x * BATANG_PER_DUS).toLocaleString('id-ID') : Math.round(x).toLocaleString('id-ID'); };
    return '📊 Penjualan ' + namaPosKu(S) + ' kuartal ' + q.kunci + ': ' + angka(q.real) + ' dari target ' + angka(q.target) + satuan + ' (' + (Math.floor(pct * 1000) / 10).toLocaleString('id-ID') + '%). ' +
      (hasil.reward ? '🎉 Tembus 100%! Reward ' + rp(hasil.reward) + ' masuk rekening.' : pct >= 1 ? (sp ? 'Tembus target, tapi reward hangus karena SP' + sp.lv + ' masih berlaku.' : q.minggu < 6 ? 'Masa kerja di kuartal ini belum cukup untuk reward.' : '') : 'Belum tembus 100%, reward hangus.');
  }

  /* ---------- lamaran ---------- */
  function bisaLamar(S, pid) {
    var p = posUntukKota(S.kota);
    if (!p) return { ok: false, ket: 'Lowongan supir distrik hanya ada di Pontianak, Ketapang, Singkawang, dan Sintang. Pindah domisili ke salah satu kota itu dulu.' };
    if (S.karier && S.karier.id) return { ok: false, ket: 'Kamu masih terikat kerja kantor. Resign dulu.' };
    if (S.kerjaSupir && S.kerjaSupir.aktif) return { ok: false, ket: 'Kamu masih jadi supir ekspedisi. Resign dulu.' };
    if (S.kerjaBus && S.kerjaBus.aktif) return { ok: false, ket: 'Kamu masih bekerja sebagai Supir Bus. Resign dulu.' };
    return { ok: true, pos: p, ket: '' };
  }
  function namaPos(p, P) { return (P.id === 'gg' ? p.nama : (p.status === 'AO' ? 'Kantor Cabang ' : 'Depo ') + p.nama.replace(/^(AO|POS) /, '')); }
  function lamar(S, arg) {
    var d = D(S), pr = String(arg || '').split(':'), pid = pr.length > 1 ? pr[0] : 'gg', distrikId = pr.length > 1 ? pr[1] : pr[0], cek = bisaLamar(S);
    if (d.aktif) return 'Kamu sudah bekerja sebagai supir distrik.';
    if (!cek.ok) return cek.ket;
    var P = perusahaanDari(pid), p = cek.pos, ds = distrikUntuk(p, distrikId, P); if (!ds) return 'Distrik tidak ditemukan.';
    var sn0 = seninDari(S.hari), im0 = infoMingguP(P, sn0), muat0 = sn0 + im0.mulai;
    var senin = !im0.kantor && (S.hari < muat0 || (S.hari === muat0 && mnt(S) < SENIN_MASUK_AKHIR - 60)) ? sn0 : sn0 + 7;
    var imS = infoMingguP(P, senin), hariMulai = imS.kantor ? null : senin + imS.mulai;
    d.aktif = true; d.perusahaan = P.id; d.pos = p.id; d.distrik = ds.id; d.mulai = S.hari; d.mulaiKerja = senin; d.minggu = null; d.fase = null; d.hadir = {}; d.absen = []; d.lembur = null; d.utang = 0;
    d.izin = {}; d.cuti = 0; d.cutiNikah = 0; d.bawa = null; d.sakitMulai = null; d.klaimTawar = null; d.nikahDicatat = S.pekanPengantin ? S.pekanPengantin.mulaiHari : null;
    aturBpjs(S, true);
    var slsAwal = daftarSalesCewek()[acak(0, SALES_CEWEK_LIST.length - 1)];
    d.kru = { sales: slsAwal.nama, salesId: slsAwal.id, salesGender: 'cewek', helper: NAMA_KRU.helper[acak(0, NAMA_KRU.helper.length - 1)] };
    d.truk = { km: acak(40000, 160000), bbm: 60 };
    d.kuartal = null; kuartal(S); bulanIni(S);
    return { ok: true, teks: '🚛 Diterima jadi supir distrik ' + P.nama + ' (' + P.induk + '), ' + namaPos(p, P) + ', ' + ds.nama + '. Total karyawan kantor: 85 orang termasuk kamu. Truk: ' + P.truk.nama + '. Sales pendamping: ' + d.kru.sales + ' (cewek · bisa kamu atur/ganti di menu kantor), helper: ' + d.kru.helper + '. ' + (hariMulai != null ? 'Muat pertama ' + HARI_NAMA[imS.mulai] + ', ' + namaHari(hariMulai) + (hariMulai === S.hari ? ' (hari ini)' : '') + '. Datang ke POS pukul 06.00–12.00 untuk muat barang.' : 'Minggu pertama (' + namaHari(senin) + ') minggu kantor: ' + teksMinggu(S, imS)) + ' Gaji dibayar di hari kerja terakhir tiap bulan, BPJS Kesehatan Kelas 2 dan JHT ditanggung kantor.' };
  }
  function pilihSales(S, salesId) {
    var d = D(S);
    if (!d.aktif) return 'Kamu belum bekerja sebagai supir distrik.';
    if (S.transit) return 'Tidak bisa mengganti sales saat kendaraan sedang berjalan.';
    if (dinas(S) && !diPos(S)) return 'Pergantian Sales pendamping hanya bisa diatur saat berada di kantor POS / sebelum berangkat dinas luar kota.';
    var sls = cariSalesObj(salesId);
    if (!sls) return 'Data sales tidak ditemukan.';
    d.kru = d.kru || { helper: 'Ujang' };
    d.kru.sales = sls.nama;
    d.kru.salesId = sls.id;
    d.kru.salesGender = 'cewek';
    return { ok: true, sales: sls, teks: '👩 Sales pendamping trukmu berhasil diatur ke ' + sls.nama + ' (' + sls.usia + ' thn · ' + sls.gaya + ')!' };
  }
  function kenalanKaryawanPos(S, karId) {
    var d = D(S);
    if (!d.aktif) return 'Kamu belum bekerja di kantor POS.';
    var kr = daftarKaryawanKantor(S).filter(function (x) { return x.id === karId && !x.adalahPemain; })[0];
    if (!kr) return 'Karyawan tidak ditemukan.';
    S.teman = S.teman || [];
    var sdh = S.teman.filter(function (t) { return t.id === ('pos_' + kr.id) || t.nama.toLowerCase() === kr.nama.toLowerCase(); })[0];
    if (sdh) {
      sdh.hubungan = Math.min(100, (sdh.hubungan || 45) + 6);
      return { ok: true, teman: sdh, teks: '💬 Kamu ngobrol akrab dengan rekan sekantor ' + kr.nama + ' (' + kr.jabatan + '). Hubungan naik jadi ' + Math.round(sdh.hubungan) + '%!' };
    }
    var thnLahir = (g.KK_KAL ? g.KK_KAL.tgl(S.hari || 0).y : 2020) - (kr.usia || 24);
    var tBaru = {
      id: 'pos_' + kr.id,
      npcId: 'pos_' + kr.id,
      nama: kr.nama,
      gender: kr.gender,
      tglLahir: thnLahir + '-06-15',
      peran: 'teman',
      kerja: kr.jabatan + ' (' + PK(S).singkat + ')',
      hubungan: 52,
      perasaan: 25,
      hb: 15,
      hbSkill: kr.hbSkill || (45 + (hashStr(kr.nama) % 45)),
      kabId: d.pos || S.kota,
      kecId: (posKu(S) && posKu(S).kec) || '',
      tampilan: JSON.parse(JSON.stringify(kr.tampilan || {})),
      _wajahEditUser: true
    };
    S.teman.unshift(tBaru);
    return { ok: true, teman: tBaru, teks: '🤝 ' + kr.nama + ' (' + kr.jabatan + ') ditambahkan ke kontak Temanmu! Kalian bisa lanjut chat, jalan bareng, atau collab.' };
  }
  function namaHari(n) { var t = KAL().tgl(n), B = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; return t.d + ' ' + B[t.m - 1] + ' ' + t.y; }
  function resign(S) {
    var d = D(S); if (!d.aktif) return 'Kamu tidak sedang bekerja sebagai supir distrik.';
    if (dinas(S)) return 'Kamu masih dalam minggu dinas. Selesaikan closing di POS dulu.';
    var tj = keluarKerja(S);
    return { ok: true, teks: 'Kamu resign dari ' + PK(S).nama + '. Gaji bulan berjalan sudah dibayar sampai hari ini.' + tj };
  }

  /* ---------- minggu dinas ---------- */
  function buatMinggu(S, senin) {
    var ds = distrikKu(S), stops = [], idx = 0, pk = posKu(S), musim = KAL().apakahRamadan && KAL().apakahRamadan(senin + 2) > 0 ? 1.1 : 1;
    ds.hari.forEach(function (h, hi) {
      h.sa.forEach(function (sp) {
        var n = Array.isArray(sp[2]) ? acak(sp[2][0], sp[2][1]) : sp[2], kc = kecObj(sp[0], sp[1]); if (!kc) return;
        for (var i = 0; i < n; i++) {
          var desa = kc.desa[(i * 3 + hi) % kc.desa.length], dus = Math.max(1, Math.round(acak(2, 8) * musim));
          var ekstra = pk && pk.kab === sp[0] && pk.kotaKec.indexOf(sp[1]) >= 0 ? acak(1, 4) : (kc.medan === 'rusak' || kc.medan === 'tanah') ? acak(10, 22) : acak(6, 14);
          stops.push({ id: 's' + (idx++), hari: hi, kab: sp[0], kec: sp[1], desa: desa, nama: 'SA ' + namaSa(sp[0], sp[1], i + hi * 7), dus: dus, ekstra: ekstra, status: 'belum' });
        }
      });
    });
    var d = D(S), im = infoMinggu(S, senin), bawaLama = (d.bawa || []).slice(), pindah = [];
    /* toko hari terakhir yang libur dipindah ke minggu berikutnya */
    if (im.potongAkhir) { pindah = stops.filter(function (x) { return x.hari > im.akhir; }); stops = stops.filter(function (x) { return x.hari <= im.akhir; }); }
    bawaLama.forEach(function (x) { stops.push({ id: 's' + (idx++), hari: 0, kab: x.kab, kec: x.kec, desa: x.desa, nama: x.nama, dus: x.dus, ekstra: x.ekstra, status: 'belum', bawaan: true }); });
    d.bawa = pindah.map(function (x) { return { kab: x.kab, kec: x.kec, desa: x.desa, nama: x.nama, dus: x.dus, ekstra: x.ekstra }; });
    var total = stops.reduce(function (t, x) { return t + x.dus; }, 0);
    return { jenis: 'distrik', senin: senin, mulai: im.mulai, akhir: im.akhir, potongAkhir: im.potongAkhir, nBawaan: bawaLama.length, nPindah: pindah.length, muat: false, berangkat: false, selesai: false, stops: stops, dus: total, selisihSlop: 0, km: 0, lok: { jenis: 'pos' }, catatan: [], minyak: null };
  }
  function minggu(S) { return D(S).minggu; }
  function lemburAktif(S) { var w = minggu(S); return !!(w && w.jenis === 'lembur'); }
  function dinas(S) { var w = minggu(S); return !!(aktif(S) && w && w.berangkat && !w.selesai); }
  function letakTruk(S) { var w = minggu(S), p = posKu(S); if (!w || !w.berangkat || w.selesai) return titikPos(p); return w.lok.titik || titikPos(p); }
  /* P211: "di POS" hanya sah setelah pemain benar-benar tiba di POS (flag dipos). Tanpa ini, pemain yang sekadar offline ojol di desa pusat kota (desa yang sama dengan POS) ikut dianggap berada di POS. */
  function tandaiDiPos(S, v) { if (S && S.distrib) S.distrib.dipos = !!v; }
  function bersamaTruk(S) {
    if (!aktif(S) || !S.diri || S.diri.posisi === 'kos') return false;
    if (!samaTitik(lokPemain(S), letakTruk(S))) return false;
    var w = minggu(S), diPosTruk = !w || !w.berangkat || w.selesai || !w.lok || w.lok.jenis === 'pos';
    return diPosTruk ? !!D(S).dipos : true;
  }
  function diPos(S) { var p = posKu(S); return !!(p && S.diri && S.diri.posisi !== 'kos' && D(S).dipos && samaTitik(lokPemain(S), titikPos(p))); }
  function hariKeMinggu(S) { var w = minggu(S); return w ? Math.max(0, Math.min(akhirW(S, w), S.hari - w.senin)) : 0; }
  function posAo() { return posDari('pontianak'); }
  function inapLembur() { var a = posAo(); return { kab: a.kab, kec: a.kec }; }
  /* P215: minggu yang muatnya mundur memakai rencana inap dari hari pertama distrik; hari terakhir dinas selalu pulang */
  function inapHari(S, hi) {
    if (lemburAktif(S)) return inapLembur();
    var ds = distrikKu(S), w = minggu(S), mulai = w && w.jenis !== 'lembur' && w.mulai ? w.mulai : 0, ak = w && w.jenis !== 'lembur' ? akhirW(S, w) : nHari(S) - 1;
    if (hi >= ak) return null;
    var h = ds && ds.hari[Math.max(0, hi - mulai)]; return h && h.inap ? { kab: h.inap[0], kec: h.inap[1] } : null;
  }
  function daftarInap(S) { if (lemburAktif(S)) return [inapLembur()]; var ds = distrikKu(S), out = [], ada = {}; (ds ? ds.hari : []).forEach(function (h) { if (h.inap && !ada[h.inap[1]]) { ada[h.inap[1]] = 1; out.push({ kab: h.inap[0], kec: h.inap[1] }); } }); return out; }
  function titikInap(i) { var kc = kecObj(i.kab, i.kec); return titik(i.kab, i.kec, kc ? kc.desa[kc.desa.length > 1 ? 1 : 0] : null); }
  function stopSisa(S) { var w = minggu(S); return w && w.stops ? w.stops.filter(function (x) { return x.status === 'belum'; }) : []; }
  function namaPosKu(S) { return namaPos(posKu(S), PK(S)); }

  function cekKePos(S) {
    var d = D(S), p = posKu(S); if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (S.kota !== p.kab) return 'POS-mu ada di ' + namaPosKu(S) + '.';
    if (S.hari < d.mulaiKerja) { var mk = muatMinggu(S, d.mulaiKerja); return 'Kamu mulai kerja minggu ' + namaHari(d.mulaiKerja) + (mk != null ? ', muat ' + HARI_NAMA[mk - d.mulaiKerja] + ' ' + namaHari(mk) : '') + '. Datang ke POS pukul 06.00–12.00.'; }
    if (karantina(S)) return '🦠 Kamu sedang isolasi mandiri Covid-19 sampai ' + namaHari(d.covid.sampai) + '. Jangan ke POS dulu.';
    if (dinas(S) && !samaTitik(letakTruk(S), titikPos(p))) return 'Truk masih di luar kota bersamamu. Lanjutkan dinas.';
    if (diPos(S)) return 'Kamu sudah di POS.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if ((S.diri.stamina || 0) < 15) return 'Stamina terlalu rendah. Istirahat dulu.';
    return null;
  }
  function masukPos(S) {
    var d = D(S), w = minggu(S), m = mnt(S), kabar = [], im = infoMinggu(S, seninDari(S.hari)), muatH = hariMuat(S, S.hari);
    if (hariMasuk(S, S.hari) && S.hari >= d.mulaiKerja) {
      var batas = muatH ? SENIN_MASUK_AKHIR : POS_MASUK_AKHIR;
      if (m <= batas) { tandaiHadir(S); kabar.push('Absen masuk pukul ' + jamTeks(m) + '.'); }
      else if (m > batas && !d.hadir[S.hari]) kabar.push('Sudah lewat jam masuk (' + jamTeks(batas) + '). Hari ini tetap dihitung tidak masuk.');
    }
    /* lembur ambil barang: Sabtu pagi berangkat ke Pontianak */
    var lb = d.lembur;
    if (lb && lb.status === 'terima' && S.hari === lb.sabtu && (!w || w.selesai) && m <= 12 * 60) {
      d.minggu = w = { jenis: 'lembur', senin: lb.sabtu, muat: false, berangkat: false, selesai: false, stops: [], dus: 0, selisihSlop: 0, km: 0, lok: { jenis: 'pos', titik: titikPos(posKu(S)) }, catatan: [], minyak: null };
      lb.status = 'jalan';
      kabar.push('Lembur ambil barang: bawa truk kosong ke ' + posAo().nama + ', muat, lalu kembali dan bongkar di ' + namaPosKu(S) + '.');
      return kabar.join(' ');
    }
    if ((!w || w.selesai) && muatH && S.hari >= d.mulaiKerja && m <= SENIN_MASUK_AKHIR && !izinHari(S, S.hari)) {
      if (!w || w.senin !== im.senin || w.jenis === 'lembur') { d.minggu = w = buatMinggu(S, im.senin); }
    }
    if (w && !w.selesai) w.lok = { jenis: 'pos', titik: titikPos(posKu(S)) };
    if (w && !w.selesai && w.jenis === 'lembur') kabar.push(w.muat ? 'Truk lembur sudah kembali. Bongkar barang di gudang POS.' : 'Lembur: berangkat ke ' + posAo().nama + '.');
    else if (w && !w.selesai && !w.muat) kabar.push('Muatan ' + distrikKu(S).ringkas + ' minggu ini ' + w.dus + ' dus untuk ' + w.stops.length + ' sub agent' + (w.nBawaan ? ' (termasuk ' + w.nBawaan + ' toko pindahan minggu lalu)' : '') + '. Muat ke truk dulu (±1 jam).' + (im.nLibur && w.senin === im.senin ? ' ' + teksMinggu(S, im) : ''));
    else if (w && !w.selesai && !w.berangkat) kabar.push('Truk sudah termuat ' + w.dus + ' dus. Siap berangkat.');
    else if (w && w.berangkat && !w.selesai) kabar.push(stopSisa(S).length ? 'Masih ada ' + stopSisa(S).length + ' sub agent minggu ini.' : 'Semua sub agent selesai. Lakukan closing.');
    else {
      var nl = namaLiburHari(S, S.hari);
      kabar.push(!hariKerja(S, S.hari) ? 'Hari ini libur.' : nl ? 'Hari ini ' + nl + ', tidak ada kerja.' : im.kantor ? teksMinggu(S, im) : 'Belum ada jadwal distrik hari ini. Bisa bantu bersih-bersih kantor atau program ke toko dalam kota.');
    }
    var ac = acaraHariIni(S); if (ac && !(d.acara && d.acara[ac.id] === S.hari)) kabar.push(ac.ajak);
    return kabar.join(' ');
  }

  /* ---------- uang minyak mingguan ---------- */
  function beriMinyak(S, w) {
    if (!w || w.minyak) return '';
    var P = PK(S), jml = w.jenis === 'lembur' ? nilaiMinyak(S, P.minyakLembur || 1500000) : nilaiMinyak(S, P.minyak);
    w.minyak = { awal: jml, saldo: jml, nota: [], markup: 0, main: 0 };
    return ' Uang minyak ' + rp(jml) + ' diterima dari kantor (sisa dan nota dikembalikan saat closing).';
  }
  function keakraban(S, kec) { return Math.round(D(S).spbu[kec] || 0); }
  function kecSekarang(S) { var t = lokPemain(S); return t ? t.kecId : null; }
  function infoSpbu(S) {
    var t = lokPemain(S); if (!t) return null; var kec = t.kecId;
    return { kec: kec, nama: 'SPBU ' + (t.kecNama || namaKec(t.kabId, kec)), operator: operatorSpbu(kec), akrab: keakraban(S, kec), solar: hargaBbm(S, 'solar'), dex: hargaBbm(S, 'dex'), dexlite: hargaBbm(S, 'dexlite'), kosong: Math.max(0, Math.round(TANGKI - D(S).truk.bbm)) };
  }
  /* mode: jujur | dex (nota ditulis Pertamina Dex) | liter (nota liter +20%) */
  function mulaiIsi(S, mode) {
    var d = D(S), w = minggu(S), sp = infoSpbu(S);
    if (!w || w.selesai || !bersamaTruk(S)) return 'Isi solar hanya saat dinas bersama truk.';
    if (d.fase) return 'Selesaikan bongkar muat dulu.';
    if (!sp || sp.kosong < 5) return 'Tangki truk masih penuh.';
    if (!w.minyak) beriMinyak(S, w);
    if ((mode === 'dex' || mode === 'liter') && sp.akrab < 50) return sp.operator + ' belum cukup akrab untuk diajak "atur nota". Sering isi di sini dan traktir dulu (keakraban ' + sp.akrab + '/50).';
    var L = sp.kosong, asli = Math.round(L * sp.solar / 100) * 100;
    var nota = mode === 'dex' ? { jenis: 'Pertamina Dex', liter: L, nominal: Math.round(L * sp.dex / 100) * 100 } : mode === 'liter' ? { jenis: 'Bio Solar', liter: Math.round(L * 1.2), nominal: Math.round(L * 1.2 * sp.solar / 100) * 100 } : { jenis: 'Bio Solar', liter: L, nominal: asli };
    if (w.minyak.saldo < nota.nominal) {
      if (mode !== 'jujur') return 'Sisa uang minyak tidak cukup untuk nota sebesar itu.';
      var kurang = nota.nominal - w.minyak.saldo; if (dana(S) < kurang) return 'Uang minyak habis dan uang pribadi tidak cukup.';
      keluarUang(S, kurang, 'Talangan solar truk distrik'); w.minyak.talangan = (w.minyak.talangan || 0) + kurang; nota.talangan = kurang;
    }
    d.fase = { jenis: 'isi', total: ISI_MENIT, sisa: ISI_MENIT, mult: 2, isi: { L: L, asli: asli, nota: nota, mode: mode, kec: sp.kec } };
    return { ok: true, teks: '⛽ Isi ' + L + ' L Bio Solar di ' + sp.nama + ' (dilayani ' + sp.operator + ').' };
  }
  function selesaiIsi(S) {
    var d = D(S), f = d.fase, w = minggu(S); d.fase = null; if (!f || !w) return '';
    var x = f.isi, n = x.nota, mk = Math.max(0, n.nominal - x.asli - (n.talangan || 0) * 0);
    d.truk.bbm = Math.min(TANGKI, d.truk.bbm + x.L);
    w.minyak.saldo -= Math.min(w.minyak.saldo, n.nominal);
    w.minyak.nota.push({ hari: S.hari, kec: x.kec, jenis: n.jenis, liter: n.liter, nominal: n.nominal, literAsli: x.L });
    d.spbu[x.kec] = Math.min(100, (d.spbu[x.kec] || 0) + 12);
    if (x.mode !== 'jujur') {
      /* operator ikut menanggung risiko: minta bagian 30% dan keakraban turun */
      var sel = n.nominal - x.asli, jatahOp = bulat(sel * 0.3, 500), untuk = sel - jatahOp;
      w.minyak.markup += sel; w.minyak.main++; S.uang.dompet = (S.uang.dompet || 0) + untuk; w.minyak.mode = (w.minyak.mode || {}); w.minyak.mode[x.mode] = 1;
      d.spbu[x.kec] = Math.max(0, (d.spbu[x.kec] || 0) - 32);
      return '⛽ Tangki penuh. Nota ditulis ' + n.jenis + ' ' + n.liter + ' L ' + rp(n.nominal) + ', padahal yang diisi Bio Solar ' + x.L + ' L ' + rp(x.asli) + '. Selisih ' + rp(sel) + ': ' + rp(jatahOp) + ' untuk ' + operatorSpbu(x.kec) + ', ' + rp(untuk) + ' masuk dompetmu. Kalau ketahuan kantor, langsung SP3.';
    }
    return '⛽ Tangki penuh (' + Math.round(d.truk.bbm) + ' L). Nota Bio Solar ' + x.L + ' L ' + rp(n.nominal) + ' dari uang minyak. Sisa uang minyak ' + rp(w.minyak.saldo) + '.';
  }
  function traktir(S) {
    var d = D(S), sp = infoSpbu(S); if (!sp || !bersamaTruk(S)) return 'Traktir operator SPBU saat kamu bersama truk.';
    d.traktirHari = d.traktirHari || {}; if (d.traktirHari[sp.kec] === S.hari) return 'Hari ini kamu sudah mentraktir ' + sp.operator + '.';
    var h = nilai(S, 25000, 500); if (dana(S) < h) return 'Uang tidak cukup.';
    keluarUang(S, h, 'Traktir operator SPBU'); d.traktirHari[sp.kec] = S.hari; d.spbu[sp.kec] = Math.min(100, (d.spbu[sp.kec] || 0) + 22);
    return { ok: true, teks: '☕ Kamu traktir ' + sp.operator + ' kopi dan sebungkus rokok (' + rp(h) + '). Keakraban ' + keakraban(S, sp.kec) + '/100.' };
  }
  /* pemeriksaan nota saat closing: nota liter dibanding km truk; jenis Dex pada truk yang biasa Bio Solar */
  /* P214 (rahasia GM): audit pasti tangkap nota palsu di minggu ke-4 bulan 1 dan 2 tiap kuartal serta dua minggu terakhir bulan ke-3; di luar itu aman */
  function masaAudit(S) {
    var t = KAL().tgl(S.hari), q = (t.m - 1) % 3, e = akhirBulanN(S.hari);
    if (q < 2) return t.d >= 22 && t.d <= 28;
    return S.hari >= e - 13;
  }
  function periksaMinyak(S, w) {
    var M = w.minyak; if (!M) return { kabar: [] };
    var kabar = [], literNota = M.nota.reduce(function (t, x) { return t + x.liter; }, 0), harap = (w.km || 0) / KML, rasio = harap > 5 ? literNota / harap : 1;
    var p = 0; if (M.markup > 0) { p = 1 - Math.pow(0.92, M.main); if (M.markup > M.awal * 0.2) p += 0.12; if (M.mode && M.mode.liter && rasio > 1.12) p += (rasio - 1.12) * 2.5; }
    p = Math.min(0.8, p);
    kabar.push('Uang minyak: terpakai ' + rp(M.awal - M.saldo) + ' (' + M.nota.length + ' nota, ' + Math.round(literNota) + ' L untuk ' + Math.round(w.km) + ' km), sisa ' + rp(M.saldo) + ' dikembalikan ke kantor.');
    if (M.meting) kabar.push('Meting minggu ini: ' + M.meting + ' titik, total ' + rp(M.metingTotal || 0) + ' (dicatat di laporan sebagai biaya jalan).');
    if (M.talangan) { masukBank(S, M.talangan, 'Klaim talangan solar/meting diganti kantor'); kabar.push('Klaim talangan ' + rp(M.talangan) + ' diganti kantor.'); }
    var ketahuan = M.markup > 0 && masaAudit(S);
    return { kabar: kabar, ketahuan: ketahuan, markup: M.markup, p: p };
  }

  /* ---------- fase muat, bongkar, closing ---------- */
  function mulaiMuat(S) {
    var d = D(S), w = minggu(S);
    if (!w || w.selesai) return 'Belum ada muatan minggu ini.';
    if (w.muat) return 'Truk sudah termuat.';
    if (w.jenis === 'lembur') return 'Barang lembur dimuat di ' + posAo().nama + '.';
    if (!diPos(S)) return 'Muat dilakukan di gudang POS.';
    d.fase = { jenis: 'muat', total: MUAT_MENIT, sisa: MUAT_MENIT, mult: MUAT_MENIT / 16 };
    return { ok: true, teks: '📦 Memuat ' + w.dus + ' dus ' + PK(S).merek[0] + ' dan lainnya ke truk (±1 jam).' };
  }
  function selesaiMuat(S) { var d = D(S), w = minggu(S); d.fase = null; if (w) w.muat = true; return '📦 Muat selesai. ' + (w ? w.dus : 0) + ' dus siap diantar ke ' + (w ? w.stops.length : 0) + ' sub agent.' + (w && (hariMuat(S, S.hari) || S.hari >= w.senin + (w.mulai || 0)) ? beriMinyak(S, w) : ''); }
  function diAo(S) { return samaTitik(lokPemain(S), titikPos(posAo())); }
  function mulaiMuatAo(S) {
    var d = D(S), w = minggu(S); if (!lemburAktif(S) || w.muat) return 'Tidak ada muatan lembur.';
    if (!diAo(S) || !bersamaTruk(S)) return 'Muat barang lembur di gudang ' + posAo().nama + '.';
    d.fase = { jenis: 'muatAo', total: MUAT_AO, sisa: MUAT_AO, mult: MUAT_AO / 18 };
    return { ok: true, teks: '📦 Memuat stok untuk ' + namaPosKu(S) + ' di gudang ' + posAo().nama + ' (±1,5 jam).' };
  }
  function selesaiMuatAo(S) { var d = D(S), w = minggu(S); d.fase = null; w.muat = true; w.dus = acak(380, 520); return '📦 ' + w.dus + ' dus stok POS termuat. Kembali ke ' + namaPosKu(S) + ' (boleh menginap dulu di Pontianak).'; }
  function stopIni(S) { var w = minggu(S); return w && w.lok && w.lok.jenis === 'sa' && w.stops ? w.stops.filter(function (x) { return x.id === w.lok.id; })[0] || null : null; }
  function mulaiBongkar(S, cepat, pita) {
    var d = D(S), st = stopIni(S); if (!st) return 'Kamu tidak sedang di sub agent.';
    if (pita && !perluPita(S, st)) return 'Rokok pita lama di toko ini sudah ditukar tahun ini.';
    if (pita) cepat = false;
    if (st.status !== 'belum') return 'Pesanan sub agent ini sudah diturunkan.';
    var m = mnt(S); if (m < SA_BUKA || m > SA_TUTUP) return st.nama + ' sudah tutup (buka 07.00–20.30). Lanjut besok, atau menginap dulu.';
    var menit = (cepat ? st.dus * 2 + 12 : st.dus * 3 + 25) * (pita ? 2 : 1);
    d.fase = { jenis: 'bongkar', total: menit, sisa: menit, mult: Math.max(2, menit / 12), stop: st.id, cepat: !!cepat, pita: !!pita };
    if (pita) return { ok: true, teks: '🔄 ' + d.kru.helper + ' menurunkan ' + st.dus + ' dus di ' + st.nama + ', lalu menarik rokok pita cukai lama dan memuatnya kembali ke truk (±' + menit + ' menit). ' + d.kru.sales + ' mengurus nota penukaran.' };
    return { ok: true, teks: (cepat ? '📦 ' + d.kru.helper + ' menurunkan cepat ' : '📦 ' + d.kru.helper + ' menurunkan ') + st.dus + ' dus di ' + st.nama + ' (±' + menit + ' menit). ' + d.kru.sales + ' yang mengurus transaksi, nota, dan tagihan dengan agen.' };
  }
  function selesaiBongkar(S) {
    var d = D(S), f = d.fase, w = minggu(S); d.fase = null; if (!f || !w) return '';
    var st = w.stops.filter(function (x) { return x.id === f.stop; })[0]; if (!st) return '';
    st.status = 'selesai'; st.selesaiHari = S.hari;
    var tPita = ''; if (f.pita) { siapPita(S).sudah[kunciToko(st)] = 1; tPita = ' 🔄 Rokok pita cukai lama ditarik dan dimuat ke truk untuk dikembalikan ke POS.'; }
    if (f.cepat && Math.random() < (d.cekMuat != null && S.hari - d.cekMuat <= 1 ? 0.05 : 0.12)) { var sl = acak(1, 3); w.selisihSlop += sl; w.catatan.push(st.nama + ': selisih ' + sl + ' ' + PK(S).unit); }
    tandaiHadir(S); if (!dalamKota(posKu(S), titik(st.kab, st.kec, st.desa))) tandaiSpd(S);
    var sisa = stopSisa(S).length;
    return '✅ ' + st.dus + ' dus diterima ' + st.nama + ' (' + st.desa + ').' + tPita + (sisa ? ' Sisa ' + sisa + ' sub agent minggu ini.' : ' Semua sub agent minggu ini selesai! Wajib mampir ke Pencucian Truk dulu sebelum pulang ke POS untuk closing.');
  }
  /* P257 (Poin 7): Sepulang SPD (setelah SA terakhir selesai), wajib cuci truk dulu sebelum pulang ke POS & closing (1–2 jam normal, 2–3 jam jika ramai) */
  function wajibCuciTruk(S) {
    var d = D(S), w = minggu(S);
    if (!d || !w || !w.berangkat || w.selesai || w.jenis === 'lembur') return false;
    if (stopSisa(S).length > 0) return false;
    return !w.sudahCuci;
  }
  function mulaiCuciTruk(S) {
    var d = D(S), w = minggu(S);
    if (!aktif(S) || !w || w.selesai || !bersamaTruk(S)) return 'Cuci truk hanya bisa dilakukan saat dinas bersama truk.';
    if (d.fase || S.transit) return 'Selesaikan aktivitas atau perjalanan saat ini dulu.';
    if (!wajibCuciTruk(S) && ((d.truk && d.truk.kotor) || 0) < 0.5) return 'Truk masih bersih mengkilap, belum perlu dicuci.';
    var ramai = Math.random() < 0.35;
    var durMenit = ramai ? acak(120, 180) : acak(60, 120); /* 1–2 jam normal, 2–3 jam jika ramai */
    var biaya = nilai(S, 75000, 5000);
    if (!w.minyak) beriMinyak(S, w);
    var dariMinyak = Math.min(w.minyak.saldo || 0, biaya);
    if (dariMinyak > 0) w.minyak.saldo -= dariMinyak;
    var sisaBiaya = biaya - dariMinyak;
    if (sisaBiaya > 0) {
      if (dana(S) < sisaBiaya) return 'Saldo uang minyak & pribadi tidak cukup untuk cuci truk (' + rp(biaya) + ').';
      keluarUang(S, sisaBiaya, 'Talangan cuci truk dinas');
      w.minyak.talangan = (w.minyak.talangan || 0) + sisaBiaya;
    }
    d.fase = { jenis: 'cuci', total: durMenit, sisa: durMenit, mult: Math.max(4, durMenit / 14), cuci: { ramai: ramai, biaya: biaya, menit: durMenit } };
    var jamStr = (Math.round(durMenit / 6) / 10).toString().replace('.', ',') + ' jam';
    return { ok: true, teks: '🚿 Masuk Pencucian Truk (' + (ramai ? 'antrean ramai ±' : 'normal ±') + jamStr + ', biaya ' + rp(biaya) + ' dari operasional). Truk dicuci total sampai kolong & boks bersih!' };
  }
  function selesaiCuciTruk(S) {
    var d = D(S), f = d.fase, w = minggu(S); d.fase = null;
    if (d.truk) { d.truk.kotor = 0; d.truk.jenisKotor = ''; d.truk.lunturHujan = 0; }
    if (w) w.sudahCuci = true;
    var c = (f && f.cuci) || { ramai: false, menit: 90 };
    var jamStr = (Math.round((c.menit || 90) / 6) / 10).toString().replace('.', ',') + ' jam';
    return '✨ Truk selesai dicuci bersih mengkilap (' + (c.ramai ? 'antre ramai ' : '') + jamStr + ')! Sekarang langsung pulang ke ' + namaPosKu(S) + ' untuk closing — Senin pagi mobil siap dinas dalam keadaan bersih.';
  }
  function bolehClosing(S) {
    var w = minggu(S); if (!w || !w.berangkat || w.selesai || w.jenis === 'lembur') return 'Tidak ada minggu dinas yang perlu closing.';
    if (wajibCuciTruk(S)) return 'Wajib cuci truk dulu di Pencucian Truk sebelum closing!';
    if (!diPos(S)) return 'Closing dilakukan di POS.';
    var sisa = stopSisa(S).length, ke = S.hari - w.senin, akhir = akhirW(S, w);
    if (sisa && !(ke > akhir || (ke === akhir && mnt(S) >= 12 * 60))) return 'Masih ada ' + sisa + ' sub agent. Closing dengan sub agent tertinggal baru bisa ' + HARI_NAMA[akhir] + ' siang.';
    return null;
  }
  /* pilihan: 'lapor' (selisih dilaporkan) atau 'tutup' (beli barang sendiri diam-diam) */
  function mulaiClosing(S, pilihan) {
    var d = D(S), w = minggu(S), er = bolehClosing(S); if (er) return er;
    if (w.selisihSlop > 0 && pilihan === 'tutup') {
      var biaya = Math.round(w.selisihSlop * hargaUnit(S, PK(S)) * 1.12 / 1000) * 1000;
      if (dana(S) < biaya) return 'Uang tidak cukup untuk menutup selisih diam-diam (' + rp(biaya) + ').';
      keluarUang(S, biaya, 'Beli barang menutup selisih'); w.tutupDiam = { biaya: biaya, slop: w.selisihSlop };
    }
    d.fase = { jenis: 'closing', total: CLOSING_MENIT, sisa: CLOSING_MENIT, mult: 3 };
    return { ok: true, teks: '🧾 Closing: setor nota penjualan dan nota minyak, hitung sisa barang di truk bersama kepala gudang (±30 menit).' };
  }
  function selesaiClosing(S) {
    var d = D(S), w = minggu(S), P = PK(S); d.fase = null; if (!w) return '';
    var b = bulanIni(S), sisa = stopSisa(S), alasan = [], kabar = [], telat = S.hari - w.senin > akhirW(S, w), hu = hargaUnit(S, P);
    w.selesai = true; w.lok = { jenis: 'pos', titik: titikPos(posKu(S)) };
    if (w.selisihSlop > 0) {
      var ganti = w.selisihSlop * hu;
      if (w.tutupDiam) {
        if (Math.random() < 0.25) { b.ganti += ganti; alasan.push('menutup selisih ' + w.selisihSlop + ' ' + P.unit + ' diam-diam (ketahuan)'); kabar.push('Kepala gudang tahu selisih ditutup dengan barang beli sendiri. Tetap wajib ganti ' + rp(ganti) + '.'); }
        else kabar.push('Selisih ' + w.selisihSlop + ' ' + P.unit + ' tertutup barang yang kamu beli sendiri (' + rp(w.tutupDiam.biaya) + '). Hitungan pas, tidak ada yang tahu.');
      } else { b.ganti += ganti; alasan.push('selisih barang ' + w.selisihSlop + ' ' + P.unit); kabar.push('Selisih ' + w.selisihSlop + ' ' + P.unit + ' di truk. Wajib ganti ' + rp(ganti) + ' (dipotong dari gaji).'); }
    }
    if (sisa.length) { alasan.push(sisa.length + ' sub agent tidak dikunjungi'); kabar.push(sisa.length + ' sub agent tidak terlayani minggu ini.'); }
    if (telat) { var hL = Math.max(1, S.hari - w.senin - akhirW(S, w)), upL = hL * nilai(S, P.lembur || 300000); d.lemburTunda = (d.lemburTunda || 0) + upL; kabar.push('🕐 Closing lewat tengah malam, dihitung lembur ' + rp(upL) + '. Masuk gaji bulan berikutnya, tidak kena SP.'); }
    var pm = periksaMinyak(S, w); kabar = kabar.concat(pm.kabar);
    if (pm.ketahuan) { b.ganti += pm.markup; kabar.push('🚨 Audit nota minyak: nota tidak cocok dengan isi tangki dan kilometer. Uang ' + rp(pm.markup) + ' wajib dikembalikan.'); kabar.push(terbitSp(S, 'memalsukan nota minyak.', 3).teks); if (d.sp.length) d.sp[d.sp.length - 1].ganti = pm.markup; }
    if (d.aktif && alasan.length) kabar.push(terbitSp(S, alasan.join(', ') + '.').teks);
    else if (!alasan.length && !pm.ketahuan) kabar.push('Barang pas, semua sub agent terlayani. Kerja bagus!');
    var dusReal = w.stops.filter(function (x) { return x.status === 'selesai'; }).reduce(function (t, x) { return t + x.dus; }, 0);
    catatPenjualan(S, dusReal, w.senin);
    d.riwayat.unshift({ senin: w.senin, distrik: d.distrik, sa: w.stops.length, selesai: w.stops.length - sisa.length, dus: w.dus, terjual: dusReal, selisih: w.selisihSlop, closing: S.hari, km: Math.round(w.km), minyak: w.minyak ? w.minyak.awal - w.minyak.saldo : 0, markup: w.minyak ? w.minyak.markup : 0 });
    d.riwayat = d.riwayat.slice(0, 12);
    if (d.aktif) { tandaiHadir(S); tawarLembur(S, kabar); }
    return '🧾 Closing ' + distrikKu(S).ringkas + ' selesai. ' + kabar.join(' ');
  }
  function muatAwal(S) {
    var d = D(S), w = minggu(S);
    if (!diPos(S)) return 'Muat dilakukan di gudang POS.';
    if (w && !w.selesai) return 'Minggu ini belum closing.';
    var er = cekMuatAwal(S); if (er) return er;
    d.minggu = buatMinggu(S, seninDari(S.hari) + 7); d.minggu.lok = { jenis: 'pos', titik: titikPos(posKu(S)) };
    return mulaiMuat(S);
  }

  function cekMuatAwal(S) {
    var d = D(S), w = minggu(S); if (!aktif(S)) return 'Belum bekerja.';
    if (w && !w.selesai) return 'Minggu ini belum closing.';
    var im = infoMinggu(S, seninDari(S.hari)), idx = (dow(S.hari) + 6) % 7, imN = infoMinggu(S, seninDari(S.hari) + 7);
    if (idx < (im.kantor ? nHari(S) - 1 : im.akhir)) return 'Muat untuk minggu depan bisa dilakukan setelah closing, mulai hari terakhir dinas sampai Minggu.';
    if (imN.kantor) return 'Minggu depan tidak ada dinas luar kota. ' + teksMinggu(S, imN);
    if (d.lembur && (d.lembur.status === 'terima' || d.lembur.status === 'jalan')) return 'Truk dipakai lembur ambil barang akhir pekan ini.';
    var sn = seninDari(S.hari) + 7; for (var i = 0; i < 7; i++) if (izinHari(S, sn + i)) return 'Minggu depan kamu ' + izinHari(S, sn + i) + '. Muatan dibawa supir cadangan.';
    return null;
  }

  /* ---------- lembur ambil barang ke AO Pontianak (akhir bulan, POS saja, Gudang Garam) ---------- */
  function sabtuIni(S) { var dw = dow(S.hari); return dw === 6 ? S.hari : S.hari + ((6 - dw + 7) % 7); }
  function tawarLembur(S, kabar) {
    var d = D(S), P = PK(S), p = posKu(S); if (!P.lembur || !p || p.status !== 'POS') return;
    var sab = sabtuIni(S), t = KAL().tgl(sab), akhir = hariDalamBulan(t.y, t.m);
    if (t.d <= akhir - 7 || (d.lembur && d.lembur.sabtu === sab)) return;
    d.lembur = { sabtu: sab, status: 'tawar' };
    kabar.push('📞 Kepala gudang menawarkan lembur ambil barang ke ' + posAo().nama + ' Sabtu ini (' + rp(nilai(S, P.lembur)) + '/hari + SPD). Jawab di menu kerja. Kalau ditolak, dioper ke supir distrik lain.');
  }
  function jawabLembur(S, ya) {
    var d = D(S), lb = d.lembur; if (!lb || lb.status !== 'tawar') return 'Tidak ada tawaran lembur.';
    if (S.hari > lb.sabtu) { lb.status = 'lewat'; return 'Tawaran lembur sudah lewat.'; }
    var w = minggu(S); if (ya && w && !w.selesai) return 'Selesaikan closing minggu ini dulu.';
    lb.status = ya ? 'terima' : 'tolak';
    return { ok: true, teks: ya ? '👍 Lembur diterima. Sabtu ' + namaHari(lb.sabtu) + ' datang ke POS pukul 06.00–12.00, bawa truk kosong ke ' + posAo().nama + '.' : 'Lembur ditolak, dioper ke supir distrik lain.' };
  }
  function mulaiBongkarPos(S) {
    var d = D(S), w = minggu(S); if (!lemburAktif(S) || !w.muat) return 'Tidak ada barang lembur untuk dibongkar.';
    if (!diPos(S)) return 'Bongkar di gudang POS.';
    d.fase = { jenis: 'bongkarPos', total: BONGKAR_POS, sisa: BONGKAR_POS, mult: BONGKAR_POS / 14 };
    return { ok: true, teks: '📦 Membongkar ' + w.dus + ' dus stok ke gudang ' + namaPosKu(S) + ' bersama staf gudang (±1 jam).' };
  }
  function selesaiBongkarPos(S) {
    var d = D(S), w = minggu(S), P = PK(S), b = bulanIni(S); d.fase = null;
    var hari = Math.max(1, Math.min(2, S.hari - w.senin + 1)), upah = hari * (nilai(S, P.lembur) + nilai(S, P.spd, 500));
    b.lembur += upah; b.hariLembur += hari; w.selesai = true; w.lok = { jenis: 'pos', titik: titikPos(posKu(S)) };
    if (d.lembur) d.lembur.status = 'selesai';
    var pm = periksaMinyak(S, w), kabar = pm.kabar;
    if (pm.ketahuan) { b.ganti += pm.markup; kabar.push('🚨 Nota minyak lembur tidak cocok. Uang ' + rp(pm.markup) + ' wajib dikembalikan.'); kabar.push(terbitSp(S, 'memalsukan nota minyak.', 3).teks); if (d.sp.length) d.sp[d.sp.length - 1].ganti = pm.markup; }
    d.riwayat.unshift({ senin: w.senin, distrik: 'lembur', sa: 0, selesai: 0, dus: w.dus, closing: S.hari, km: Math.round(w.km), lembur: upah });
    return '📦 Stok dibongkar di gudang. Lembur ' + hari + ' hari: ' + rp(upah) + ' (upah + SPD) dirapel ke gaji. ' + kabar.join(' ');
  }

  /* ---------- perjalanan dengan truk ---------- */
  var KEC_TRUK = 48;
  function rencanaJalan(S, tujT, ekstra) {
    var w = W(), asal = lokPemain(S) || letakTruk(S);
    var km = Math.max(1.5, (w && w.jarakKm ? w.jarakKm(asal, tujT) : 10) + (ekstra || 0)), md = w && w.medanJalan ? w.medanJalan(asal, tujT) : { kec: 1 };
    var menit = Math.max(8, Math.round(km / (KEC_TRUK * (md.kec || 1)) * 60));
    if (menit > 180) menit += Math.floor(menit / 180) * 20;
    return { asal: asal, tujT: tujT, km: Math.round(km * 10) / 10, menit: menit, medan: md, liter: Math.round(km / KML * 10) / 10 };
  }
  function cekJalan(S) {
    var d = D(S), w = minggu(S);
    if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (!w || w.selesai) return 'Tidak ada jadwal dinas aktif.';
    if (!w.muat && w.jenis !== 'lembur') return 'Truk belum dimuat.';
    if (!bersamaTruk(S)) return 'Kamu tidak sedang bersama truk.';
    if (d.fase) return 'Selesaikan bongkar muat dulu.';
    if ((S.diri.stamina || 0) < 6) return 'Stamina habis. Istirahat atau tidur dulu sebelum menyetir.';
    var hb = w.senin + (w.jenis === 'lembur' ? 0 : (w.mulai || 0));
    if (w.lok.jenis === 'pos' && !w.berangkat && S.hari < hb) return 'Jadwal berangkat ' + HARI_NAMA[(dow(hb) + 6) % 7] + ', ' + namaHari(hb) + '.';
    return null;
  }
  /* P204: "meting" = kutipan di jalan (portal desa/kebun, pos warga) di rute pedalaman, tiap titik Rp20-100rb (nilai 2020), dibayar dari uang minyak;
     kurang = talangan pribadi, diklaim saat closing. Jumlah per distrik POS Ketapang (data nyata): Kendawangan 2, Air Upas: kemarau 8 titik @Rp20rb; musim hujan 8-11 titik @20-30rb, jalan rusak parah ±17 titik dengan kutipan 20-100rb,
     Sandai 4 (hanya perjalanan pulang lewat Sungai Melayu), Sukadana 1. POS lain: perkiraan 3. */
  function metingMinggu(S) {
    var p = posKu(S), id = D(S).distrik, ktp = p && p.id === 'ketapang';
    if (ktp && id === 'd1') return { total: 2, bayar: 0, km: 0 };
    if (ktp && id === 'd2') {
      var bln = KAL().tgl(S.hari).m, hujan = bln >= 10 || bln <= 4, rusak = hujan && Math.random() < 0.55, dft = [], i;
      if (rusak) { dft = [100000, 70000, 50000, 30000]; while (dft.length < acak(15, 17)) dft.push([20000, 20000, 30000, 50000][acak(0, 3)]); }
      else if (hujan) { var nn = acak(8, 11); for (i = 0; i < nn; i++) dft.push([20000, 20000, 30000][acak(0, 2)]); }
      else for (i = 0; i < 8; i++) dft.push(20000);
      dft.sort(function () { return Math.random() - 0.5; });
      return { total: dft.length, bayar: 0, km: 0, rusak: rusak, daftar: dft };
    }
    if (ktp && id === 'd3') return { total: 4, bayar: 0, km: 0, pulang: true };
    if (ktp && id === 'd4') return { total: 1, bayar: 0, km: 0 };
    return { total: 3, bayar: 0, km: 0 };
  }
  function kmRencanaMinggu(S, w) {
    if (w.kmRencana) return w.kmRencana;
    var Wl = W(), p = posKu(S), tp = titikPos(p), cur = tp, tot = 0;
    (w.stops || []).slice().sort(function (a, b) { return a.hari - b.hari; }).forEach(function (st) {
      var t = titik(st.kab, st.kec, st.desa); if (!t || !cur || !Wl || !Wl.jarakKm) return;
      tot += Wl.jarakKm(cur, t) + (st.ekstra || 0); cur = t;
    });
    if (cur && tp && Wl && Wl.jarakKm) tot += Wl.jarakKm(cur, tp);
    return (w.kmRencana = Math.max(80, Math.round(tot)));
  }
  function bayarMeting(S, w, km, tujuan) {
    var M = w.minyak; if (!M || w.jenis === 'lembur' || km <= 0) return '';
    if (!w.meting) w.meting = metingMinggu(S);
    var m = w.meting, akhir = !!(tujuan && tujuan.jenis === 'pos'), n = 0;
    if (m.pulang) { if (akhir) n = m.total - m.bayar; }
    else {
      m.km += km;
      var due = akhir ? m.total : Math.min(m.total, Math.round(Math.min(1, m.km / kmRencanaMinggu(S, w)) * m.total));
      n = due - m.bayar;
    }
    if (n <= 0) return '';
    m.bayar += n;
    var tot = 0, tal = 0;
    for (var i = 0; i < n; i++) {
      var b = nilai(S, m.daftar && m.daftar.length ? m.daftar.shift() : 20000 + Math.pow(Math.random(), 1.6) * 80000, 1000); tot += b;
      var dr = Math.min(M.saldo, b); M.saldo -= dr;
      var sisa = b - dr;
      if (sisa > 0) { var bisa = Math.min(sisa, dana(S)); if (bisa > 0) { keluarUang(S, bisa, 'Talangan meting (kutipan jalan) saat dinas'); tal += bisa; } }
    }
    M.meting = (M.meting || 0) + n; M.metingTotal = (M.metingTotal || 0) + tot;
    if (tal > 0) M.talangan = (M.talangan || 0) + tal;
    return ' 🚧 ' + n + ' meting dilewati' + (m.pulang ? ' (Sungai Melayu)' : '') + ', total ' + rp(tot) + (tal > 0 ? ' (uang minyak habis, ' + rp(tal) + ' ditalangi uang pribadi — diklaim saat closing)' : ' dari uang minyak') + '.';
  }
  /* perkiraan solar yang dibutuhkan ke tujuan (liter) */
  function literKe(S, tujuan) {
    var w = minggu(S), t = null, ek = 0; if (!w) return 0;
    if (tujuan.indexOf('sa:') === 0) { var st = (w.stops || []).filter(function (x) { return x.id === tujuan.slice(3); })[0]; if (st) { t = titik(st.kab, st.kec, st.desa); ek = st.ekstra || 0; } }
    else if (tujuan.indexOf('inap:') === 0) { var ip = daftarInap(S).filter(function (x) { return x.kec === tujuan.slice(5); })[0]; if (ip) t = titikInap(ip); }
    else if (tujuan === 'ao') t = titikPos(posAo()); else t = titikPos(posKu(S));
    return t ? rencanaJalan(S, t, ek).liter : 0;
  }
  /* tujuan: 'sa:<id>', 'inap:<kec>', 'pos', 'ao' */
  function jalan(S, tujuan) {
    var er = cekJalan(S); if (er) return er;
    var d = D(S), w = minggu(S), p = posKu(S), tujT = null, nama = '', meta = {}; d.kamar = null;
    if (tujuan.indexOf('sa:') === 0) {
      var st = w.stops.filter(function (x) { return x.id === tujuan.slice(3); })[0]; if (!st || st.status !== 'belum') return 'Sub agent itu sudah selesai.';
      if (st.hari > hariKeMinggu(S)) return st.nama + ' dijadwalkan hari ' + HARI_NAMA[st.hari] + '. Pesanan sub agent baru dilayani sesuai hari jadwalnya (yang tertunda boleh disusul hari berikutnya).';
      tujT = titik(st.kab, st.kec, st.desa); nama = st.nama + ', ' + st.desa; meta = { jenis: 'sa', id: st.id };
    } else if (tujuan.indexOf('inap:') === 0) {
      var ip = daftarInap(S).filter(function (x) { return x.kec === tujuan.slice(5); })[0]; if (!ip) return 'Penginapan tidak ditemukan.';
      tujT = titikInap(ip); nama = namaInap(ip.kec) + ' ' + namaKec(ip.kab, ip.kec); meta = { jenis: 'inap', kec: ip.kec, kab: ip.kab };
    } else if (tujuan === 'ao') { var ao = posAo(); tujT = titikPos(ao); nama = 'Gudang ' + ao.nama; meta = { jenis: 'ao' }; }
    else {
      if (wajibCuciTruk(S)) return '🚿 Semua Sub Agent selesai! Sebelum pulang ke POS & closing, wajib cuci truk dulu di Pencucian Truk (1–2 jam normal, 2–3 jam jika ramai) agar Senin truk bersih kembali.';
      tujT = titikPos(p); nama = namaPosKu(S); meta = { jenis: 'pos' };
    }
    if (!tujT) return 'Lokasi tujuan tidak ditemukan.';
    if (samaTitik(lokPemain(S), tujT)) {
      if (w.lok && w.lok.jenis === meta.jenis && (w.lok.id || w.lok.kec) === (meta.id || meta.kec)) return 'Kamu sudah di ' + nama + '.';
      w.lok = { jenis: meta.jenis, id: meta.id, kec: meta.kec, kab: meta.kab, titik: tujT };
      return { ok: true, langsung: true, teks: '📍 ' + nama + ' ada di tempat yang sama. Truk sudah di sini.' };
    }
    var stE = meta.jenis === 'sa' ? w.stops.filter(function (x) { return x.id === meta.id; })[0] : null;
    var rc = rencanaJalan(S, tujT, stE ? stE.ekstra : 0); rc.tujuan = meta; rc.nama = nama;
    if (rc.liter > d.truk.bbm - 2) return '⛽ Solar truk tinggal ' + Math.round(d.truk.bbm) + ' L, perjalanan ini butuh ±' + Math.ceil(rc.liter) + ' L. Isi dulu di SPBU.';
    var infoM = w.minyak ? '' : beriMinyak(S, w);
    w.berangkat = true; w.lok = { jenis: 'jalan' };
    return { ok: true, rencana: rc, teks: '🚛 Menyetir truk ke ' + nama + ', ' + rc.km + ' km (±' + Math.round(rc.menit / 6) / 10 + ' jam). ' + d.kru.sales + ' dan ' + d.kru.helper + ' ikut di kabin.' + infoM };
  }
  function tiba(S, rc) {
    var d = D(S), w = minggu(S), p = posKu(S); if (!w) return { teks: 'Tiba.', titik: rc.tujT };
    if (S.diri) { S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round(rc.km / 16)); S.diri.kenyang = Math.max(0, (S.diri.kenyang || 0) - Math.round(rc.km / 30)); S.diri.minum = Math.max(0, (S.diri.minum || 0) - Math.round(rc.km / 30)); }
    d.truk.km += rc.km; d.truk.bbm = Math.max(0, d.truk.bbm - rc.liter); w.km = (w.km || 0) + rc.km;
    var t = rc.tujuan || {}, teks, sisaL = ' Solar ' + Math.round(d.truk.bbm) + ' L.';
    w.lok = { jenis: t.jenis, id: t.id, kec: t.kec, kab: t.kab, titik: rc.tujT };
    tandaiDiPos(S, t.jenis === 'pos');
    if (w.jenis !== 'lembur') { tandaiHadir(S); if (!dalamKota(p, rc.tujT)) tandaiSpd(S); }
    if (t.jenis === 'sa') {
      var st = w.stops.filter(function (x) { return x.id === t.id; })[0], m = mnt(S);
      teks = '📍 Tiba di ' + rc.nama + ' pukul ' + jamTeks(m) + '. Pesanan ' + st.dus + ' dus.' + (m < SA_BUKA ? ' Sub agent buka pukul 07.00.' : m > SA_TUTUP ? ' Sub agent sudah tutup, datang lagi besok.' : ' Helper menurunkan dus, sales mengurus transaksi.');
    } else if (t.jenis === 'inap') { var sisaHari = stopSisa(S).filter(function (x) { return x.hari <= hariKeMinggu(S); }).length; teks = '🛏️ Tiba di ' + rc.nama + ' pukul ' + jamTeks(mnt(S)) + '. Penginapan ditanggung kantor.' + (sisaHari ? ' Masih ada ' + sisaHari + ' sub agent jadwal hari ini.' : ' Istirahat, lanjut besok pagi.'); }
    else if (t.jenis === 'ao') teks = '🏢 Tiba di gudang ' + posAo().nama + ' pukul ' + jamTeks(mnt(S)) + '. Muat stok untuk ' + namaPosKu(S) + '.';
    else teks = '🏢 Truk tiba di ' + namaPosKu(S) + ' pukul ' + jamTeks(mnt(S)) + '.' + (w.jenis === 'lembur' ? ' Bongkar stok ke gudang.' : stopSisa(S).length ? ' Masih ada ' + stopSisa(S).length + ' sub agent minggu ini.' : ' Semua sub agent selesai, lakukan closing.');
    var tMet = bayarMeting(S, w, rc.km, t);
    return { teks: teks + tMet + sisaL, titik: rc.tujT };
  }

  /* ---------- tidur di penginapan ---------- */
  var HOTEL = 150000;
  function cekTidur(S, hotel) {
    var w = minggu(S);
    if (!w || w.lok.jenis !== 'inap' || !bersamaTruk(S)) return 'Tidur hanya bisa di penginapan distrik.';
    if (hotel && dana(S) < nilai(S, HOTEL)) return 'Uang tidak cukup untuk hotel (' + rp(nilai(S, HOTEL)) + ').';
    return null;
  }
  function bayarHotel(S) { var h = nilai(S, HOTEL); keluarUang(S, h, 'Hotel saat dinas'); if (S.diri) S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + 2); return h; }

  /* ---------- P208: kegiatan malam di penginapan (sore sampai sebelum tidur) ---------- */
  var MALAM = {
    makan: { label: '🍜 Makan malam bareng kru', menit: 60, biaya: 35000, sub: 'Makan malam di warung bersama kru...' },
    traktir: { label: '🍗 Traktir kru makan malam', menit: 60, biaya: 90000, sub: 'Mentraktir kru makan malam...' },
    ngopi: { label: '☕ Ngopi dan ngobrol dengan sales', menit: 45, biaya: 15000, sub: 'Ngopi sambil ngobrol soal jalan besok...' },
    cek: { label: '🔧 Cek muatan dan segel truk', menit: 40, biaya: 0, sub: 'Mengecek muatan, tali pengikat, dan segel...' },
    rekap: { label: '🧮 Rekap uang minyak dan nota', menit: 30, biaya: 0, sub: 'Menghitung sisa uang minyak dan nota...' },
    telepon: { label: '📞 Telepon keluarga', menit: 20, biaya: 0, sub: 'Menelepon keluarga di rumah...' },
    rebahan: { label: '📱 Rebahan dan main HP', menit: 60, biaya: 0, sub: 'Rebahan di kamar sambil main HP...' },
    cas: { label: '🔌 Cas HP di kamar', menit: 60, biaya: 0, kamar: true, sub: 'HP dicas di colokan kamar...' }
  };
  var URUT_MALAM = ['makan', 'traktir', 'ngopi', 'cek', 'rekap', 'telepon', 'rebahan', 'cas'];
  function malamHari(S) { var d = D(S); if (!d.malam || d.malam.hari !== S.hari) d.malam = { hari: S.hari, sudah: {} }; return d.malam; }
  function biayaMalam(S, id) { return MALAM[id].biaya ? nilai(S, MALAM[id].biaya, 500) : 0; }
  function cekMalam(S, id) {
    var d = D(S), w = minggu(S), m = mnt(S), M = MALAM[id];
    if (!M) return 'Kegiatan tidak dikenal.';
    if (!aktif(S) || !w || w.selesai || !w.lok || w.lok.jenis !== 'inap' || !bersamaTruk(S)) return 'Kegiatan malam hanya di penginapan saat dinas.';
    if (d.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (M.kamar) { if (!kamarAktif(S)) return 'Masuk kamar penginapan dulu.'; }
    else if (m < 14 * 60 || m >= 23 * 60) return 'Kegiatan malam hanya antara pukul 14.00 dan 23.00.';
    if (!M.kamar && malamHari(S).sudah[id]) return 'Sudah dilakukan malam ini.';
    if (id === 'traktir' && malamHari(S).sudah.makan) return 'Sudah makan malam.';
    if (id === 'makan' && malamHari(S).sudah.traktir) return 'Sudah makan malam.';
    if (biayaMalam(S, id) > dana(S)) return 'Uang tidak cukup (' + rp(biayaMalam(S, id)) + ').';
    if (id === 'telepon' && !(S.keluarga && S.keluarga.length)) return 'Belum ada keluarga yang bisa ditelepon.';
    return null;
  }
  function daftarMalam(S) {
    return URUT_MALAM.map(function (id) { return { id: id, label: MALAM[id].label, menit: MALAM[id].menit, biaya: biayaMalam(S, id), err: cekMalam(S, id) }; });
  }
  function mulaiMalam(S, id) {
    var er = cekMalam(S, id); if (er) return er;
    var d = D(S), M = MALAM[id], b = biayaMalam(S, id), teksCas = null;
    if (id === 'cas') { var rc2 = g.KK_DIRI && g.KK_DIRI.casWarung ? g.KK_DIRI.casWarung(S, 1, { gratis: true }) : 'HP belum siap.'; if (typeof rc2 === 'string') return rc2; teksCas = rc2.teks; }
    if (b > 0) keluarUang(S, b, M.label.replace(/^\S+\s/, '') + ' saat dinas');
    if (!M.kamar) malamHari(S).sudah[id] = 1;
    d.fase = { jenis: 'malam', total: M.menit, sisa: M.menit, mult: Math.max(2, M.menit / 10), malam: { id: id, teks: teksCas } };
    return { ok: true, teks: M.label + ' (±' + M.menit + ' menit' + (b ? ', ' + rp(b) : '') + ').' };
  }
  function sisaMeting(S, w) {
    var m = w.meting; if (!m) return { n: 0, rp: 0 };
    var n = Math.max(0, m.total - m.bayar), tot = m.daftar && m.daftar.length ? m.daftar.reduce(function (t, x) { return t + x; }, 0) : n * 50000;
    return { n: n, rp: nilai(S, tot, 1000), pulang: !!m.pulang, rusak: !!m.rusak };
  }
  function selesaiMalam(S) {
    var d = D(S), f = d.fase, w = minggu(S); d.fase = null; if (!f || !w) return '';
    var id = f.malam.id, K = d.kru, sx = S.diri, st = function (v) { return Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (sx.stamina || 0) + v); };
    K.akrab = K.akrab == null ? 30 : K.akrab;
    function kenyang(a, b) { sx.kenyang = Math.min(100, (sx.kenyang || 0) + a); sx.minum = Math.min(100, (sx.minum || 0) + b); }
    if (id === 'makan') { kenyang(45, 20); K.akrab = Math.min(100, K.akrab + 3); sx.stamina = st(2); return '🍜 Makan malam bareng ' + K.sales + ' dan ' + K.helper + '. Perut kenyang, suasana kru makin cair (keakraban ' + K.akrab + '/100).'; }
    if (id === 'traktir') { kenyang(45, 20); K.akrab = Math.min(100, K.akrab + 10); sx.stamina = st(3); return '🍗 Kamu traktir ' + K.sales + ' dan ' + K.helper + ' makan malam. Kru senang (keakraban ' + K.akrab + '/100).'; }
    if (id === 'ngopi') {
      sx.minum = Math.min(100, (sx.minum || 0) + 25); sx.stamina = st(3); K.akrab = Math.min(100, K.akrab + 4);
      if (!w.meting) w.meting = metingMinggu(S);
      var sm = sisaMeting(S, w), besok = hariKeMinggu(S) + 1, sb = w.stops.filter(function (x) { return x.hari <= besok && x.status === 'belum'; }), dusB = sb.reduce(function (t, x) { return t + x.dus; }, 0);
      var info = sb.length ? 'Besok ' + sb.length + ' sub agent, ' + dusB + ' dus.' : 'Besok tidak ada sub agent lagi, tinggal pulang.';
      var mt = sm.n <= 0 ? ' Meting sudah lewat semua.' : sm.pulang ? ' Pulang nanti lewat Sungai Melayu, siapkan ±' + sm.n + ' titik meting (±' + rp(sm.rp) + ').' : sm.rusak ? ' ' + K.sales + ': "Jalan di depan rusak parah, meting banyak. Masih ±' + sm.n + ' titik, ±' + rp(sm.rp) + '."' : ' Meting masih ±' + sm.n + ' titik (±' + rp(sm.rp) + '), jalan aman.';
      return '☕ Ngopi bareng ' + K.sales + '. ' + info + mt;
    }
    if (id === 'cek') { d.cekMuat = S.hari; sx.stamina = Math.max(0, (sx.stamina || 0) - 1); return '🔧 Muatan, tali pengikat, dan segel dicek bersama ' + K.helper + '. Besok kemungkinan selisih barang saat bongkar lebih kecil.'; }
    if (id === 'rekap') {
      var M2 = w.minyak, sm2 = sisaMeting(S, w), uang = M2 ? M2.saldo : 0, lt = Math.round(d.truk.bbm);
      if (!w.meting) w.meting = metingMinggu(S); sm2 = sisaMeting(S, w);
      var perluSolar = Math.max(0, (TANGKI - d.truk.bbm)) * hargaBbm(S, 'solar'), butuh = sm2.rp + perluSolar * 0.5, ket = uang >= butuh ? 'Uang minyak aman sampai closing.' : 'Uang minyak kemungkinan kurang ±' + rp(butuh - uang) + ' — siapkan talangan dan simpan nota untuk klaim.';
      return '🧮 Sisa uang minyak ' + rp(uang) + ', solar di tangki ' + lt + ' L, sisa meting ±' + sm2.n + ' titik (±' + rp(sm2.rp) + '). ' + ket;
    }
    if (id === 'telepon') {
      (S.keluarga || []).forEach(function (kl) { kl.bahagia = Math.min(100, (kl.bahagia || 80) + 6); });
      sx.stamina = st(3); return '📞 Kamu telepon keluarga di rumah. Mereka senang mendengar kabarmu dan semangatmu naik.';
    }
    if (id === 'cas') return f.malam.teks || '🔌 HP dicas di kamar.';
    if (id === 'rebahan') { sx.stamina = st(6); if (S.hp) S.hp.baterai = Math.max(0, (S.hp.baterai || 0) - 6); return '📱 Rebahan sambil main HP sejam. Badan lebih segar, baterai HP berkurang.'; }
    return '';
  }


  /* ---------- P217: kamar penginapan (masing-masing kru punya kamar sendiri) ---------- */
  function nomorMenit(S) { return S.hari * 1440 + mnt(S); }
  function kamarAktif(S) {
    var d = D(S), k = d.kamar; if (!k) return false; var w = minggu(S);
    if (!aktif(S) || !w || w.selesai || !w.lok || w.lok.jenis !== 'inap' || w.lok.kec !== k.kec || !bersamaTruk(S)) { d.kamar = null; return false; }
    return true;
  }
  function masukKamar(S) {
    var d = D(S), w = minggu(S);
    if (!aktif(S) || !w || w.selesai || !w.lok || w.lok.jenis !== 'inap' || !bersamaTruk(S)) return 'Kamar hanya ada di penginapan saat dinas.';
    if (d.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (kamarAktif(S)) return 'Kamu sudah di kamar.';
    d.kamar = { kab: w.lok.kab, kec: w.lok.kec, tamu: null };
    return { ok: true, teks: '🚪 Masuk kamar ' + namaInap(w.lok.kec) + '. Kamu di kamar 2; ' + d.kru.sales + ' di kamar 1 dan ' + d.kru.helper + ' di kamar 3, masing-masing punya kamar sendiri. Ada colokan untuk cas HP.' };
  }
  function keluarKamar(S) {
    var d = D(S); if (!kamarAktif(S)) return 'Kamu tidak sedang di kamar.';
    var tm = tamuKamar(S); d.kamar = null;
    return { ok: true, teks: '🚪 Keluar kamar.' + (tm ? ' ' + tm.nama + ' pamit pulang.' : '') };
  }
  function tamuKamar(S) {
    var d = D(S), k = d.kamar, T = g.KK_TEMAN; if (!k || !k.tamu) return null;
    if (nomorMenit(S) >= k.tamu.sampai || !T || !T.cari(S, k.tamu.id)) { k.tamu = null; return null; }
    return k.tamu;
  }
  function asalTeman(S, x) { var r = g.KK_OJEK && g.KK_OJEK.lokasiRumah ? g.KK_OJEK.lokasiRumah(S) : null; return { kab: x.kabId || (r && r.kabId), kec: x.kecId || (r && r.kecId) }; }
  /* hanya teman lawan jenis yang tinggal di kecamatan penginapan yang bisa datang */
  function daftarTamuKamar(S) {
    var d = D(S), k = d.kamar, T = g.KK_TEMAN, gP = (S.profil && S.profil.gender) || 'cowok', out = [];
    if (!k || !T) return out;
    (S.teman || []).forEach(function (x) {
      if (x.gender === gP) return;
      var as = asalTeman(S, x); if (as.kab !== k.kab || as.kec !== k.kec) return;
      var sy = T.syaratHb(S, x.id);
      out.push({ id: x.id, nama: x.nama, peran: (T.PERAN && T.PERAN[x.peran]) || x.peran, hub: Math.round(x.hubungan || 0), hb: Math.round(x.hb || 0), err: typeof sy === 'string' ? sy : null });
    });
    return out;
  }
  function undangTamu(S, id) {
    var d = D(S), k = d.kamar, T = g.KK_TEMAN; if (!kamarAktif(S)) return 'Masuk kamar penginapan dulu.';
    if (d.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (tamuKamar(S)) return 'Sudah ada tamu di kamar.';
    var m = mnt(S); if (m < 14 * 60 || m >= 23 * 60) return 'Tamu hanya bisa diajak antara pukul 14.00 dan 23.00.';
    var x = T.cari(S, id); if (!x) return 'Teman tidak ditemukan.';
    var as = asalTeman(S, x); if (as.kab !== k.kab || as.kec !== k.kec) return x.nama + ' tinggal jauh dari ' + namaKec(k.kab, k.kec) + ', tidak bisa datang.';
    var sy = T.syaratHb(S, id); if (typeof sy === 'string') return sy;
    k.tamu = { id: x.id, nama: x.nama, gender: x.gender, peran: x.peran, usia: g.KK_KAL ? g.KK_KAL.usia(S.hari, x.tglLahir) : 24, tampilan: x.tampilan || null, sampai: (S.hari + 1) * 1440 + 300 };
    x.hubungan = Math.min(100, (x.hubungan || 0) + 3);
    return { ok: true, teks: '💌 ' + x.nama + ' datang ke kamarmu di ' + namaKec(k.kab, k.kec) + '. Dia pulang sebelum subuh.' };
  }
  /* teman HB dari kru truk (sales cewek atau helper cowok); catatan hubungan disimpan per orang */
  function kruPartner(S, key) {
    var d = D(S); if (!d.aktif || !d.kru) return null;
    var nm = key === 'sales' ? d.kru.sales : key === 'helper' ? d.kru.helper : null; if (!nm) return null;
    var slsObj = key === 'sales' ? cariSalesObj(d.kru.salesId || nm) : null;
    var gKru = key === 'sales' ? 'cewek' : 'cowok';
    d.kruRel = d.kruRel || {}; var r = d.kruRel[key];
    if (!r || r.nama !== nm || r.gender !== gKru) {
      r = d.kruRel[key] = {
        id: slsObj ? slsObj.id : ('kru_' + key),
        nama: nm,
        gender: gKru,
        usia: slsObj ? slsObj.usia : 25,
        hb: 35,
        hbSkill: slsObj ? slsObj.hbSkill : 60,
        perasaan: 45,
        hubungan: 58,
        kru: true,
        tampilan: slsObj ? slsObj.tampilan : buatTampilanKantor(nm, 'cowok', 41)
      };
    }
    return r;
  }
  /* yang boleh diajak join: teman setempat selain tamu utama, sales (cewek), dan helper (cowok) (lawan jenis saja, jam 14.00–23.00) */
  function daftarJoinKamar(S) {
    var d = D(S), out = [], tm = tamuKamar(S), gP = (S.profil && S.profil.gender) || 'cowok', m = mnt(S);
    if (!kamarAktif(S) || !tm) return out;
    daftarTamuKamar(S).forEach(function (c) { if (c.id !== tm.id) out.push({ kode: 'teman:' + c.id, nama: c.nama, ket: 'teman setempat', err: c.err }); });
    [['sales', d.kru.sales, 'cewek'], ['helper', d.kru.helper, 'cowok']].forEach(function (x) {
      out.push({ kode: 'crew:' + x[0], nama: x[1], ket: x[0] + ' (' + x[2] + ')', err: gP === x[2] ? x[1] + ' bukan lawan jenis' : null });
    });
    if (m < 14 * 60 || m >= 23 * 60) out.forEach(function (o) { if (!o.err) o.err = 'Hanya antara 14.00 dan 23.00'; });
    return out;
  }
  function pulangkanTamuKamar(S) {
    var tm = tamuKamar(S); if (!tm) return 'Tidak ada tamu di kamar.';
    D(S).kamar.tamu = null; return { ok: true, teks: tm.nama + ' pamit pulang.' };
  }

  /* P209: uang operasional (uang minyak) yang sedang dipegang, untuk HUD dan Dompet; null bila tidak ada */
  function uangOperasional(S) {
    if (!aktif(S)) return null; var w = minggu(S);
    return w && !w.selesai && w.minyak ? Math.max(0, w.minyak.saldo) : null;
  }
  /* P209: tombol percepatan 3x hanya saat dinas luar kota dan sedang idle di sub agent/penginapan/AO */
  function bolehCepat(S) {
    if (!aktif(S) || !S.distrib) return false; var w = minggu(S);
    return !!(w && w.berangkat && !w.selesai && !D(S).fase && !S.transit && w.lok && (w.lok.jenis === 'sa' || w.lok.jenis === 'inap' || w.lok.jenis === 'ao') && bersamaTruk(S));
  }
  function cepatBerhenti(S) {
    var w = minggu(S), m = mnt(S); if (!w || !w.lok) return true;
    if (w.lok.jenis === 'inap') return m >= 21 * 60 || m < 4 * 60;
    if (w.lok.jenis === 'sa') { var st = stopIni(S); return !st || st.status !== 'belum' || (SA_BUKA > 0 && m >= SA_BUKA) || m >= SA_TUTUP; }
    return m >= 7 * 60 && m < 12 * 60;
  }
  /* ---------- kunci kegiatan lain ---------- */
  function terkunci(S) {
    if (!aktif(S)) return null;
    if (karantina(S)) return '🦠 Kamu sedang isolasi mandiri Covid-19 sampai ' + namaHari(D(S).covid.sampai) + '. Ojol, kedai, dan kendaraan tidak bisa dipakai dulu.';
    var w = minggu(S);
    if (dinas(S) && (bersamaTruk(S) || !(w.lok && w.lok.jenis === 'pos'))) return 'Kamu sedang dinas ' + PK(S).singkat + (w.jenis === 'lembur' ? ' (lembur ambil barang)' : ' (' + distrikKu(S).ringkas + ')') + '. Ojol, kedai, dan kendaraan pribadi tidak bisa dipakai sampai truk kembali ke POS.';
    if (D(S).fase) return 'Sedang bongkar muat.';
    return null;
  }
  function kunciPulang(S) {
    if (!dinas(S) || !bersamaTruk(S)) return null;
    var w = minggu(S);
    if (w.lok && w.lok.jenis === 'pos') return null;
    return 'Kamu sedang dinas bersama truk di ' + (w.lok.titik ? (w.lok.titik.kecNama || w.lok.titik.kabNama) : 'jalan') + '. Bawa truk ke penginapan atau pulang ke POS dulu.';
  }

  /* ---------- P215: izin (cuti, sakit, karantina) ---------- */
  function izinHari(S, n) { var d = D(S); return (d.izin && d.izin[n]) || null; }
  function saldoCuti(S) { var d = D(S); return Math.max(0, d.cuti || 0) + Math.max(0, d.cutiNikah || 0); }
  function karantina(S) { var d = D(S); return !!(aktif(S) && d.covid && S.hari >= d.covid.mulai && S.hari <= d.covid.sampai); }
  function hariCuti(S, jenis) {
    var d = D(S), out = [], n, i;
    if (jenis === 'hari') { n = S.hari; return hariMasuk(S, n) && n >= d.mulaiKerja && !izinHari(S, n) && !d.hadir[n] ? [n] : []; }
    var sn = seninDari(S.hari) + 7, mg = jenis === 'dua' ? 2 : 1;
    for (i = 0; i < 7 * mg; i++) { n = sn + i; if (hariMasuk(S, n) && n >= d.mulaiKerja && !izinHari(S, n)) out.push(n); }
    return out;
  }
  function cekCuti(S, jenis) {
    var d = D(S), w = minggu(S); if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (karantina(S)) return 'Kamu sedang isolasi mandiri.';
    var h = hariCuti(S, jenis);
    if (jenis === 'hari') {
      if (dinas(S)) return 'Kamu sedang dinas. Cuti diajukan sebelum minggu dinas berjalan.';
      if (!hariMasuk(S, S.hari)) return 'Hari ini bukan hari kerja.';
      if (d.hadir[S.hari]) return 'Kamu sudah absen masuk hari ini.';
      if (izinHari(S, S.hari)) return 'Hari ini sudah ' + izinHari(S, S.hari) + '.';
      if (w && !w.selesai && w.muat && w.senin <= S.hari) return 'Truk sudah dimuat untukmu minggu ini.';
    } else {
      if (w && !w.selesai && w.senin > S.hari) return 'Truk sudah dimuat untuk minggu depan. Ajukan cuti sebelum muat.';
      if (!h.length) return 'Tidak ada hari kerja yang bisa dicutikan di minggu itu.';
    }
    if (!h.length) return 'Tidak ada hari kerja yang bisa dicutikan.';
    if (saldoCuti(S) < h.length) return 'Saldo cuti kurang: ' + saldoCuti(S) + ' hari, butuh ' + h.length + ' hari.';
    return null;
  }
  function ajukanCuti(S, jenis) {
    var er = cekCuti(S, jenis); if (er) return er;
    var d = D(S), h = hariCuti(S, jenis); d.izin = d.izin || {};
    h.forEach(function (n) { if (d.cutiNikah > 0) { d.cutiNikah--; d.izin[n] = 'cuti nikah'; } else { d.cuti--; d.izin[n] = 'cuti'; } });
    return { ok: true, teks: '🏖️ Cuti ' + h.length + ' hari kerja disetujui (' + namaHari(h[0]) + (h.length > 1 ? ' s.d. ' + namaHari(h[h.length - 1]) : '') + '). Gaji pokok tetap, uang makan dan SPD tidak ada. Sisa saldo cuti ' + saldoCuti(S) + ' hari.' + (jenis !== 'hari' ? ' Distrik minggu itu dibawa supir cadangan.' : '') };
  }
  function cutiMendatang(S) { var d = D(S), out = []; for (var k in (d.izin || {})) if (+k > S.hari && /^cuti/.test(d.izin[k])) out.push(+k); return out.sort(function (a, b) { return a - b; }); }
  function batalCuti(S) {
    var d = D(S), h = cutiMendatang(S); if (!h.length) return 'Tidak ada cuti mendatang.';
    h.forEach(function (n) { if (d.izin[n] === 'cuti nikah') d.cutiNikah = (d.cutiNikah || 0) + 1; else d.cuti = (d.cuti || 0) + 1; delete d.izin[n]; });
    return { ok: true, teks: 'Cuti ' + h.length + ' hari dibatalkan. Saldo cuti kembali ' + saldoCuti(S) + ' hari.' };
  }
  function faktorSakit(umur) { return umur < 90 ? 1 : umur < 180 ? 0.5 : umur < 270 ? 0.25 : 0.1; }
  /* Covid-19 (Maret 2020–2021): sekali kena, isolasi 14 hari, gaji pokok jalan. Puncak gelombang Delta Juni–Agustus 2021. */
  function cekCovid(S, nBaru, kabar) {
    var d = D(S); if (d.covid || dow(nBaru) !== 1 || nBaru < d.mulaiKerja) return;
    if (nBaru < KAL().dn(2020, 3, 16) || nBaru > KAL().dn(2021, 12, 31)) return;
    var w = minggu(S); if (w && w.berangkat && !w.selesai) return;
    var t = KAL().tgl(nBaru), pel = t.y === 2021 && t.m >= 6 && t.m <= 8 ? 0.04 : 0.006; if (Math.random() >= pel) return;
    d.covid = { mulai: nBaru, sampai: nBaru + 13 }; d.izin = d.izin || {};
    for (var n = nBaru; n <= nBaru + 13; n++) { var iz = d.izin[n]; if (iz === 'cuti nikah') d.cutiNikah = (d.cutiNikah || 0) + 1; else if (iz === 'cuti') d.cuti = (d.cuti || 0) + 1; d.izin[n] = 'karantina'; }
    if (w && !w.selesai && !w.berangkat && w.jenis !== 'lembur') d.minggu = null;
    if (S.diri) { S.diri.kesehatan = Math.max(30, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) - 15); S.diri.stamina = Math.max(10, (S.diri.stamina || 0) - 20); }
    kabar.push('🦠 Hasil swab antigen positif Covid-19. Wajib isolasi mandiri 14 hari sampai ' + namaHari(nBaru + 13) + '. Gaji pokok tetap jalan, uang makan dan SPD tidak ada. Selama isolasi ojol, kedai, dan kendaraan dikunci; distrik dibawa supir cadangan.');
  }

  /* ---------- P215: BPJS Kesehatan Kelas 2 (PPU, ditanggung kantor) dan JHT ---------- */
  function aturBpjs(S, ikut) {
    S.kesehatan = S.kesehatan || { obat: {}, kondom: 0, kbSampai: -1 };
    var bp = S.kesehatan.bpjs || (S.kesehatan.bpjs = { kelas: 0, aktif: false, tunggakan: 0 });
    if (ikut) {
      if (bp.ppu) { bp.aktif = true; return; }
      if (bp.kelas === 1 && bp.aktif) return; /* tetap peserta mandiri Kelas 1 pilihan sendiri */
      bp.sebelum = { kelas: bp.kelas || 0, aktif: !!bp.aktif }; bp.kelas = 2; bp.aktif = true; bp.ppu = true;
    } else if (bp.ppu) {
      var sb = bp.sebelum || { kelas: 0, aktif: false }; bp.kelas = sb.kelas; bp.aktif = !!(sb.aktif && sb.kelas > 0 && !(bp.tunggakan > 0)); bp.ppu = false; delete bp.sebelum;
    }
  }
  /* JHT masuk ke rekening BPJS Ketenagakerjaan yang sama dengan kerja kantoran (S.real.jht); dicairkan lewat "Cairkan JHT" setelah berhenti kerja */
  function akunJht(S) { var R = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null; if (R && R.jht) return R.jht; var d = D(S); return d.jht || (d.jht = { saldo: 0 }); }
  function saldoJht(S) { return Math.round(akunJht(S).saldo || 0); }
  function cairJht(S) { var x = saldoJht(S); return x > 0 ? ' Saldo JHT BPJS Ketenagakerjaan ' + rp(x) + ' bisa dicairkan di menu Karier (Cairkan JHT).' : ''; }

  /* ---------- P215: klaim kesehatan Rp6 juta per tahun (reset tiap awal tahun) ---------- */
  var KLAIM_TAHUN = 6000000;
  function siapKlaim(S) { var d = D(S), y = KAL().tgl(S.hari).y; if (!d.klaim || d.klaim.tahun !== y) d.klaim = { tahun: y, sisa: KLAIM_TAHUN, antri: d.klaim && d.klaim.antri ? d.klaim.antri : [] }; return d.klaim; }
  function tawarKlaim(S, jml, ket) {
    if (!aktif(S) || !(jml > 0)) return false;
    var k = siapKlaim(S), d = D(S); if (k.sisa <= 0) return false;
    var t = d.klaimTawar;
    if (t) { t.jml += Math.round(jml); t.tampil = false; if (t.ket.indexOf(ket) < 0) t.ket.push(ket); }
    else d.klaimTawar = { hari: S.hari, jml: Math.round(jml), ket: [ket] };
    return true;
  }
  function kunciBerikut(k) { var pr = String(k).split('-'), y = +pr[0], m = +pr[1] + 1; if (m > 12) { m = 1; y++; } return y + '-' + m; }
  function nilaiKunci(k) { var pr = String(k).split('-'); return +pr[0] * 12 + +pr[1]; }
  function putuskanKlaim(S, ya) {
    var d = D(S), t = d.klaimTawar; if (!t) return 'Tidak ada belanja kesehatan yang menunggu klaim.';
    d.klaimTawar = null;
    if (!ya || !aktif(S)) return { ok: true, teks: 'Belanja kesehatan ' + rp(t.jml) + ' tidak diklaim.' };
    var k = siapKlaim(S), jml = Math.min(t.jml, k.sisa); if (jml <= 0) return 'Saldo klaim kesehatan tahun ini sudah habis.';
    k.sisa -= jml; var ke = kunciBerikut(kunciBulan(S.hari)); k.antri.push({ kunci: ke, jml: jml, ket: t.ket.join(', '), hari: S.hari });
    return { ok: true, teks: '🧾 Klaim kesehatan ' + rp(jml) + ' (' + t.ket.join(', ') + ') diajukan. Diganti lewat gaji ' + namaBulanKunci(ke) + '. Sisa saldo klaim tahun ini ' + rp(k.sisa) + '.' + (jml < t.jml ? ' ' + rp(t.jml - jml) + ' melebihi saldo, tidak diganti.' : '') };
  }
  function ambilKlaim(d, kunci, semua) {
    var k = d.klaim; if (!k || !k.antri || !k.antri.length) return 0; var tot = 0;
    k.antri = k.antri.filter(function (x) { if (semua || nilaiKunci(x.kunci) <= nilaiKunci(kunci)) { tot += x.jml; return false; } return true; });
    return tot;
  }

  /* ---------- P215: kerja kantor dan acara kantor ---------- */
  var KANTOR = {
    bersih: { label: '🧹 Bersih-bersih kantor dan gudang', menit: 120, stamina: 10, sub: 'Bersih-bersih kantor dan merapikan gudang...' },
    program: { label: '📣 Program ke toko dalam kota', menit: 180, stamina: 14, sub: 'Mengantar program promo dan pajangan ke toko kota...' },
    agustus: { label: '🇮🇩 Ikut upacara dan lomba 17 Agustus', menit: 240, stamina: 12, sub: 'Upacara bendera lalu lomba 17-an di halaman POS...' },
    gathering: { label: '🎉 Ikut gathering tahunan kantor', menit: 480, stamina: 8, sub: 'Gathering tahunan: makan bersama, games, dan doorprize...' }
  };
  function hariGathering(y) {
    var sabtu = [], n; for (n = KAL().dn(y, 11, 1); n <= KAL().dn(y, 12, 20); n++) if (dow(n) === 6) sabtu.push(n);
    return sabtu[hashStr('gathering' + y) % sabtu.length];
  }
  function acaraHariIni(S) {
    if (!aktif(S) || S.hari < D(S).mulaiKerja) return null; var t = KAL().tgl(S.hari);
    if (t.m === 8 && t.d === 17) return { id: 'agustus', ajak: '🇮🇩 Hari ini acara 17 Agustus di ' + namaPosKu(S) + ': upacara pagi lalu lomba. Datang ke POS pukul 06.00–10.00 untuk ikut.' };
    if (S.hari === hariGathering(t.y)) return { id: 'gathering', ajak: '🎉 Hari ini gathering tahunan ' + PK(S).singkat + ' ' + namaPosKu(S) + '. Datang ke POS pukul 06.00–10.00, berangkat bersama.' };
    return null;
  }
  function cekKantor(S, id) {
    var d = D(S), w = minggu(S), m = mnt(S), K = KANTOR[id]; if (!K) return 'Kegiatan tidak dikenal.';
    if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (!diPos(S)) return 'Kegiatan ini di ' + namaPosKu(S) + '.';
    if (d.fase || S.transit) return 'Selesaikan aktivitas saat ini dulu.';
    if (w && w.berangkat && !w.selesai) return 'Kamu sedang dinas.';
    var kh = d.kantorHari && d.kantorHari.hari === S.hari ? d.kantorHari.sudah : {};
    if (kh[id]) return 'Sudah dilakukan hari ini.';
    if (id === 'agustus' || id === 'gathering') {
      var ac = acaraHariIni(S); if (!ac || ac.id !== id) return 'Acara ini tidak ada hari ini.';
      if (m < 6 * 60 || m > 10 * 60) return 'Acara dimulai pagi; datang pukul 06.00–10.00.';
      return null;
    }
    if (!hariMasuk(S, S.hari) || S.hari < d.mulaiKerja) return 'Hari ini bukan hari kerja.';
    if (izinHari(S, S.hari)) return 'Hari ini kamu ' + izinHari(S, S.hari) + '.';
    if (m < 7 * 60 || m > 16 * 60) return 'Kerja kantor pukul 07.00–16.00.';
    return null;
  }
  function daftarKantor(S) { return ['agustus', 'gathering', 'bersih', 'program'].map(function (id) { return { id: id, label: KANTOR[id].label, menit: KANTOR[id].menit, err: cekKantor(S, id) }; }); }
  function mulaiKantor(S, id) {
    var er = cekKantor(S, id); if (er) return er;
    var d = D(S), K = KANTOR[id]; if (!d.kantorHari || d.kantorHari.hari !== S.hari) d.kantorHari = { hari: S.hari, sudah: {} };
    d.kantorHari.sudah[id] = 1;
    d.fase = { jenis: 'kantor', total: K.menit, sisa: K.menit, mult: Math.max(3, K.menit / 12), kantor: { id: id } };
    return { ok: true, teks: K.label + ' (±' + Math.round(K.menit / 6) / 10 + ' jam).' };
  }
  function selesaiKantor(S) {
    var d = D(S), f = d.fase; d.fase = null; if (!f || !f.kantor) return '';
    var id = f.kantor.id, K = KANTOR[id], sx = S.diri; if (sx) sx.stamina = Math.max(0, (sx.stamina || 0) - K.stamina);
    if (id === 'bersih') return '🧹 Kantor dan gudang ' + namaPosKu(S) + ' bersih dan rapi. Kepala gudang senang.';
    if (id === 'program') return '📣 Program promo dan pajangan ' + PK(S).merek[0] + ' sudah diantar ke toko-toko dalam kota bersama ' + d.kru.sales + '.';
    if (id === 'agustus') {
      d.acara = d.acara || {}; d.acara.agustus = S.hari;
      var hd = [0, 50000, 100000, 150000][acak(0, 3)], hn = hd ? nilai(S, hd) : 0; if (hn) masukBank(S, hn, 'Hadiah lomba 17 Agustus kantor');
      if (sx) { sx.kenyang = Math.min(100, (sx.kenyang || 0) + 30); sx.minum = Math.min(100, (sx.minum || 0) + 35); }
      return '🇮🇩 Upacara bendera lalu lomba makan kerupuk, balap karung, dan tarik tambang antar-supir. ' + (hn ? 'Kamu juara, hadiah ' + rp(hn) + ' masuk rekening.' : 'Belum juara tahun ini, tapi seru.');
    }
    if (id === 'gathering') {
      d.acara = d.acara || {}; d.acara.gathering = S.hari;
      var dp = Math.random() < 0.35 ? nilai(S, [250000, 500000, 1000000][acak(0, 2)]) : 0; if (dp) masukBank(S, dp, 'Doorprize gathering kantor');
      if (sx) { sx.kenyang = Math.min(100, (sx.kenyang || 0) + 50); sx.minum = Math.min(100, (sx.minum || 0) + 40); }
      return '🎉 Gathering tahunan seharian bersama seluruh karyawan POS: makan bersama, games, dan pengundian doorprize. ' + (dp ? 'Kamu dapat doorprize ' + rp(dp) + '!' : 'Belum dapat doorprize tahun ini.');
    }
    return '';
  }

  /* ---------- P215: ganti pita cukai (Maret–April), sekali per toko per tahun ---------- */
  function musimPita(S) { var m = KAL().tgl(S.hari).m; return m === 3 || m === 4; }
  function kunciToko(st) { return st.kab + '|' + st.kec + '|' + st.desa + '|' + st.nama; }
  function siapPita(S) { var d = D(S), y = KAL().tgl(S.hari).y; if (!d.pita || d.pita.tahun !== y) d.pita = { tahun: y, sudah: {} }; return d.pita; }
  function perluPita(S, st) { return !!(st && st.status === 'belum' && aktif(S) && PK(S).rokok && musimPita(S) && !siapPita(S).sudah[kunciToko(st)]); }

  /* ---------- pergantian hari ---------- */
  function gantiHari(S, nLama, nBaru) {
    if (S.distrib) S.distrib.cepat = false;
    var d = S.distrib; if (!d || !d.aktif) return [];
    var kabar = [], w = d.minggu, p = posKu(S), P = PK(S); bulanIni(S); kuartal(S);
    if (w && w.berangkat && !w.selesai && w.jenis !== 'lembur' && bersamaTruk(S) && w.lok.titik && !dalamKota(p, w.lok.titik)) tandaiSpd(S, nBaru);
    aturBpjs(S, true);
    if (S.pekanPengantin && S.pekanPengantin.mulaiHari >= d.mulai && d.nikahDicatat !== S.pekanPengantin.mulaiHari) {
      d.nikahDicatat = S.pekanPengantin.mulaiHari; d.cutiNikah = (d.cutiNikah || 0) + 3;
      kabar.push('💍 Selamat menikah! Kantor memberi cuti nikah 3 hari kerja, bisa digabung cuti tahunan sampai 2 minggu. Ajukan di menu Karier.');
    }
    if (hariMasuk(S, nLama) && nLama >= d.mulaiKerja) {
      var b = bulanUntuk(S, nLama), iz = izinHari(S, nLama), sakit = !!(S.diri && (S.diri.sakit || (S.diri.kesehatan != null && S.diri.kesehatan < 35)));
      if (d.hadir[nLama]) d.sakitMulai = null;
      else if (iz) { b.izin[nLama] = iz; if (iz !== 'karantina') d.sakitMulai = null; }
      else if (sakit) {
        b.izin[nLama] = 'sakit'; if (d.sakitMulai == null) d.sakitMulai = nLama; d.absen.push({ hari: nLama, ket: 'sakit' });
        var fS = faktorSakit(nLama - d.sakitMulai);
        kabar.push('🩺 Kemarin tidak masuk kerja distrik, izin sakit dengan surat dokter. ' + (fS < 1 ? 'Sudah sakit ' + Math.floor((nLama - d.sakitMulai) / 30) + ' bulan, gaji pokok tinggal ' + Math.round(fS * 100) + '%.' : 'Gaji pokok tetap, uang makan dan SPD tidak ada.'));
      } else {
        d.sakitMulai = null;
        var pt = tarif(S).potong; b.potong += pt; b.tk = (b.tk || 0) + 1; d.absen.push({ hari: nLama, ket: 'tanpa keterangan' });
        kabar.push('⚠️ Kemarin tidak masuk kerja distrik tanpa keterangan. Potongan ketidakhadiran ' + rp(pt) + '.');
        var spM = (d.sp || []).filter(function (x) { return /mangkir/.test(x.alasan); }).map(function (x) { return x.hari; }), sejak = spM.length ? Math.max.apply(null, spM) : -1;
        var tk = d.absen.filter(function (x) { return x.ket !== 'sakit' && nBaru - x.hari <= 30 && x.hari > sejak; }).length;
        if (tk >= 3) kabar.push(terbitSp(S, 'mangkir ' + tk + ' hari tanpa keterangan.').teks);
      }
      d.absen = d.absen.filter(function (x) { return nBaru - x.hari <= 60; });
    }
    /* sakit berkepanjangan: 3 bulan pertama gaji penuh, lalu 50%, 25%, 10%; bulan ke-13 PHK tanpa pesangon */
    if (d.aktif && d.sakitMulai != null) {
      var umur = nLama - d.sakitMulai;
      if (umur >= 365) { kabar.push(phk(S, 'sakit lebih dari 12 bulan dan dianggap tidak bisa lagi bekerja sesuai standar.', ' Kontrak diputus tanpa pesangon. Gaji bulan berjalan dibayar sampai hari ini.')); return kabar; }
      var fk = faktorSakit(umur); if (fk < 1) bulanUntuk(S, nLama).faktor[nLama] = fk;
    }
    if (d.izin) for (var kz in d.izin) if (+kz < nBaru - 400) delete d.izin[kz];
    if (!d.aktif) return kabar;
    /* lembur: diterima tapi tidak datang Sabtu */
    if (d.lembur && d.lembur.status === 'terima' && nLama >= d.lembur.sabtu) { d.lembur.status = 'batal'; kabar.push(terbitSp(S, 'tidak datang lembur yang sudah disanggupi.').teks); if (!d.aktif) return kabar; }
    if (d.lembur && d.lembur.status === 'tawar' && nLama >= d.lembur.sabtu) d.lembur.status = 'lewat';
    /* truk ditinggal di luar POS */
    if (w && w.berangkat && !w.selesai && w.lok && w.lok.jenis !== 'pos' && w.lok.jenis !== 'jalan' && !bersamaTruk(S)) {
      var skt = !!(S.diri && (S.diri.sakit || (S.diri.kesehatan != null && S.diri.kesehatan < 35)));
      var sisaT = stopSisa(S).length, dusT = w.stops.reduce(function (t, x) { return t + x.dus; }, 0);
      w.selesai = true; w.lok = { jenis: 'pos', titik: titikPos(p) }; d.fase = null;
      if (w.jenis !== 'lembur') catatPenjualan(S, dusT * 0.95, w.senin); else if (d.lembur) d.lembur.status = 'selesai';
      d.riwayat.unshift({ senin: w.senin, distrik: d.distrik, sa: w.stops.length, selesai: w.stops.length - sisaT, dus: w.dus, selisih: w.selisihSlop, closing: nBaru, dijemput: true });
      kabar.push('🚛 Truk ditinggal di luar POS. Kantor mengirim supir cadangan untuk membawanya pulang' + (sisaT ? ' dan menyelesaikan ' + sisaT + ' sub agent' : '') + '.');
      if (!skt) kabar.push(terbitSp(S, 'meninggalkan truk dan muatan saat dinas.').teks);
      if (!d.aktif) return kabar;
      w = d.minggu;
    }
    /* Senin terlewat: distrik dibawa supir cadangan */
    var imL = infoMinggu(S, seninDari(nLama));
    if (!imL.kantor && nLama === imL.senin + imL.mulai && nLama >= d.mulaiKerja && (!w || w.selesai || w.senin > imL.senin || (w.senin === imL.senin && !w.berangkat))) {
      if (w && w.senin === imL.senin && !w.berangkat) d.minggu = null;
      var izL = izinHari(S, nLama); d.bawa = null;
      var dsC = distrikKu(S), eC = dsC.hari.reduce(function (u, h) { return u + h.sa.reduce(function (v, s) { return v + (Array.isArray(s[2]) ? (s[2][0] + s[2][1]) / 2 : s[2]); }, 0); }, 0) * 5;
      catatPenjualan(S, eC * (0.88 + Math.random() * 0.1), nLama);
      kabar.push(izL ? '🚛 Minggu ini kamu ' + izL + '. Distrik ' + dsC.ringkas + ' dibawa supir cadangan.' : '🚛 Kamu tidak berangkat muat distrik kemarin. Minggu ini ' + dsC.ringkas + ' dibawa supir cadangan. Tetap datang ke POS tiap hari kerja agar tidak dihitung mangkir.');
    }
    if (w && w.berangkat && !w.selesai && w.jenis !== 'lembur' && nBaru - w.senin === akhirW(S, w) + 1) kabar.push('⏰ Hari ' + HARI_NAMA[akhirW(S, w)] + ' lewat tapi belum closing. Selesaikan dulu dan closing di POS. Kerja lewat tengah malam dihitung lembur Rp300.000, bukan pelanggaran.');
    cekCovid(S, nBaru, kabar);
    if (nBaru >= d.mulaiKerja) {
      var imB = infoMinggu(S, seninDari(nBaru)), idxB = nBaru - imB.senin;
      if (dow(nBaru) === 1 && imB.nLibur) kabar.push('📅 ' + teksMinggu(S, imB));
      var ac = acaraHariIni(S); if (ac) kabar.push(dinas(S) && bersamaTruk(S) && !diPos(S) ? ac.ajak.replace(/Datang ke POS.*$/, 'Kamu sedang dinas di luar kota, tidak bisa ikut.') : ac.ajak);
      if (idxB < imB.hk && imB.libur[idxB] && dow(nBaru) !== 1) kabar.push('📅 Hari ini ' + imB.libur[idxB] + ', tidak ada kerja.');
    }
    var tThr = cekThr(S); if (tThr) kabar.push(tThr);
    /* cadangan gajian terlewat dan penilaian kuartal */
    var tg = d.bulanTunda; if (tg && !tg.dibayar && (tg.gaji == null || tg.gaji < nBaru)) { var sl = bayarTunda(S); if (sl) kabar.push(teksSlip(S, sl)); }
    if (d.kuartalTunda && !d.kuartalTunda.dinilai) { var hk = nilaiKuartal(S, d.kuartalTunda); d.kuartalTunda = null; if (hk) kabar.push(hk); }
    return kabar;
  }

  /* ---------- data adegan ---------- */
  function adegan(S) {
    if (!aktif(S) || S.transit || !S.diri || S.diri.posisi === 'kos') return null;
    var d = D(S), w = minggu(S), f = d.fase, P = PK(S), an = f && f.jenis !== 'kantor' ? { jenis: f.jenis === 'muatAo' ? 'muat' : f.jenis === 'bongkarPos' ? 'bongkar' : f.jenis, u: Math.max(0, Math.min(1, 1 - f.sisa / f.total)) } : null;
    var trukKotor = (d.truk && d.truk.kotor) || 0, trukJK = (d.truk && d.truk.jenisKotor) || '';
    if (f && f.jenis === 'cuci' && an) trukKotor = Math.max(0, trukKotor * (1 - an.u));
    var slsAdg = cariSalesObj(d.kru.salesId || d.kru.sales);
    var kru = [d.kru.sales + ' (Sales)', d.kru.helper + ' (Helper)'], dasar = { truk: true, unitId: P.truk.id, kotor: trukKotor, jenisKotor: trukJK, kru: kru, kruGender: ['cewek', 'cowok'], kruTampilan: [slsAdg ? slsAdg.tampilan : null, null], anim: an, perusahaan: P.nama, label: P.induk };
    function o(x) { for (var k in dasar) if (x[k] === undefined) x[k] = dasar[k]; return x; }
    if (f && f.jenis === 'cuci') return o({ mode: 'cuci', nama: 'Pencucian Truk ' + ((lokPemain(S) || {}).kecNama || 'Distrik'), sub: (f.cuci && f.cuci.ramai ? 'Antre ramai · ' : '') + 'Steam & cuci boks, kabin, dan kolong truk sampai bersih mengkilap...' });
    if (f && f.jenis === 'isi') return o({ mode: 'spbu', nama: 'SPBU ' + ((lokPemain(S) || {}).kecNama || ''), sub: 'Mengisi Bio Solar... dilayani ' + operatorSpbu(f.isi.kec), operator: operatorSpbu(f.isi.kec) });
    if (diPos(S) && f && f.jenis === 'kantor') return o({ mode: 'pos', nama: namaPosKu(S), anim: null, sub: KANTOR[f.kantor.id].sub });
    if (diPos(S)) return o({ mode: 'pos', nama: namaPosKu(S), sub: an ? (an.jenis === 'muat' ? 'Memuat dus ke truk...' : an.jenis === 'bongkar' ? 'Membongkar stok ke gudang...' : 'Closing: setor nota dan hitung sisa barang...') : (w && !w.selesai ? (w.jenis === 'lembur' ? (w.muat ? 'Truk lembur kembali. Bongkar stok.' : 'Lembur: berangkat ke Pontianak.') : w.muat ? (w.berangkat ? 'Truk di POS. Sub agent terlayani ' + (w.stops.length - stopSisa(S).length) + '/' + w.stops.length + '.' : 'Truk sudah termuat. Siap berangkat.') : 'Muatan minggu ini belum dimuat.') : 'Gudang POS.') });
    if (!w || !bersamaTruk(S)) return null;
    if (w.lok.jenis === 'ao') return o({ mode: 'pos', nama: 'Gudang ' + posAo().nama, sub: an ? 'Memuat stok POS ke truk...' : (w.muat ? 'Stok termuat. Kembali ke POS.' : 'Muat stok untuk POS.') });
    if (w.lok.jenis === 'sa') { var st = stopIni(S); return o({ mode: 'sa', nama: st ? st.nama : 'Sub Agent', sub: an ? 'Helper menurunkan dus, sales mengurus transaksi...' : (st && st.status === 'selesai' ? (wajibCuciTruk(S) ? 'Semua SA selesai! Lanjut cuci truk dulu sebelum ke POS.' : 'Pesanan sudah diturunkan. Lanjut.') : 'Pesanan ' + (st ? st.dus : 0) + ' dus siap diturunkan.') }); }
    if (w.lok.jenis === 'inap') { var kmr = kamarAktif(S) ? { nomor: 2, tamu: tamuKamar(S) } : null; return o({ mode: 'inap', nama: namaInap(w.lok.kec) + ' ' + namaKec(w.lok.kab, w.lok.kec), kamar: kmr, anim: null, sub: f && f.jenis === 'malam' && MALAM[f.malam.id] ? MALAM[f.malam.id].sub : kmr ? (kmr.tamu ? 'Berdua dengan ' + kmr.tamu.nama + ' di kamar 2.' : 'Kamar 2. ' + d.kru.sales + ' di kamar 1, ' + d.kru.helper + ' di kamar 3.') : 'Truk parkir di penginapan.' }); }
    return null;
  }
  function fase(S) { var d = S && S.distrib; return d && d.fase ? d.fase : null; }
  function selesaiFase(S) {
    var f = fase(S); if (!f) return { jenis: null, teks: '' };
    var t = f.jenis === 'kantor' ? selesaiKantor(S) : f.jenis === 'malam' ? selesaiMalam(S) : f.jenis === 'cuci' ? selesaiCuciTruk(S) : f.jenis === 'muat' ? selesaiMuat(S) : f.jenis === 'closing' ? selesaiClosing(S) : f.jenis === 'isi' ? selesaiIsi(S) : f.jenis === 'muatAo' ? selesaiMuatAo(S) : f.jenis === 'bongkarPos' ? selesaiBongkarPos(S) : selesaiBongkar(S);
    return { jenis: f.jenis, teks: t };
  }
  function infoKuartal(S) { var q = kuartal(S); return { kunci: q.kunci, target: q.target, real: q.real, pct: q.target ? q.real / q.target : 0, minggu: q.minggu, batang: PK(S).rokok }; }

  g.KK_DISTRIBUTOR = { buatMinggu: buatMinggu, infoMinggu: infoMinggu, teksMinggu: teksMinggu, hariMasuk: hariMasuk, hariMuat: hariMuat, muatMinggu: muatMinggu, namaLiburHari: namaLiburHari, liburPerusahaan: liburPerusahaan, blokLebaran: blokLebaran, hariThr: hariThr, akhirW: akhirW,
    izinHari: izinHari, saldoCuti: saldoCuti, cekCuti: cekCuti, ajukanCuti: ajukanCuti, batalCuti: batalCuti, cutiMendatang: cutiMendatang, karantina: karantina, faktorSakit: faktorSakit, aturBpjs: aturBpjs,
    saldoJht: saldoJht, tawarKlaim: tawarKlaim, putuskanKlaim: putuskanKlaim, siapKlaim: siapKlaim, KLAIM_TAHUN: KLAIM_TAHUN, barisSlip: barisSlip, namaBulanKunci: namaBulanKunci, faktorGaji: faktorGaji, naikTahun: naikTahun,
    daftarKantor: daftarKantor, mulaiKantor: mulaiKantor, acaraHariIni: acaraHariIni, hariGathering: hariGathering, perluPita: perluPita, musimPita: musimPita, cekMuatAwal: cekMuatAwal, KANTOR: KANTOR, tandaiDiPos: tandaiDiPos, uangOperasional: uangOperasional, bolehCepat: bolehCepat, cepatBerhenti: cepatBerhenti, daftarMalam: daftarMalam, mulaiMalam: mulaiMalam, cekMalam: cekMalam, MALAM: MALAM,
    PERUSAHAAN: PERUSAHAAN, POS: POS, HARI_NAMA: HARI_NAMA, SA_BUKA: SA_BUKA, SA_TUTUP: SA_TUTUP, POS_MASUK_AKHIR: POS_MASUK_AKHIR, SENIN_MASUK_AKHIR: SENIN_MASUK_AKHIR, TANGKI: TANGKI, KML: KML, BATANG_PER_DUS: BATANG_PER_DUS,
    masaAudit: masaAudit, cekGajian: cekGajian, hariGaji: hariGaji, siapkan: D, aktif: aktif, perusahaan: PK, perusahaanDari: perusahaanDari, pos: posKu, posDari: posDari, posUntukKota: posUntukKota, namaPos: namaPos, namaPosKu: namaPosKu, distrik: distrikKu, distrikUntuk: distrikUntuk, minggu: minggu, dinas: dinas, lemburAktif: lemburAktif, nHari: nHari,
    tarif: tarif, gajiPokok: gajiPokok, bisaLamar: bisaLamar, lamar: lamar, resign: resign, hargaUnit: hargaUnit,
    cekKePos: cekKePos, masukPos: masukPos, masukKamar: masukKamar, keluarKamar: keluarKamar, kamarAktif: kamarAktif, kruPartner: kruPartner, daftarJoinKamar: daftarJoinKamar, tamuKamar: tamuKamar, daftarTamuKamar: daftarTamuKamar, undangTamu: undangTamu, pulangkanTamuKamar: pulangkanTamuKamar, titikPos: titikPos, diPos: diPos, diAo: diAo, bersamaTruk: bersamaTruk, letakTruk: letakTruk, hariKeMinggu: hariKeMinggu, inapHari: inapHari, daftarInap: daftarInap, titikInap: titikInap, namaInap: namaInap, namaKec: namaKec,
    stopSisa: stopSisa, stopIni: stopIni, mulaiMuat: mulaiMuat, mulaiBongkar: mulaiBongkar, wajibCuciTruk: wajibCuciTruk, mulaiCuciTruk: mulaiCuciTruk, selesaiCuciTruk: selesaiCuciTruk, bolehClosing: bolehClosing, mulaiClosing: mulaiClosing, muatAwal: muatAwal, mulaiMuatAo: mulaiMuatAo, mulaiBongkarPos: mulaiBongkarPos, jawabLembur: jawabLembur,
    infoSpbu: infoSpbu, literKe: literKe, mulaiIsi: mulaiIsi, traktir: traktir, cekJalan: cekJalan, jalan: jalan, rencanaJalan: rencanaJalan, tiba: tiba, cekTidur: cekTidur, bayarHotel: bayarHotel, HOTEL: HOTEL, nilai: nilai,
    terkunci: terkunci, kunciPulang: kunciPulang, gantiHari: gantiHari, adegan: adegan, fase: fase, selesaiFase: selesaiFase, spAktif: spAktif, hariKerja: function (S, n) { return aktif(S) ? hariKerja(S, n) : hariKerjaP(PERUSAHAAN[0], n); }, dow: dow, seninDari: seninDari, namaHari: namaHari, jamTeks: jamTeks, bulanIni: bulanIni, dalamKota: dalamKota, infoKuartal: infoKuartal, targetMingguPos: targetMingguPos, posAo: posAo,
    daftarSalesCewek: daftarSalesCewek, pilihSales: pilihSales, daftarKaryawanKantor: daftarKaryawanKantor, kenalanKaryawanPos: kenalanKaryawanPos, cariSalesObj: cariSalesObj
  };
})(window);
