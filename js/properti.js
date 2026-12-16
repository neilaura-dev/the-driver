/* properti.js — beli rumah (KPR subsidi FLPP, KPR komersial, atau tunai), pindah dari kos ke rumah, beli dan jual tanah.
   Angka dari nyata.js bagian properti. Pindahan memakai jasa pindahan, gratis kalau punya pikap. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA, KAL = g.KK_KAL, P = N.properti;

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function blnNo(n) { var t = KAL.tgl(n); return t.y * 12 + t.m; }
  function blnTagih(S, tempo) { var t = KAL.tgl(S.hari); return t.y * 12 + t.m + (t.d > tempo ? 1 : 0); }
  function M() { return g.KK_MOTOR; }
  /* daftar kota & daerah seluruh Indonesia untuk beli properti (gabungan peta rute + kota utama Nusantara) */
  var KOTA_EXTRA = {
    denpasar: { nama: 'Denpasar (Bali)', pulau: 'Bali', skala: 1.35 },
    makassar: { nama: 'Makassar', pulau: 'Sulawesi', skala: 1.05 },
    balikpapan: { nama: 'Balikpapan', pulau: 'Kalimantan', skala: 1.15 },
    manado: { nama: 'Manado', pulau: 'Sulawesi', skala: 0.95 },
    banjarmasin: { nama: 'Banjarmasin', pulau: 'Kalimantan', skala: 0.95 },
    pontianak: { nama: 'Pontianak', pulau: 'Kalimantan', skala: 0.95 },
    malang: { nama: 'Malang', pulau: 'Jawa', skala: 1.05 },
    solo: { nama: 'Solo (Surakarta)', pulau: 'Jawa', skala: 0.95 },
    jayapura: { nama: 'Jayapura (Papua)', pulau: 'Papua', skala: 1.15 }
  };
  function daftarKota() {
    var out = [], seen = {};
    if (g.KK_RUTE && g.KK_RUTE.kota) {
      Object.keys(g.KK_RUTE.kota).forEach(function (id) {
        var k = g.KK_RUTE.kota[id]; seen[id] = 1;
        out.push({ id: id, nama: k.nama, pulau: k.pulau || 'Indonesia' });
      });
    }
    Object.keys(KOTA_EXTRA).forEach(function (id) {
      if (!seen[id]) out.push({ id: id, nama: KOTA_EXTRA[id].nama, pulau: KOTA_EXTRA[id].pulau });
    });
    return out;
  }
  function namaKota(id) {
    if (g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id]) return g.KK_RUTE.kota[id].nama;
    if (KOTA_EXTRA[id]) return KOTA_EXTRA[id].nama;
    var k = N.kota.filter(function (x) { return x.id === id; })[0];
    return k ? k.nama : id;
  }
  function faktorHargaRumahTahun(S) {
    var thn = (S && S.hari != null && KAL.tgl) ? KAL.tgl(S.hari).y : 2026;
    if (thn <= 2020) return 0.78;
    if (thn === 2021) return 0.81;
    if (thn === 2022) return 0.85;
    if (thn === 2023) return 0.89;
    if (thn === 2024) return 0.93;
    if (thn === 2025) return 0.965;
    if (thn === 2026) return 1.0;
    return Math.pow(1.052, Math.min(25, thn - 2026));
  }
  function hargaSubsidiTahun(S, kotaId) {
    var thn = (S && S.hari != null && KAL.tgl) ? KAL.tgl(S.hari).y : 2026;
    var rk = g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[kotaId];
    var pl = String((KOTA_EXTRA[kotaId] && KOTA_EXTRA[kotaId].pulau) || (rk && rk.pulau) || '');
    var isJabo = kotaId === 'jakarta' || kotaId === 'bogor' || kotaId === 'depok' || kotaId === 'tangerang' || kotaId === 'bekasi';
    var isKal = /Kalimantan/i.test(pl);
    var isPap = /Papua/i.test(pl);
    var base26 = isPap ? 240e6 : isJabo ? 185e6 : isKal ? 182e6 : 166e6;
    /* Kepmen PUPR FLPP resmi 2020-2026 */
    if (thn <= 2022) base26 = isPap ? 219e6 : isJabo ? 168e6 : isKal ? 1645e5 : 1505e5;
    else if (thn === 2023) base26 = isPap ? 234e6 : isJabo ? 181e6 : isKal ? 177e6 : 162e6;
    else if (thn > 2026) base26 = Math.round(base26 * Math.pow(1.045, Math.min(25, thn - 2026)) / 500000) * 500000;
    return base26;
  }
  function infoHargaTahun(S) {
    var thn = (S && S.hari != null && KAL.tgl) ? KAL.tgl(S.hari).y : 2026;
    return { tahun: thn, faktor: faktorHargaRumahTahun(S) };
  }
  function faktorPropertiNegara(kotaId) {
    var neg = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kotaId) : 'id';
    if (!neg || neg === 'id') return 1;
    if (/^(ch|no|is)$/.test(neg)) return 7.5;
    if (/^(sg|gb|hk|mo|mc|lu)$/.test(neg)) return 6.5;
    if (/^(de|fr|nl|be|at|dk|se|fi|ie|jp|kr|ae)$/.test(neg)) return 4.8;
    if (/^(it|es|pt|qa|kw|bh|om)$/.test(neg)) return 3.8;
    if (/^(sa|tw|cz|pl|hu|gr|cy|ee|lv|lt|si|hr)$/.test(neg)) return 2.5;
    if (/^(tr|my|th|cn|ru|ro|bg|rs|sk)$/.test(neg)) return 1.8;
    return 1.2;
  }
  function dataKota(S, kotaId) {
    var id = kotaId || S.kota;
    var fp = faktorHargaRumahTahun(S);
    var fNeg = faktorPropertiNegara(id);
    if (P.kota[id]) {
      var ref = P.kota[id];
      var c0 = ref._d_komersial || ref.komersial || 550e6;
      var k0 = ref._d_klaster || ref.klaster || Math.round(c0 * 1.78 / 1e7) * 1e7;
      var m0 = ref._d_mewah || ref.mewah || 3000e6;
      var t0 = ref._d_tanahM2 || ref.tanahM2 || 1200000;
      return {
        subsidi: hargaSubsidiTahun(S, id),
        komersial: Math.round(c0 * fp / 5e6) * 5e6,
        klaster: Math.round(k0 * fp / 10e6) * 10e6,
        mewah: Math.round(m0 * fp / 25e6) * 25e6,
        tanahM2: Math.round(t0 * fp / 50000) * 50000,
        jarak: ref.jarak || { subsidi: 13, komersial: 6, klaster: 5, mewah: 4 }
      };
    }
    var rk = g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id];
    var sk = KOTA_EXTRA[id] ? KOTA_EXTRA[id].skala : (rk ? (rk.tema === 'metropolis' ? 1.45 : rk.tema === 'kotaBesar' ? 1.15 : 0.95) : 1.0);
    return {
      subsidi: Math.round(hargaSubsidiTahun(S, id) * fNeg / 5e6) * 5e6,
      komersial: Math.round(450e6 * sk * fNeg * fp / 5e6) * 5e6,
      klaster: Math.round(820e6 * sk * fNeg * fp / 10e6) * 10e6,
      mewah: Math.round(2400e6 * sk * fNeg * fp / 25e6) * 25e6,
      tanahM2: Math.round(1000000 * sk * fNeg * fp / 50000) * 50000,
      jarak: { subsidi: 13, komersial: 6, klaster: 5, mewah: 4 }
    };
  }
  function buatRuangan(tipe) {
    var namaList = tipe === 'mewah'
      ? ['Ruang Keluarga', 'Kamar Utama', 'Kamar Anak 1', 'Kamar Anak 2', 'Kamar Ipar', 'Dapur & Dining', 'Kamar Mandi Utama', 'Ruang Kerja', 'Garasi']
      : tipe === 'klaster'
        ? ['Ruang Keluarga', 'Kamar Utama', 'Kamar Anak', 'Kamar Ipar', 'Dapur & Dining', 'Kamar Mandi', 'Carport']
        : tipe === 'komersial'
          ? ['Ruang Tamu', 'Kamar Utama', 'Kamar 2', 'Kamar Ipar', 'Dapur', 'Kamar Mandi']
          : ['Ruang Tamu', 'Kamar Utama', 'Kamar 2', 'Dapur', 'Kamar Mandi'];
    return namaList.map(function (nm) { return { nama: nm, isi: [] }; });
  }
  var PERABOT_RUANG = [
    { id: 'kasur_single', nama: 'Kasur Busa Single 90×200', harga: 950000, kat: 'Kasur', sync: null, ket: 'Kasur tambahan nyaman untuk kamar anak/tamu' },
    { id: 'kasur_queen', nama: 'Springbed Queen 160×200', harga: 3500000, kat: 'Kasur', sync: 'springbed', ket: 'Tidur nyenyak (+16% pemulihan stamina tidur)' },
    { id: 'kasur_king', nama: 'Springbed King 180×200', harga: 5500000, kat: 'Kasur', sync: 'springbed', ket: 'Kenyamanan hotel bintang 5 (+16% pemulihan tidur)' },
    { id: 'kasur_superking', nama: 'King Koil Super King 200×200', harga: 12000000, kat: 'Kasur', sync: 'springbed', ket: 'Kasur sultan anti pegal (+16% tidur & pasangan senang)' },
    { id: 'ac_half', nama: 'AC 1/2 PK Low Watt + Instalasi', harga: 3700000, kat: 'Elektronik', sync: 'ac', ket: 'Ruangan sejuk (+18% kualitas tidur & kenyamanan)' },
    { id: 'ac_1pk', nama: 'AC 1 PK Inverter + Instalasi', harga: 5200000, kat: 'Elektronik', sync: 'ac', ket: 'Dingin cepat & hemat listrik (+18% tidur)' },
    { id: 'tv_43', nama: 'Smart TV 43" 4K + Pasang', harga: 4200000, kat: 'Hiburan', sync: 'tv', ket: 'Nonton & main PS di rumah (+3 istirahat)' },
    { id: 'tv_55', nama: 'Smart TV 55" Crystal 4K', harga: 7000000, kat: 'Hiburan', sync: 'tv55', ket: 'Layar besar ruang keluarga (+6 istirahat, +4 karisma)' },
    { id: 'tv_65', nama: 'Smart TV OLED 65" Cinema', harga: 16500000, kat: 'Hiburan', sync: 'tv65', ket: 'Bioskop pribadi rumah (+9 istirahat, +7 karisma)' },
    { id: 'lemari_3p', nama: 'Lemari Pakaian 3 Pintu', harga: 1850000, kat: 'Perabot', sync: 'lemari3pintu', ket: 'Lemari rapi (+4 karisma)' },
    { id: 'wardrobe_kaca', nama: 'Walk-in Wardrobe Kaca LED', harga: 4600000, kat: 'Perabot', sync: 'wardrobe_kaca', ket: 'Koleksi pakaian tertata mewah (+7 karisma, +4 pasangan)' },
    { id: 'sofa_l', nama: 'Sofa L-Shape Ruang Tamu', harga: 3200000, kat: 'Perabot', sync: 'sofa', ket: 'Santai & HB di ruang tamu (+5 istirahat)' },
    { id: 'aquarium_arwana', nama: 'Akuarium Besar + Kabinet Kayu', harga: 3850000, kat: 'Perabot', sync: 'aquarium_arwana', ket: 'Terapi stres harian (-6 stres/hr, +4 karisma)' },
    { id: 'mejamakan_set', nama: 'Meja Makan Kayu 4 Kursi', harga: 2200000, kat: 'Perabot', sync: 'mejamakan', ket: 'Makan bersama keluarga (+10% kenyang masak)' },
    { id: 'mejamakan_6', nama: 'Set Meja Makan Marmer 6 Kursi', harga: 5800000, kat: 'Perabot', sync: 'mejamakan_6', ket: 'Dining mewah keluarga (+14% kenyang, +4 pasangan)' },
    { id: 'kulkas_2p', nama: 'Kulkas 2 Pintu Twin Cooling', harga: 4500000, kat: 'Dapur', sync: 'kulkas2', ket: 'Simpan stok bahan makanan & minuman dingin (+16% minum)' },
    { id: 'kulkas_side', nama: 'Kulkas Side-by-Side 500L', harga: 9800000, kat: 'Dapur', sync: 'kulkas_side', ket: 'Kulkas besar (+12% kenyang, +3 bahagia pasangan, +2 sehat)' },
    { id: 'kompor_set', nama: 'Kompor Tanam + Kitchen Set', harga: 4800000, kat: 'Dapur', sync: 'kompor', ket: 'Masak lengkap di dapur (+15% kenyang)' },
    { id: 'filter_ro', nama: 'Filter Air Minum RO Undersink', harga: 2450000, kat: 'Dapur', sync: 'filter_ro', ket: 'Air minum murni langsung keran (+3 sehat/hr)' },
    { id: 'mesincuci_fl', nama: 'Mesin Cuci Front Loading', harga: 3800000, kat: 'Elektronik', sync: 'mesincuci', ket: 'Cuci baju cepat (+2 karisma, +2 pasangan)' },
    { id: 'dryer_baju', nama: 'Mesin Pengering Pakaian Heat-Pump', harga: 6400000, kat: 'Elektronik', sync: 'dryer_baju', ket: 'Baju kering rapi tanpa bau (+3 karisma, +3 pasangan)' },
    { id: 'bathtub_spa', nama: 'Bathtub Jacuzzi + Rain Shower', harga: 8900000, kat: 'Kamar Mandi', sync: 'bathtub_spa', ket: 'Relaksasi mandi spa (+5 istirahat, -7 stres/hr)' },
    { id: 'homegym_bench', nama: 'Home Gym Rack & Bench', harga: 6200000, kat: 'Olahraga', sync: 'homegym_bench', ket: 'Fitness rutin di rumah (+5 sehat/hr, +4 karisma)' },
    { id: 'mejakerja_pro', nama: 'Meja Kerja & Rak Buku Solid', harga: 1950000, kat: 'Kerja', sync: 'mejakerja', ket: 'Fokus kerja & pembukuan (+12% hasil kerja)' },
    { id: 'panel_surya', nama: 'Solar Panel Atap 3300VA Hybrid', harga: 24500000, kat: 'Elektronik', sync: 'panel_surya', ket: 'Hemat listrik 45% + anti padam total!' }
  ];
  if (window.KK_SEJARAH && window.KK_SEJARAH.daftar) window.KK_SEJARAH.daftar(PERABOT_RUANG, ['harga'], 'harga'); /* P196: harga ikut tahun game */
  function sinkronRumahUtama(S) {
    var list = (S.properti && S.properti.daftarRumah) || [];
    var huni = list.filter(function (x) { return x.dihuni; })[0];
    S.properti.rumah = huni || list[0] || null;
  }
  function daftarRumah(S) {
    siapkan(S);
    return S.properti.daftarRumah;
  }
  function siapkan(S) {
    if (!S.properti) S.properti = { rumah: null, daftarRumah: [], tanah: [], pernahRumah: false, mulai: S.hari };
    if (!S.properti.daftarRumah) S.properti.daftarRumah = S.properti.rumah ? [S.properti.rumah] : [];
    S.properti.daftarRumah.forEach(function (r, idx) {
      if (!r.id) r.id = 'rmh-' + (r.dibeli || 0) + '-' + idx;
      if (!r.kota) r.kota = S.kota;
      if (!r.ruangan || !r.ruangan.length) r.ruangan = buatRuangan(r.tipe || 'subsidi');
      if (typeof r.tagihanAir !== 'number') r.tagihanAir = 0;
    });
    sinkronRumahUtama(S);
    /* sinkronkan S.kota dan posisi pool travel jika pemain sedang menghuni rumah di kota lain */
    var huni = S.properti.daftarRumah.filter(function (x) { return x.dihuni; })[0];
    if (huni && huni.kota && S.rumah && S.rumah.jenis === 'rumah' && S.kota !== huni.kota) {
      S.kota = huni.kota;
      if (S.travel && !S.travel.trip) {
        S.travel.di = S.kota; S.travel.tujuan = null; S.travel.antri = [];
      }
    }
    return S;
  }
  var WILAYAH = {
    kota: { nama: 'Pusat Kota', faktor: 1.0, jarakTambah: 0, ket: 'Akses dekat pusat kota, harga standar kota' },
    kecamatan: { nama: 'Kecamatan', faktor: 0.8, jarakTambah: 6, ket: 'Area kecamatan / pinggiran, harga ~20% lebih hemat' },
    desa: { nama: 'Desa', faktor: 0.6, jarakTambah: 14, ket: 'Suasana pedesaan tenang, harga ~40% lebih hemat' }
  };
  function harga(S, tipe, kotaId, wil) {
    var f = (WILAYAH[wil] && WILAYAH[wil].faktor) || 1;
    var base = dataKota(S, kotaId)[tipe];
    if (tipe === 'subsidi' && wil === 'kota') return base;
    return Math.round(base * f / 1e6) * 1e6;
  }
  function anuitas(pokok, bungaTahun, bulan) { var r = bungaTahun / 12; return r ? pokok * r / (1 - Math.pow(1 + r, -bulan)) : pokok / bulan; }
  function npoptkp(S, kotaId) { return (kotaId || S.kota) === 'jakarta' ? P.npoptkpJakarta : P.npoptkp; }
  function bphtb(S, h, kotaId) { return Math.max(0, Math.round((h - npoptkp(S, kotaId)) * P.bphtb)); }
  function hitungTagihanAir(S, tipe) {
    var dasar = tipe === 'mewah' ? 240000 : tipe === 'komersial' ? 115000 : 65000;
    var jmlOrang = 1 + (S.keluarga ? S.keluarga.length : 0);
    var tA = dasar + jmlOrang * 20000; return g.KK_HARGA ? g.KK_HARGA(S, tA) : tA;
  }
  function bayarAir(S, idx) {
    var list = daftarRumah(S);
    var r = idx != null ? list[idx] : S.properti.rumah;
    if (!r) return 'Belum punya rumah.';
    var tg = r.tagihanAir || 0;
    if (tg <= 0) return 'Tagihan air ledeng (PDAM) bulan ini sudah lunas.';
    if (S.bank.saldo >= tg) { S.bank.saldo -= tg; M().catatBank(S, 'Tagihan air ledeng PDAM (' + (r.lokasiTeks || namaKota(r.kota)) + ')', -tg); }
    else if ((S.uang.dompet || 0) >= tg) { S.uang.dompet -= tg; }
    else return 'Saldo tidak cukup untuk bayar PDAM (' + rp(tg) + ').';
    r.tagihanAir = 0; S.hariIni.pribadi = (S.hariIni.pribadi || 0) + tg;
    return { ok: true, teks: 'Tagihan air ledeng (PDAM) ' + rp(tg) + ' lunas.' };
  }
  function totalPbb(r) { return (r && r.pbb && !r.pbb.bayar ? r.pbb.jml + (r.pbb.denda || 0) : 0) + ((r && r.pbbTunggak) || 0); }
  function bayarPbb(S, idx) {
    var list = daftarRumah(S), r = idx != null ? list[idx] : S.properti.rumah;
    if (!r) return 'Belum punya rumah.';
    var tg = totalPbb(r);
    if (tg <= 0) return 'PBB rumah ini sudah lunas.';
    if (S.bank.saldo >= tg) { S.bank.saldo -= tg; M().catatBank(S, 'PBB ' + (r.lokasiTeks || namaKota(r.kota)), -tg); }
    else if ((S.uang.dompet || 0) >= tg) { S.uang.dompet -= tg; }
    else return 'Saldo tidak cukup untuk bayar PBB (' + rp(tg) + ').';
    if (r.pbb) { r.pbb.bayar = true; r.pbb.denda = 0; } r.pbbTunggak = 0; S.hariIni.pribadi = (S.hariIni.pribadi || 0) + tg;
    return { ok: true, teks: '🧾 PBB ' + rp(tg) + ' lunas. Bukti bayar tersimpan.' };
  }
  function instalPerabot(S, ruangIdx, itemId, rumahIdx) {
    var list = daftarRumah(S);
    var r = rumahIdx != null ? list[rumahIdx] : S.properti.rumah;
    if (!r) return 'Beli rumah dulu untuk instalasi perabot ruangan.';
    var rg = r.ruangan[ruangIdx]; if (!rg) return 'Ruangan tidak ditemukan.';
    var it = PERABOT_RUANG.filter(function (x) { return x.id === itemId; })[0]; if (!it) return 'Perabot tidak ditemukan.';
    if (S.bank.saldo >= it.harga) { S.bank.saldo -= it.harga; M().catatBank(S, 'Instal ' + it.nama + ' di ' + rg.nama, -it.harga); }
    else if ((S.uang.dompet || 0) >= it.harga) { S.uang.dompet -= it.harga; }
    else return 'Saldo tidak cukup untuk beli & instal ' + it.nama + ' (' + rp(it.harga) + ').';
    rg.isi.push({ id: it.id, nama: it.nama, hari: S.hari });
    if (it.sync && r.dihuni && S.rumah && S.rumah.barang) S.rumah.barang[it.sync] = true;
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + it.harga;
    return { ok: true, teks: it.nama + ' berhasil dibeli dan diinstal di ' + rg.nama + '!' };
  }
  function tarifSewa(r, mode) {
    var h = (r && r.harga) || 166e6;
    if (mode === 'tahun') return Math.round(h * 0.06 / 100000) * 100000;
    return Math.round(h * 0.0055 / 50000) * 50000;
  }
  function sewakanRumah(S, idx, mode) {
    var list = daftarRumah(S), r = list[idx];
    if (!r) return 'Rumah tidak ditemukan.';
    if (r.status !== 'siap') return 'Kunci rumah belum diterima.';
    if (r.dihuni) return 'Rumah ini sedang kamu tempati. Pindah ke rumah lain atau kos dulu kalau mau disewakan.';
    var md = mode === 'tahun' ? 'tahun' : 'bulan', tf = tarifSewa(r, md);
    if (md === 'tahun') {
      r.sewa = { mode: 'tahun', tarif: tf, jatuhTempo: S.hari + 365 };
      S.bank.saldo += tf; M().catatBank(S, 'Kontrak tahunan ' + r.nama + ' (' + (r.lokasiTeks || namaKota(r.kota)) + ')', tf);
      S.hariIni.rental = (S.hariIni.rental || 0) + tf;
      S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + tf;
      return { ok: true, teks: r.nama + ' dikontrakkan 1 tahun! Uang sewa ' + rp(tf) + ' langsung masuk rekening.' };
    }
    r.sewa = { mode: 'bulan', tarif: tf, jatuhTempo: S.hari + 30 };
    return { ok: true, teks: r.nama + ' mulai disewakan per bulan (' + rp(tf) + '/bulan, masuk rekening tiap tanggal 1).' };
  }
  function hentiSewaRumah(S, idx) {
    var list = daftarRumah(S), r = list[idx];
    if (!r || !r.sewa) return 'Rumah tidak sedang disewakan.';
    r.sewa = null;
    return { ok: true, teks: 'Kontrak sewa ' + r.nama + ' dihentikan.' };
  }

  /* penghasilan sebulan: rata-rata penghasilan ojol + GoCar/Travel + sewa/rental + usaha 30 hari terakhir */
  function penghasilan(S) {
    var r = (S.riwayat || []).slice(-30); if (!r.length) return Math.max(0, Math.round(S.penghasilanBulanIni || 0));
    var rata = Math.round(r.reduce(function (t, x) { return t + Math.max(0, x.laba || 0) + (x.ojek || 0) + (x.mobil || 0) + (x.rental || 0); }, 0) / r.length * 30);
    return Math.max(rata, Math.round(S.penghasilanBulanIni || 0));
  }
  function hitung(S, tipe, dp, tenorTahun, tunai, kotaId, wil) {
    var h = harga(S, tipe, kotaId, wil), K = P.komersial;
    if (tunai) { var b = bphtb(S, h, kotaId), n = Math.round(h * 0.01); return { harga: h, tunai: true, bphtb: b, notaris: n, bayarAwal: h + b + n, angsuran: 0 }; }
    if (tipe === 'subsidi') {
      var dpS = Math.round(h * P.subsidi.dp), pokokS = h - dpS, angS = Math.round(anuitas(pokokS, P.subsidi.bunga, tenorTahun * 12) / 100) * 100;
      return { harga: h, dp: dpS, pokok: pokokS, bunga: P.subsidi.bunga, biaya: P.subsidi.biayaAkad, bphtb: 0, bayarAwal: dpS + P.subsidi.biayaAkad, angsuran: angS, tenor: tenorTahun * 12 };
    }
    var uangMuka = Math.round(h * dp / 1e6) * 1e6, pokok = h - uangMuka, bb = bphtb(S, h, kotaId);
    var biaya = Math.round(pokok * K.provisi + h * K.notaris);
    var ang = Math.round(anuitas(pokok, K.bungaFix, tenorTahun * 12) / 100) * 100;
    var angFloat = Math.round(anuitas(pokok * 0.93, K.bungaFloating, tenorTahun * 12 - K.tahunFix * 12) / 100) * 100; /* perkiraan sisa pokok setelah masa tetap */
    return { harga: h, dp: uangMuka, pokok: pokok, bunga: K.bungaFix, biaya: biaya, bphtb: bb, bayarAwal: uangMuka + biaya + bb, angsuran: ang, angsuranFloating: angFloat, tenor: tenorTahun * 12 };
  }
  function danaTersediaProperti(S, kotaId) {
    var negPr = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kotaId || S.kota) : 'id';
    if (negPr && negPr !== 'id' && g.KK_LN && g.KK_LN.infoMataUang) {
      var im = g.KK_LN.infoMataUang(S, negPr);
      var bLn = (S.eko && S.eko.bankLn && S.eko.bankLn[negPr]) ? (S.eko.bankLn[negPr].saldo || 0) : 0;
      var valas = (im && im.saldo) || 0;
      var kurs = (im && im.kurs) || 1;
      return Math.round((valas + bLn) * kurs);
    } else {
      var totIndoP = ((S.bank && S.bank.saldo) || 0) + ((S.uang && S.uang.dompet) || 0) + (g.KK_UANG && g.KK_UANG.tersedia ? g.KK_UANG.tersedia(S) : 0);
      return Math.max((S.bank && S.bank.saldo) || 0, totIndoP);
    }
  }
  function syarat(S, tipe, x, kotaId) {
    var daftar = [];
    var dana = danaTersediaProperti(S, kotaId);
    if (x.tunai) { daftar.push({ teks: 'Saldo rekening ' + rp(x.bayarAwal), ok: dana >= x.bayarAwal }); return daftar; }
    daftar.push({ teks: 'Tidak ada riwayat telat bayar cicilan (SLIK OJK)', ok: !S.kreditBuruk });
    daftar.push({ teks: 'Saldo rekening untuk uang muka dan biaya ' + rp(x.bayarAwal), ok: dana >= x.bayarAwal });
    return daftar;
  }
  function ajukan(S, tipe, dp, tenorTahun, tunai, kotaId, wil, namaWil) {
    siapkan(S);
    if (tipe === 'subsidi' && tunai) return 'Rumah subsidi hanya lewat KPR FLPP.';
    var kId = kotaId || S.kota, wId = WILAYAH[wil] ? wil : 'kota';
    var nmW = String(namaWil || '').trim().slice(0, 32);
    var lblLok = (nmW ? nmW + ', ' : (wId !== 'kota' ? WILAYAH[wId].nama + ' ' : '')) + namaKota(kId);
    var x = hitung(S, tipe, dp, tenorTahun, tunai, kId, wId), s = syarat(S, tipe, x, kId), gagal = s.filter(function (y) { return !y.ok; });
    if (gagal.length) return (tunai ? '' : 'Bank menolak: ') + gagal[0].teks + '.';
    var T = P.tipe[tipe];
    var negPr = (g.KK_LN && g.KK_LN.negaraKab) ? g.KK_LN.negaraKab(kId) : 'id';
    if (g.KK_UANG && g.KK_UANG.bayarPilihan) {
      var byP = g.KK_UANG.bayarPilihan(S, x.bayarAwal, (tunai ? 'Beli tunai ' : 'Uang muka + biaya KPR ') + T.nama + ' (' + lblLok + ')', S._metodeBayar || 'bank', { tanpaIndeks: true, neg: negPr });
      if (byP !== true) return byP;
    } else {
      S.bank.saldo -= x.bayarAwal;
      M().catatBank(S, (tunai ? 'Beli tunai ' : 'Uang muka + biaya KPR ') + T.nama + ' (' + lblLok + ')', -x.bayarAwal);
    }
    var baru = { id: 'rmh-' + S.hari + '-' + Math.floor(Math.random() * 999), tipe: tipe, kota: kId, wilayah: wId, alamatWilayah: nmW, lokasiTeks: lblLok, nama: T.nama, harga: x.harga, status: 'akad', kunciPada: S.hari + P.akadHari, dihuni: false, dibeli: S.hari,
      ruangan: buatRuangan(tipe), tagihanAir: 0, sewa: null,
      kpr: tunai ? null : { angsuran: x.angsuran, pokok: x.pokok, bunga: x.bunga, fixSampai: tipe === 'subsidi' ? Infinity : S.hari + P.komersial.tahunFix * 365, sisa: x.tenor, tempo: Math.min(28, KAL.tgl(S.hari).d), terbayarSampai: blnNo(S.hari), tunggakan: 0, bulanTelat: 0 } };
    S.properti.daftarRumah.push(baru);
    sinkronRumahUtama(S);
    S.properti.pernahRumah = true;
    return { ok: true, kunci: baru.kunciPada };
  }

  /* pindah: ke rumah pilihan atau balik ke kos. Hasil { ok, menit, biaya, teks } */
  function pindah(S, ke, paksa, rumahIdx) {
    if (!paksa && ((S.travel && S.travel.trip) || (S.kapalExpress && S.kapalExpress.trip) || S.transit)) {
      return '⏳ Selesaikan perjalanan yang sedang berlangsung dulu sebelum pindah hunian.';
    }
    var list = daftarRumah(S), r = rumahIdx != null ? list[rumahIdx] : S.properti.rumah, kos = g.KK_DIRI.kota(S);
    if (ke === 'rumah') {
      if (!r || r.status !== 'siap') return 'Kunci rumah belum diterima.';
      if (r.dihuni) return 'Sudah tinggal di rumah ini.';
      if (r.sewa) return 'Rumah ini sedang disewakan. Hentikan sewa dulu sebelum ditempati.';
    } else if (S.rumah.jenis === 'kos') return 'Sudah tinggal di kos.';
    var pikap = g.KK_MOBIL && g.KK_MOBIL.pikap(S);
    var pAsal = (g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[S.kota] && g.KK_RUTE.kota[S.kota].pulau) || 'Kalimantan';
    var pTuj = (ke === 'rumah' && r && r.kota && g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[r.kota] && g.KK_RUTE.kota[r.kota].pulau) || pAsal;
    var bedaPulauR = ke === 'rumah' && pAsal !== pTuj;
    var biaya = paksa ? 0 : bedaPulauR ? 1850000 : (pikap ? 0 : P.jasaPindahan);
    var biayaKosAwal = (!paksa && ke !== 'rumah') ? (kos.kos || 0) : 0;
    var totalButuh = biaya + biayaKosAwal;
    if (totalButuh > 0) {
      var saldoGab = ((S.bank && S.bank.saldo) || 0) + ((S.uang && S.uang.dompet) || 0);
      if (saldoGab < totalButuh) {
        return 'Saldo bank & dompet tidak cukup untuk biaya pindahan' + (biayaKosAwal ? ' + sewa kos bulan pertama' : '') + ' (' + rp(totalButuh) + ').';
      }
    }
    if (biaya) {
      var byPnd = (g.KK_UANG && g.KK_UANG.bayarPilihan) ? g.KK_UANG.bayarPilihan(S, biaya, bedaPulauR ? 'Ekspedisi kapal pindahan antar pulau' : 'Jasa pindahan (pikap + 2 orang)', S._metodeBayar || 'bank', { tanpaIndeks: true }) : false;
      if (byPnd !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) byPnd = g.KK_UANG.bayarPilihan(S, biaya, bedaPulauR ? 'Ekspedisi kapal pindahan antar pulau' : 'Jasa pindahan (pikap + 2 orang)', 'dompet', { tanpaIndeks: true });
      if (byPnd !== true) return 'Saldo tidak cukup untuk ' + (bedaPulauR ? 'ekspedisi kapal laut pindahan antar pulau ' : 'jasa pindahan ') + rp(biaya) + '.';
      S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    }
    if (S.hotelAktif) S.hotelAktif = null;
    if (S.diri) S.diri.diHotelHari = null;
    var barang = S.rumah.barang, infoBarang = S.rumah.infoBarang || {}, oldWil = S.rumah.wilayah || null;
    list.forEach(function (x) { x.dihuni = false; });
    if (ke === 'rumah') {
      r.dihuni = true;
      var kotaLamaProp = S.kota || '';
      var bedaKotaProp = !!(r.kota && kotaLamaProp && r.kota !== kotaLamaProp);
      if (bedaKotaProp) {
        var kunciKendProp = function (v) { if (v && !v.kotaLokasi) v.kotaLokasi = kotaLamaProp; };
        kunciKendProp(S.mobil); (S.armadaMobil || []).forEach(kunciKendProp);
        kunciKendProp(S.motor); (S.armadaMotor || []).forEach(kunciKendProp);
      }
      var bawaMobProp = !!(r.kota && S.mobil && S.mobil.bentuk !== 'pikap' && (!bedaKotaProp || (S.travel && S.travel.aktif) || (S.ojek && S.ojek.online && S.ojek.mode === 'mobil') || S.mobil.kotaLokasi === r.kota));
      var bawaMotProp = !!(r.kota && S.motor && (!bedaKotaProp || (S.ojek && S.ojek.online && (S.ojek.mode || 'motor') === 'motor') || S.motor.kotaLokasi === r.kota));
      if (r.kota) {
        S.kota = r.kota;
        if (g.KK_LN && g.KK_LN.sinkronNegaraLokasi) g.KK_LN.sinkronNegaraLokasi(S, r.kota);
      }
      var titikBaruR = (g.KK_WILAYAH && g.KK_WILAYAH.titikAwal && r.kota) ? g.KK_WILAYAH.titikAwal(r.kota) : oldWil;
      if (S.ojek && titikBaruR) {
        S.ojek.lokasi = titikBaruR; S.ojek.pos = { x: 0, y: 0 };
        S.ojek.online = false; S.ojek.tawaran = null; S.ojek.trip = null; S.ojek.balik = null; S.ojek.diWarkop = null; S.ojek.pangkalan = null;
      }
      if (bawaMobProp && S.mobil) S.mobil.kotaLokasi = r.kota;
      if (bawaMotProp && S.motor) S.motor.kotaLokasi = r.kota;
      S.tamuRumah = null;
      if (bedaKotaProp && Array.isArray(S.keluarga)) {
        var nmKotaLama = namaKota(kotaLamaProp);
        S.keluarga.forEach(function (kl) {
          if (!kl || kl.phLuar) return;
          var ikutKl = !!(g.KK_DIRI && g.KK_DIRI.apakahPasanganSedangIkut && g.KK_DIRI.apakahPasanganSedangIkut(S, kl));
          if (ikutKl || kl.peran === 'serumah') {
            kl.kabId = r.kota;
            if (kl.ldr && kl.ldr.aktif) kl.ldr = null;
          } else {
            if (!kl.kabId) kl.kabId = kotaLamaProp;
            if (kl.kabId !== r.kota && (kl.peran === 'istri' || kl.peran === 'suami' || kl.peran === 'pasangan')) {
              kl.ldr = { aktif: true, kotaId: kl.kabId, kotaNama: namaKota(kl.kabId) || nmKotaLama, mulaiHari: S.hari || 0 };
            }
          }
        });
      }
      (S.teman || []).forEach(function (t) {
        if (t && t.livingTogether && r.kota) {
          t.kabId = r.kota;
          (S.keluarga || []).forEach(function (kl) { if (kl && kl.temanId === t.id) kl.kabId = r.kota; });
        }
      });
      if (S.travel && !S.travel.trip) {
        S.travel.di = S.kota; S.travel.tujuan = null; S.travel.antri = [];
        if (S.travel.aktif && S.travel.status === 'tunggu') S.travel.aktif = false;
      }
      if (S.travel && S.travel.supir && S.travel.supir.length && g.KK_RUTE) {
        S.travel.supir.forEach(function (sp) {
          if (sp.ruteId && sp.ruteId !== 'otomatis' && (sp.ruteId === S.kota || !g.KK_RUTE.jalur(S.kota, sp.ruteId))) sp.ruteId = 'otomatis';
        });
      }
      sinkronRumahUtama(S);
      var mapSync = {};
      PERABOT_RUANG.forEach(function (it) { if (it.sync) mapSync[it.id] = it.sync; });
      (r.ruangan || []).forEach(function (rg) {
        (rg.isi || []).forEach(function (isiIt) {
          var sk = isiIt && mapSync[isiIt.id];
          if (sk) barang[sk] = true;
        });
      });
      var jrkWil = (WILAYAH[r.wilayah] && WILAYAH[r.wilayah].jarakTambah) || 0;
      S.rumah = { jenis: 'rumah', tipe: r.tipe, sewa: 0, kwh: 0, barang: barang, infoBarang: infoBarang, wifi: false, tempo: S.rumah.tempo, padam: true, jarak: (dataKota(S, r.kota).jarak[r.tipe] || 6) + jrkWil, wilayah: titikBaruR };
    } else {
      sinkronRumahUtama(S);
      S.rumah = { jenis: 'kos', sewa: kos.kos, kwh: 10, barang: barang, infoBarang: infoBarang, wifi: false, tempo: Math.min(28, KAL.tgl(S.hari).d), padam: false, jarak: N.jarakKos, wilayah: oldWil };
      S.gudangFurniture = S.gudangFurniture || {};
      var jmlKemas = 0;
      Object.keys(barang).forEach(function (id) {
        var b = g.KK_DIRI.barang(id);
        if (b && b.rumah) {
          S.gudangFurniture[id] = infoBarang[id] || { dibeli: S.hari, pakai: 0 };
          delete barang[id]; delete infoBarang[id];
          jmlKemas++;
        }
      });
      if (biayaKosAwal > 0) {
        var byKos1 = (g.KK_UANG && g.KK_UANG.bayarPilihan) ? g.KK_UANG.bayarPilihan(S, biayaKosAwal, 'Sewa kos bulan pertama', S._metodeBayar || 'bank', { tanpaIndeks: true }) : false;
        if (byKos1 !== true && g.KK_UANG && g.KK_UANG.bayarPilihan) byKos1 = g.KK_UANG.bayarPilihan(S, biayaKosAwal, 'Sewa kos bulan pertama', 'dompet', { tanpaIndeks: true });
      } else if (paksa && S.bank.saldo >= kos.kos) { S.bank.saldo -= kos.kos; M().catatBank(S, 'Sewa kos bulan pertama', -kos.kos); }
    }
    return { ok: true, menit: 180, biaya: biaya, pikap: pikap,
      teks: ke === 'rumah' ? 'Pindah ke ' + r.nama + ' (' + (r.lokasiTeks || namaKota(r.kota)) + ')' + (pikap ? ' pakai pikap sendiri.' : ', jasa pindahan ' + rp(biaya) + '.') + ' Meteran listrik rumah masih kosong: beli token di PLN Mobile.'
        : ('Pindah ke kos.' + (jmlKemas ? ' ' + jmlKemas + ' furniture besar otomatis di-uninstal & disimpan rapi di Gudang Furniture.' : '')) };
  }

  function bayarCicilanKpr(S, idx) {
    var list = daftarRumah(S), r = list[idx != null ? idx : 0];
    if (!r || !r.kpr) return 'Rumah ini tidak memiliki cicilan KPR.';
    var k = r.kpr, nmLok = r.nama + ' (' + (r.lokasiTeks || namaKota(r.kota)) + ')';
    if (k.tunggakan > 0) {
      var bT = Math.round(k.tunggakan);
      if (S.bank.saldo < bT) return 'Saldo rekening tidak cukup untuk bayar tunggakan KPR ' + rp(bT) + '.';
      S.bank.saldo -= bT; M().catatBank(S, 'Bayar tunggakan KPR ' + nmLok, -bT);
      k.tunggakan = 0; k.bulanTelat = 0;
      if (k.sisa <= 0) r.kpr = null;
      return { ok: true, jml: bT, teks: 'Tunggakan KPR ' + nmLok + ' (' + rp(bT) + ') lunas!' };
    }
    if (k.sisa <= 0) { r.kpr = null; return { ok: true, jml: 0, teks: 'KPR rumah sudah lunas.' }; }
    var bA = k.angsuran;
    if (S.bank.saldo < bA) return 'Saldo rekening tidak cukup untuk bayar angsuran KPR ' + rp(bA) + '.';
    S.bank.saldo -= bA; M().catatBank(S, 'Bayar angsuran KPR ' + nmLok, -bA);
    k.pokok = Math.max(0, k.pokok - (bA - k.pokok * k.bunga / 12)); k.sisa--;
    var nb = blnTagih(S, k.tempo);
    k.terbayarSampai = Math.max(k.terbayarSampai || (nb - 1), nb - 1) + 1;
    if (k.sisa <= 0 && !k.tunggakan) { r.kpr = null; return { ok: true, jml: bA, teks: 'Angsuran terakhir ' + rp(bA) + ' dibayar! KPR ' + nmLok + ' LUNAS!' }; }
    return { ok: true, jml: bA, teks: 'Angsuran KPR ' + nmLok + ' (' + rp(bA) + ') dibayar (bulan ini lunas, tidak ditagih lagi). Sisa ' + k.sisa + ' bulan.' };
  }
  function nilaiRumah(S, rObj) { var r = rObj || S.properti.rumah; return r ? Math.round(r.harga * Math.pow(1.04, (S.hari - r.dibeli) / 365) / 1e6) * 1e6 : 0; }
  function sisaPokok(S, rObj) { var r = rObj || S.properti.rumah; return r && r.kpr ? Math.round(r.kpr.pokok + r.kpr.tunggakan) : 0; }
  function jualRumah(S, idx) {
    var list = daftarRumah(S), i = idx != null ? idx : 0, r = list[i];
    if (!r) return 'Belum punya rumah.';
    if (r.status !== 'siap') return 'Rumah belum serah terima.';
    var nilai = nilaiRumah(S, r), pph = Math.round(nilai * P.pphJual), utang = sisaPokok(S, r), bersih = nilai - pph - utang;
    var pindahan = null;
    if (r.dihuni) { pindahan = pindah(S, 'kos', true); if (!pindahan.ok) return pindahan; }
    S.bank.saldo += bersih; M().catatBank(S, 'Jual ' + r.nama + ' (' + (r.lokasiTeks || namaKota(r.kota)) + ')', bersih);
    list.splice(i, 1);
    sinkronRumahUtama(S);
    return { ok: true, bersih: bersih, pindah: pindahan };
  }

  /* tanah */
  function indeks(S, hari) { return Math.pow(1 + P.kenaikanTanah, hari / 365); }
  function hargaTanah(S, luas) { return Math.round(dataKota(S).tanahM2 * luas * indeks(S, S.hari - S.properti.mulai) / 1e5) * 1e5; }
  function beliTanah(S, luas) {
    var h = hargaTanah(S, luas), b = bphtb(S, h), n = Math.round(h * 0.01), total = h + b + n;
    if (S.bank.saldo < total) return 'Butuh ' + rp(total) + ' (harga + BPHTB + notaris). Saldo rekening tidak cukup.';
    S.bank.saldo -= total; M().catatBank(S, 'Beli tanah ' + luas + ' m² (AJB, BPHTB, notaris)', -total);
    S.properti.tanah.push({ luas: luas, hargaBeli: h, hari: S.hari });
    return { ok: true, total: total };
  }
  function nilaiTanah(S, t) { return Math.round(t.hargaBeli * indeks(S, S.hari - t.hari) / 1e5) * 1e5; }
  function jualTanah(S, i) {
    var t = S.properti.tanah[i]; if (!t) return 'Tanah tidak ada.';
    var nilai = nilaiTanah(S, t), pph = Math.round(nilai * P.pphJual), bersih = nilai - pph;
    S.bank.saldo += bersih; M().catatBank(S, 'Jual tanah ' + t.luas + ' m² (setelah PPh)', bersih);
    S.properti.tanah.splice(i, 1);
    return { ok: true, bersih: bersih };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [], list = daftarRumah(S), tB = KAL.tgl(nBaru);
    if (!list.length) return kabar;
    for (var i = list.length - 1; i >= 0; i--) {
      var r = list[i], nmLok = r.nama + ' (' + (r.lokasiTeks || namaKota(r.kota)) + ')';
      if (r.status === 'akad' && nBaru >= r.kunciPada) { r.status = 'siap'; kabar.push('Kunci ' + nmLok + ' sudah diterima. Bisa ditempati atau disewakan di Properti.'); }
      /* pendapatan sewa rumah bulanan / perpanjangan tahunan */
      if (r.sewa && r.status === 'siap') {
        if (r.sewa.mode === 'bulan' && tB.d === 1) {
          S.bank.saldo += r.sewa.tarif; M().catatBank(S, 'Sewa bulanan ' + nmLok, r.sewa.tarif, nBaru);
          S.hariIni.rental = (S.hariIni.rental || 0) + r.sewa.tarif;
          S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + r.sewa.tarif;
          kabar.push('Uang sewa bulanan ' + nmLok + ' sebesar ' + rp(r.sewa.tarif) + ' masuk rekening.');
        } else if (r.sewa.mode === 'tahun' && nBaru >= (r.sewa.jatuhTempo || 0)) {
          r.sewa.jatuhTempo = nBaru + 365;
          S.bank.saldo += r.sewa.tarif; M().catatBank(S, 'Perpanjangan kontrak tahunan ' + nmLok, r.sewa.tarif, nBaru);
          S.hariIni.rental = (S.hariIni.rental || 0) + r.sewa.tarif;
          S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + r.sewa.tarif;
          kabar.push('Kontrak tahunan ' + nmLok + ' diperpanjang! ' + rp(r.sewa.tarif) + ' masuk rekening.');
        }
      }
      /* P477: PBB tahunan (terbit 1 Agustus, jatuh tempo 31 Agustus, denda 2%/bulan maksimal 24 bulan) */
      if (r.status === 'siap' && r.harga) {
        var yP = tB.y, tglTerbit = KAL.dn(yP, 8, 1), tglTempo = KAL.dn(yP, 8, 31);
        if (nBaru >= tglTerbit && (!r.pbb || r.pbb.tahun < yP)) {
          if (r.pbb && !r.pbb.bayar) { /* tunggakan tahun lalu ikut terbawa */ r.pbbTunggak = (r.pbbTunggak || 0) + r.pbb.jml + (r.pbb.denda || 0); }
          var jmlP = Math.max(g.KK_HARGA ? g.KK_HARGA(S, 120000) : 120000, Math.round(nilaiRumah(S, r) * 0.0009 / 1000) * 1000);
          r.pbb = { tahun: yP, jml: jmlP, tempo: tglTempo, denda: 0, bayar: false };
          kabar.push('🧾 PBB ' + nmLok + ' tahun ' + yP + ' terbit: ' + rp(jmlP) + ', jatuh tempo 31 Agustus. Bayar di menu Properti.');
        }
        if (r.pbb && !r.pbb.bayar && nBaru > r.pbb.tempo && tB.d === 1) {
          var bln = Math.min(24, Math.floor((nBaru - r.pbb.tempo) / 30) + 1);
          r.pbb.denda = Math.round(r.pbb.jml * 0.02 * bln / 1000) * 1000;
          kabar.push('⚠️ PBB ' + nmLok + ' menunggak. Denda sekarang ' + rp(r.pbb.denda) + '.');
        }
      }
      /* tagihan air ledeng (PDAM) bulanan untuk rumah yang dihuni (tidak disewakan) */
      if (tB.d === 1 && r.status === 'siap' && !r.sewa) {
        var air = hitungTagihanAir(S, r.tipe);
        if (S.bank.saldo >= air && !(r.tagihanAir > 0)) {
          S.bank.saldo -= air; M().catatBank(S, 'Tagihan air ledeng PDAM (' + (r.lokasiTeks || namaKota(r.kota)) + ')', -air, nBaru);
          kabar.push('Tagihan air ledeng (PDAM) ' + nmLok + ' ' + rp(air) + ' dibayar otomatis.');
        } else {
          r.tagihanAir = (r.tagihanAir || 0) + air;
          kabar.push('💧 Tagihan air ledeng (PDAM) ' + nmLok + ' ' + rp(r.tagihanAir) + ' belum dibayar!');
        }
      }
      var k = r.kpr, blnBaruP = blnNo(nBaru);
      if (k && (k.sisa > 0 || k.tunggakan > 0)) {
        if (k.sisa > 0 && tB.d === k.tempo && (k.terbayarSampai || 0) < blnBaruP) {
          k.terbayarSampai = blnBaruP;
          if (r.tipe !== 'subsidi' && nBaru >= k.fixSampai && k.bunga !== P.komersial.bungaFloating) {
            k.bunga = P.komersial.bungaFloating; k.angsuran = Math.round(anuitas(k.pokok, k.bunga, k.sisa) / 100) * 100;
            kabar.push('Masa bunga tetap KPR ' + nmLok + ' habis. Bunga floating ' + (k.bunga * 100).toFixed(1).replace('.', ',') + '%, angsuran jadi ' + rp(k.angsuran) + '.');
          }
          if (S.bank.saldo >= k.angsuran) {
            S.bank.saldo -= k.angsuran; M().catatBank(S, 'Autodebit KPR ' + nmLok, -k.angsuran, nBaru);
            k.pokok = Math.max(0, k.pokok - (k.angsuran - k.pokok * k.bunga / 12)); k.sisa--;
            kabar.push('🏠 Autodebit KPR ' + nmLok + ' ' + rp(k.angsuran) + ' berhasil. Sisa ' + k.sisa + ' bulan.');
          } else {
            k.pokok = Math.max(0, k.pokok - Math.max(0, k.angsuran - k.pokok * k.bunga / 12));
            k.tunggakan += k.angsuran; k.sisa--; k.bulanTelat++; if (M().tandaiKreditBuruk) M().tandaiKreditBuruk(S, nBaru); else { S.kreditBuruk = true; S.kreditBurukSampai = nBaru + 365; }
            kabar.push('⚠️ Saldo kurang untuk autodebit KPR ' + nmLok + '. Menunggak ' + k.bulanTelat + ' bulan.');
            if (k.bulanTelat >= P.sitaSetelahBulan) {
              if (r.dihuni) pindah(S, 'kos', true);
              list.splice(i, 1); sinkronRumahUtama(S);
              kabar.push('Bank menyita ' + nmLok + ' karena menunggak ' + k.bulanTelat + ' bulan.');
              continue;
            }
          }
        }
        if (k.tunggakan > 0 && S.bank.saldo >= k.tunggakan) {
          var btKpr = k.tunggakan; S.bank.saldo -= btKpr; M().catatBank(S, 'Autodebit tunggakan KPR ' + nmLok, -btKpr, nBaru);
          k.tunggakan = 0; k.bulanTelat = 0;
          kabar.push('🏠 Tunggakan KPR ' + nmLok + ' (' + rp(btKpr) + ') dibayar otomatis.');
        }
        if (k.sisa <= 0 && !k.tunggakan) { r.kpr = null; kabar.push('🎉 KPR ' + nmLok + ' lunas! Sertifikat rumah diambil di bank.'); }
      }
    }
    return kabar;
  }

  g.KK_PROPERTI = { bayarPbb: bayarPbb, totalPbb: totalPbb, siapkan: siapkan, daftarRumah: daftarRumah, daftarKota: daftarKota, namaKota: namaKota, dataKota: dataKota, faktorHargaRumahTahun: faktorHargaRumahTahun, infoHargaTahun: infoHargaTahun, WILAYAH: WILAYAH, harga: harga, hitung: hitung, syarat: syarat, ajukan: ajukan, pindah: pindah, penghasilan: penghasilan, nilaiRumah: nilaiRumah,
    sisaPokok: sisaPokok, jualRumah: jualRumah, hargaTanah: hargaTanah, beliTanah: beliTanah, nilaiTanah: nilaiTanah, jualTanah: jualTanah, bphtb: bphtb, gantiHari: gantiHari,
    PERABOT_RUANG: PERABOT_RUANG, hitungTagihanAir: hitungTagihanAir, bayarAir: bayarAir, bayarCicilanKpr: bayarCicilanKpr, instalPerabot: instalPerabot, tarifSewa: tarifSewa, sewakanRumah: sewakanRumah, hentiSewaRumah: hentiSewaRumah };
})(window);
