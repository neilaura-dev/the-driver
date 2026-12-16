/* kerja_karier.js — P248 (Fase B · Poin 5): Sistem Karier Indonesia Super Detil untuk seluruh profesi/sektor.
   Setiap pekerjaan memiliki aturan khas (hari kerja, jam masuk/telat, tunjangan, komisi/jaspel/premi, bonus kuartal/gaji-13,
   pangkat/jenjang karier 5 level, tugas SOP harian interaktif, aksi khusus profesi, lembur, cuti, SP1-SP3, & slip gaji rinci). */
(function (g) {
  'use strict';
  var KAL = function () { return g.KK_KAL; };
  var UANG = function () { return g.KK_UANG; };

  function rp(n, S) {
    if (S && g.KK_LN && g.KK_LN.formatDariRp) return g.KK_LN.formatDariRp(S, n);
    return 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
  }
  function skalaUpahKar(S) {
    var fu = (g.KK_SEJARAH && g.KK_SEJARAH.fu && S && S.hari != null) ? g.KK_SEJARAH.fu(S) : 1;
    var fNeg = (g.KK_LN && g.KK_LN.faktorGajiNegara && S) ? g.KK_LN.faktorGajiNegara(S) : 1;
    return fu * fNeg;
  }
  function batas(v, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 100 : b, v)); }

  var SEKTOR = [
    ['semua', 'Semua Profesi'],
    ['ritel', '🏪 Ritel & Pabrik'],
    ['kantor', '🏢 Kantor & Bank'],
    ['bumn', '⚡ BUMN, Tambang & Sawit'],
    ['medis', '🩺 Kesehatan'],
    ['didik', '📚 Pendidikan'],
    ['aparat', '🎖️ ASN, Polri & TNI'],
    ['tech', '💻 IT & Kreatif'],
    ['trans', '✈️ Transport & Maritim'],
    ['pro', '⚖️ Hotel, Proyek & Hukum']
  ];

  /* Konfigurasi mendalam tiap sektor & override per profesi */
  var PROFIL_SEKTOR = {
    ritel: {
      namaSektor: 'Ritel, Pabrik & Layanan',
      hariKerja: 6, makanHarian: 25000, transportHarian: 15000, tunjJabatan: 0,
      potongTelat: 35000, potongMangkir: 120000, lemburPerJam: 32000,
      pangkat: ['Crew / Junior', 'Senior Staff', 'Leader Shift', 'Kepala Toko / Line', 'Area Supervisor'],
      aturan: [
        '6 hari kerja/minggu (1 hari libur bergilir/Minggu), sistem shift ketat.',
        'Wajib absen tepat waktu; selisih kasir atau produk rusak dipotong dari slip gaji.',
        'Lembur tutup toko/shift mendapat uang lembur resmi + bonus KPI bila target tercapai.'
      ],
      tugasInti: { nama: 'Jalankan SOP Shift & Target Harian', ikon: '📦', mnt: 120, stm: -14, str: 6, kpi: 14, insentif: 45000, ket: 'Layani pelanggan, rapikan display/produksi, & pastikan zero selisih.' },
      tugasKhusus: { nama: 'Stok Opname & Upselling Promo', ikon: '🧾', mnt: 90, stm: -10, str: 5, kpi: 12, insentif: 65000, ket: 'Hitung akurasi barang/kas + tawarkan promo untuk komisi tambahan.' },
      eventAcak: [
        { teks: '🔍 Sidak Area Manager! Kebersihan & SOP dinilai sangat rapi.', kpi: 8, bonus: 75000 },
        { teks: '⚠️ Pembeli komplain antrean panjang, berhasil kamu tenangkan dengan ramah.', kpi: 5, bonus: 35000 },
        { teks: '📉 Ditemukan selisih stok kecil saat cek rak — potong ganti rugi ringan.', kpi: -4, potong: 45000 }
      ]
    },
    kantor: {
      namaSektor: 'Perkantoran, Keuangan & Perbankan',
      hariKerja: 5, makanHarian: 40000, transportHarian: 25000, tunjJabatan: 450000,
      potongTelat: 50000, potongMangkir: 200000, lemburPerJam: 55000, bonusKuartal: 0.75,
      pangkat: ['Officer / Staff', 'Senior Officer', 'Assistant Manager', 'Branch / Dept Manager', 'VP / Kepala Divisi'],
      aturan: [
        '5 hari kerja (Sen–Jum 08.00–17.00), wajib pakaian rapi/grooming profesional.',
        'Tunjangan makan, transport & jabatan cair rutin; bonus tantiem/kuartal bila KPI ≥ 80% & tanpa SP.',
        'Kesalahan input/selisih kas di bank wajib audit sebelum pulang.'
      ],
      tugasInti: { nama: 'Proses Dokumen, Laporan & Target KPI', ikon: '📊', mnt: 120, stm: -12, str: 8, kpi: 15, insentif: 60000, ket: 'Selesaikan rekonsiliasi data, laporan harian, dan layanan nasabah/klien.' },
      tugasKhusus: { nama: 'Presentasi Klien & Cross-Selling Produk', ikon: '💼', mnt: 90, stm: -10, str: 9, kpi: 14, insentif: 135000, ket: 'Closing layanan tambahan / pembiayaan — cair komisi ke slip gaji.' },
      eventAcak: [
        { teks: '🏆 Laporan akurasi 100% dipuji Kepala Cabang! Bonus performa cair.', kpi: 9, bonus: 150000 },
        { teks: '📑 Audit internal mendadak — semua berkasmu lengkap & lolos mulus.', kpi: 7, bonus: 80000 },
        { teks: '⏰ Server aplikasi sempat lambat, lembur sebentar bereskan antrean.', kpi: 4, bonus: 50000 }
      ]
    },
    bumn: {
      namaSektor: 'BUMN, Energi, Tambang & Sawit Kalimantan',
      hariKerja: 6, makanHarian: 50000, transportHarian: 35000, tunjJabatan: 950000,
      potongTelat: 75000, potongMangkir: 280000, lemburPerJam: 75000, bonusKuartal: 1.0,
      pangkat: ['Pelaksana / Operator', 'Foreman / Mandor', 'Supervisor Site', 'Superintendent', 'Site / Area Manager'],
      aturan: [
        'Standar K3 & APD sangat ketat — wajib Safety Briefing (P5M) sebelum operasi!',
        'Pelanggaran prosedur keselamatan berisiko langsung SP; disiplin K3 dapat insentif safety.',
        'Tunjangan lokasi/site Kalimantan, premi produksi/tonase, & bonus Jasprod/kuartal besar.'
      ],
      tugasInti: { nama: 'Safety Briefing P5M & Operasi Lapangan', ikon: '🦺', mnt: 150, stm: -18, str: 7, kpi: 16, insentif: 145000, ket: 'Jalankan target produksi/panen/jaringan sesuai standar Zero Accident.' },
      tugasKhusus: { nama: 'Tangani Gangguan Darurat & Premi Produksi', ikon: '⚡', mnt: 120, stm: -16, str: 9, kpi: 15, insentif: 220000, ket: 'Selesaikan pemulihan cepat atau kejar tonase ekstra — premi lapangan besar!' },
      eventAcak: [
        { teks: '🛡️ Zero Accident 30 hari di unitmu! Cair insentif K3.', kpi: 10, bonus: 250000 },
        { teks: '🌧️ Jalur tambang/kebun licin hujan — timmu berhasil jaga target aman.', kpi: 6, bonus: 120000 },
        { teks: '⚠️ Inspeksi K3 menemukan kelalaian kecil alat — langsung diperbaiki.', kpi: -5, potong: 100000 }
      ]
    },
    medis: {
      namaSektor: 'Kesehatan & Layanan Medis',
      hariKerja: 6, makanHarian: 45000, transportHarian: 30000, tunjJabatan: 800000,
      potongTelat: 60000, potongMangkir: 250000, lemburPerJam: 85000,
      pangkat: ['Pratama / Muda', 'Pelaksana Mahir', 'Koordinator Ruangan', 'Kepala Instalasi', 'Direktur Medis'],
      aturan: [
        'Wajib jaga standar medis & akurasi dosis/tindakan (Zero Medical Error!).',
        'Mendapat Jasa Pelayanan (Jaspel) / Fee Tindakan tambahan dari tiap pasien yang ditangani.',
        'Jaga IGD/shift malam mendapat tunjangan risiko & uang jaga ekstra.'
      ],
      tugasInti: { nama: 'Poli Harian, Visite & Rekam Medis', ikon: '🩺', mnt: 120, stm: -14, str: 8, kpi: 15, insentif: 185000, ket: 'Tangani pasien rawat jalan/inap & resep secara akurat (+Jaspel).' },
      tugasKhusus: { nama: 'Jaga IGD / Tindakan Darurat Medis', ikon: '🚑', mnt: 120, stm: -18, str: 11, kpi: 16, insentif: 310000, ket: 'Tangani kasus gawat darurat — honor jaga & jasa medis jauh lebih tinggi.' },
      eventAcak: [
        { teks: '💚 Pasien darurat tertolong cepat! Keluarga pasien mengapresiasi tim medis.', kpi: 10, bonus: 200000 },
        { teks: '📋 Akreditasi RS berjalan lancar, catatan medismu jadi percontohan.', kpi: 8, bonus: 150000 },
        { teks: '🩺 Lonjakan pasien demam musiman — Jaspel ekstra cair.', kpi: 6, bonus: 175000 }
      ]
    },
    didik: {
      namaSektor: 'Pendidikan & Akademisi',
      hariKerja: 5, makanHarian: 30000, transportHarian: 20000, tunjJabatan: 400000,
      potongTelat: 30000, potongMangkir: 120000, lemburPerJam: 45000, gajiKe13: true,
      pangkat: ['Pengajar Muda', 'Guru / Asisten Ahli', 'Guru Madya / Lektor', 'Wakil Kepala / Lektor Kepala', 'Kepala Sekolah / Guru Besar'],
      aturan: [
        '5 hari kerja, jam mengajar terstruktur + persiapan materi/RPP atau riset.',
        'Berhak mengikuti sertifikasi pendidik (TPG) & hibah pengabdian/penelitian.',
        'Mendapat THR Lebaran & tunjangan pendidikan/gaji ke-13 tiap Juni.'
      ],
      tugasInti: { nama: 'Mengajar Kelas & Evaluasi Nilai', ikon: '📖', mnt: 120, stm: -11, str: 5, kpi: 15, insentif: 65000, ket: 'Sampaikan materi, bimbing siswa/mahasiswa, dan koreksi tugas.' },
      tugasKhusus: { nama: 'Bimbingan Olimpiade / Riset Jurnal', ikon: '🏅', mnt: 90, stm: -9, str: 6, kpi: 16, insentif: 150000, ket: 'Honor pembimbing lomba atau insentif publikasi ilmiah.' },
      eventAcak: [
        { teks: '🎓 Anak didikmu juara lomba tingkat provinsi! Cair penghargaan prestasi.', kpi: 12, bonus: 250000 },
        { teks: '📚 Materi ajar barumu dipakai satu angkatan — nilai evaluasi 98%.', kpi: 7, bonus: 85000 },
        { teks: '📝 Rapat wali murid & kurikulum selesai lancar.', kpi: 4, bonus: 40000 }
      ]
    },
    aparat: {
      namaSektor: 'Aparatur Negara (ASN, Polri & TNI)',
      hariKerja: 5, makanHarian: 42000, transportHarian: 25000, tunjJabatan: 1250000,
      potongTelat: 80000, potongMangkir: 320000, lemburPerJam: 60000, gajiKe13: true,
      pangkat: ['Gol. IIIa / Pratama', 'Gol. IIIb / Muda', 'Gol. IIIc / Madya', 'Gol. IIId / Kepala Seksi', 'Gol. IV / Pimpinan'],
      aturan: [
        'Disiplin apel pagi & absen biometrik ketat — telat langsung potong Tunjangan Kinerja (Tukin)!',
        'Mendapat Gaji Pokok + Tukin + THR + Gaji ke-13 tiap bulan Juni.',
        'Kenaikan pangkat berkala berdasar SKP/KPI & rekam jejak bersih tanpa SP.'
      ],
      tugasInti: { nama: 'Apel Dinas & Tugas Operasional Negara', ikon: '🏛️', mnt: 120, stm: -14, str: 7, kpi: 16, insentif: 95000, ket: 'Pelayanan publik, patroli keamanan, atau pembinaan wilayah sesuai tupoksi.' },
      tugasKhusus: { nama: 'Tugas Operasi / Dinas Luar & Pengamanan', ikon: '🛡️', mnt: 120, stm: -16, str: 8, kpi: 15, insentif: 195000, ket: 'Uang dinas lapangan & insentif pengamanan kegiatan daerah/perbatasan.' },
      eventAcak: [
        { teks: '🎖️ Penilaian SKP & pelayanan publik meraih predikat Sangat Baik!', kpi: 10, bonus: 200000 },
        { teks: '🚨 Pengamanan acara daerah berjalan kondusif — cair uang operasi.', kpi: 8, bonus: 180000 },
        { teks: '📋 Pemeriksaan kedisiplinan seragam & apel pagi: 100% rapi!', kpi: 5, bonus: 60000 }
      ]
    },
    tech: {
      namaSektor: 'Teknologi, Digital & Media Kreatif',
      hariKerja: 5, makanHarian: 45000, transportHarian: 20000, tunjJabatan: 600000,
      potongTelat: 35000, potongMangkir: 220000, lemburPerJam: 80000, bonusKuartal: 0.8,
      pangkat: ['Junior', 'Mid-Level', 'Senior', 'Tech / Creative Lead', 'Head / Principal'],
      aturan: [
        '5 hari kerja (fleksibel/hybrid), penilaian berbasis output sprint & kualitas rilis.',
        'Bug kritis di produksi atau deadline kampanye mengharuskan on-call/lembur.',
        'Bonus kuartal & kenaikan gaji cepat saat skill + KPI tinggi.'
      ],
      tugasInti: { nama: 'Eksekusi Sprint / Produksi Konten', ikon: '💻', mnt: 120, stm: -11, str: 8, kpi: 15, insentif: 120000, ket: 'Selesaikan fitur kode, desain UI/UX, atau liputan tepat deadline.' },
      tugasKhusus: { nama: 'Hotfix Produksi / Proyek Prioritas Klien', ikon: '🚀', mnt: 100, stm: -13, str: 10, kpi: 16, insentif: 240000, ket: 'Atasi gangguan kritis atau rilis fitur unggulan — bonus proyek instan!' },
      eventAcak: [
        { teks: '🚀 Fitur / kampanye yang kamu rilis viral & trafik naik 200%!', kpi: 11, bonus: 300000 },
        { teks: '🐛 Bug besar berhasil ditambal sebelum merugikan user — dipuji CTO!', kpi: 8, bonus: 180000 },
        { teks: '☕ Revisi mendadak dari klien, selesai rapi tepat waktu.', kpi: 5, bonus: 75000 }
      ]
    },
    trans: {
      namaSektor: 'Transportasi, Penerbangan & Maritim',
      hariKerja: 6, makanHarian: 55000, transportHarian: 40000, tunjJabatan: 1200000,
      potongTelat: 100000, potongMangkir: 380000, lemburPerJam: 110000,
      pangkat: ['Cadet / First Officer', 'Junior Officer', 'Senior Officer', 'Chief Officer / Captain', 'Senior Captain / Fleet Chief'],
      aturan: [
        'Tes kesehatan & kesiapan wajib sebelum dinas; toleransi nol pada kelalaian keselamatan.',
        'Mendapat Flight Allowance / Uang Layar / Tunjangan Keselamatan tiap dinas selesai.',
        'Jadwal dinas intensif namun kompensasi & prestise termasuk tertinggi di Indonesia.'
      ],
      tugasInti: { nama: 'Pre-Check Keselamatan & Dinas Perjalanan', ikon: '🧭', mnt: 150, stm: -16, str: 9, kpi: 16, insentif: 260000, ket: 'Jalankan penerbangan/pelayaran/operasi tepat waktu dengan zero incident.' },
      tugasKhusus: { nama: 'Rute Ekstra / Jam Terbang Tambahan', ikon: '✈️', mnt: 120, stm: -18, str: 10, kpi: 15, insentif: 420000, ket: 'Ambil jadwal rute tambahan — uang terbang/layar berlipat!' },
      eventAcak: [
        { teks: '🌤️ Pendaratan/sandar mulus meski cuaca berangin — rating keselamatan 100%!', kpi: 10, bonus: 350000 },
        { teks: '🧳 Inspeksi otoritas transportasi: seluruh logbookmu sempurna.', kpi: 8, bonus: 200000 },
        { teks: '⏱️ Penundaan cuaca berhasil dikelola tanpa komplain penumpang.', kpi: 5, bonus: 110000 }
      ]
    },
    pro: {
      namaSektor: 'Perhotelan, Konstruksi & Hukum',
      hariKerja: 6, makanHarian: 45000, transportHarian: 30000, tunjJabatan: 650000,
      potongTelat: 55000, potongMangkir: 220000, lemburPerJam: 70000, bonusKuartal: 0.7,
      pangkat: ['Associate / Commis', 'Specialist / CDP', 'Senior / Sous', 'Lead / Project Manager', 'Partner / Executive'],
      aturan: [
        'Tuntutan kualitas layanan, akurasi proyek, atau ketepatan hukum sangat tinggi.',
        'Tambahan Service Charge (hotel), tunjangan proyek (konstruksi), atau Success Fee (hukum).',
        'Reputasi & KPI tinggi mempercepat promosi dan bonus besar.'
      ],
      tugasInti: { nama: 'Eksekusi Layanan / Pengawasan Proyek / Berkas', ikon: '📐', mnt: 120, stm: -14, str: 8, kpi: 15, insentif: 140000, ket: 'Kerjakan menu VIP, progres lapangan, atau kontrak hukum dengan presisi.' },
      tugasKhusus: { nama: 'Tangani Event VIP / Mediasi & Tender Besar', ikon: '🏆', mnt: 120, stm: -15, str: 10, kpi: 16, insentif: 280000, ket: 'Closing tender/perkara atau banquet VIP — fee tambahan masuk langsung!' },
      eventAcak: [
        { teks: '⭐ Klien VIP memberi pujian langsung — service charge / success fee naik!', kpi: 10, bonus: 260000 },
        { teks: '🏗️ Progres kerja lebih cepat dari jadwal, hemat biaya operasional.', kpi: 8, bonus: 180000 },
        { teks: '📄 Revisi detail teknis selesai tanpa kesalahan.', kpi: 5, bonus: 90000 }
      ]
    }
  };

  /* Override kustom per profesi tertentu agar terasa benar-benar unik */
  var OVERRIDE_JOB = {
    polri_bintara: { pangkat: ['Bripda', 'Briptu', 'Brigpol', 'Bripka', 'Aiptu'] },
    polri_perwira: { pangkat: ['Ipda', 'Iptu', 'AKP', 'Kompol', 'AKBP'] },
    tni_perwira: { pangkat: ['Letda', 'Lettu', 'Kapten', 'Mayor', 'Letkol'] },
    dokter_umum: { pangkat: ['Dokter Umum Pratama', 'Dokter Umum Madya', 'Kepala Poli', 'Koordinator IGD', 'Kepala Klinik'] },
    dokter_spesialis: { pangkat: ['Spesialis Muda', 'Spesialis Madya', 'Konsultan (K)', 'Kepala SMF', 'Direktur Medis'], insentifMult: 2.2 },
    pilot_maskapai: { pangkat: ['Second Officer', 'First Officer', 'Senior FO', 'Captain', 'Check Captain'], insentifMult: 2.4 },
    mandor_sawit: {
      tugasInti: { nama: 'Apel Pagi & Hitung Tonase Panen TBS', ikon: '🌴', mnt: 150, stm: -18, str: 6, kpi: 16, insentif: 135000, ket: 'Awasi pemanen buah sawit, pastikan brondolan bersih & angkut ke pabrik.' },
      tugasKhusus: { nama: 'Kejar Target Premi Panen Blok Inti', ikon: '🚜', mnt: 120, stm: -17, str: 7, kpi: 15, insentif: 210000, ket: 'Capai target tonase harian — cair premi panen sawit langsung ke slip!' }
    },
    operator_tambang: {
      tugasInti: { nama: 'P5M Safety & Operasi Hauling / Excavator', ikon: '⛏️', mnt: 150, stm: -19, str: 8, kpi: 16, insentif: 195000, ket: 'Cek P2H unit alat berat, ikuti jalur tambang, & penuhi target ritase.' },
      tugasKhusus: { nama: 'Shift Ekstra Pit Batubara / Bauksit', ikon: '🚛', mnt: 120, stm: -18, str: 9, kpi: 15, insentif: 295000, ket: 'Ritase tambahan di pit utama — uang produksi & tunjangan site cair besar!' }
    },
    teller_cs_bank: {
      tugasInti: { nama: 'Layanan Nasabah & Tutup Kas Zero Selisih', ikon: '🏦', mnt: 120, stm: -11, str: 8, kpi: 15, insentif: 75000, ket: 'Layani setoran/tarikan cepat & pastikan brankas cocok 100%.' },
      tugasKhusus: { nama: 'Tawarkan Tabungan, Deposito & KPR', ikon: '💳', mnt: 90, stm: -9, str: 7, kpi: 14, insentif: 160000, ket: 'Closing produk perbankan — komisi penjualan masuk ke slip bulanan.' }
    },
    spg_sales: {
      tugasInti: { nama: 'Kanvasing & Follow-Up Prospek Pelanggan', ikon: '📣', mnt: 120, stm: -14, str: 7, kpi: 15, insentif: 95000, ket: 'Presentasi produk, tawarkan simulasi kredit & kumpulkan prospek.' },
      tugasKhusus: { nama: 'Closing SPK Unit / Kontrak Penjualan', ikon: '🤝', mnt: 120, stm: -13, str: 8, kpi: 17, insentif: 260000, ket: 'Deal penjualan sukses — komisi closing besar masuk slip gaji!' }
    },
    chef_hotel: {
      tugasInti: { nama: 'Mise en Place & Rush Hour Kitchen', ikon: '👨‍🍳', mnt: 135, stm: -16, str: 8, kpi: 15, insentif: 115000, ket: 'Jaga konsistensi rasa, plating rapi & kebersihan dapur bintang.' },
      tugasKhusus: { nama: 'Handle VIP Banquet & Menu Spesial Chef', ikon: '🍽️', mnt: 120, stm: -16, str: 9, kpi: 16, insentif: 230000, ket: 'Jamuan tamu VIP hotel — tambahan service charge & bonus dapur.' }
    }
  };

  function cariJob(id) {
    var list = (g.KK_HIDUP && g.KK_HIDUP.KARIER_TETAP) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function profilJob(kj, S) {
    if (!kj) return PROFIL_SEKTOR.kantor;
    var sek = PROFIL_SEKTOR[kj.sektor || 'kantor'] || PROFIL_SEKTOR.kantor;
    var ov = OVERRIDE_JOB[kj.id] || {};
    var mult = ov.insentifMult || 1;
    var fUp = S ? skalaUpahKar(S) : 1;
    var tInti = ov.tugasInti || sek.tugasInti;
    var tKhus = ov.tugasKhusus || sek.tugasKhusus;
    return {
      sektor: kj.sektor || 'kantor',
      namaSektor: sek.namaSektor,
      hariKerja: kj.hariKerja || sek.hariKerja,
      makanHarian: Math.round(sek.makanHarian * fUp / 1000) * 1000,
      transportHarian: Math.round(sek.transportHarian * fUp / 1000) * 1000,
      tunjJabatan: Math.round(sek.tunjJabatan * fUp / 5000) * 5000,
      potongTelat: Math.round(sek.potongTelat * fUp / 1000) * 1000,
      potongMangkir: Math.round(sek.potongMangkir * fUp / 5000) * 5000,
      lemburPerJam: Math.round(sek.lemburPerJam * mult * fUp / 1000) * 1000,
      bonusKuartal: sek.bonusKuartal || 0,
      gajiKe13: !!sek.gajiKe13,
      pangkat: ov.pangkat || sek.pangkat,
      aturan: kj.aturan || sek.aturan,
      tugasInti: {
        nama: tInti.nama, ikon: tInti.ikon, mnt: tInti.mnt, stm: tInti.stm, str: tInti.str, kpi: tInti.kpi,
        insentif: Math.round(tInti.insentif * mult * fUp / 5000) * 5000, ket: tInti.ket
      },
      tugasKhusus: {
        nama: tKhus.nama, ikon: tKhus.ikon, mnt: tKhus.mnt, stm: tKhus.stm, str: tKhus.str, kpi: tKhus.kpi,
        insentif: Math.round(tKhus.insentif * mult * fUp / 5000) * 5000, ket: tKhus.ket
      },
      eventAcak: (sek.eventAcak || []).map(function (ev) {
        return {
          teks: ev.teks, kpi: ev.kpi,
          bonus: ev.bonus ? Math.round(ev.bonus * fUp / 5000) * 5000 : 0,
          potong: ev.potong ? Math.round(ev.potong * fUp / 5000) * 5000 : 0
        };
      })
    };
  }

  function siapkan(S) {
    if (!S) return null;
    S.karier = S.karier || { id: null, kerjaHariIni: -1, hadirBulan: 0, thrTahun: 0 };
    var k = S.karier;
    if (typeof k.level !== 'number' || k.level < 1) k.level = 1;
    if (typeof k.kpi !== 'number' || isNaN(k.kpi)) k.kpi = 65;
    if (typeof k.cuti !== 'number' || isNaN(k.cuti)) k.cuti = 3;
    if (!Array.isArray(k.sp)) k.sp = [];
    if (typeof k.insentifBulan !== 'number') k.insentifBulan = 0;
    if (typeof k.lemburBulan !== 'number') k.lemburBulan = 0;
    if (typeof k.jamLemburBulan !== 'number') k.jamLemburBulan = 0;
    if (typeof k.potonganBulan !== 'number') k.potonganBulan = 0;
    if (typeof k.telatBulan !== 'number') k.telatBulan = 0;
    if (typeof k.mangkirBulan !== 'number') k.mangkirBulan = 0;
    if (typeof k.totalHadir !== 'number') k.totalHadir = k.hadirBulan || 0;
    if (!k.harian || k.harian.hari !== S.hari) {
      k.harian = { hari: S.hari || 0, absen: false, telat: false, inti: false, khusus: false, lembur: false, cuti: false };
    }
    if (!Array.isArray(k.riwayatSlip)) k.riwayatSlip = [];
    return k;
  }

  function hariKerjaAktif(S, hariN) {
    var k = siapkan(S);
    if (!k.id) return false;
    var kj = cariJob(k.id);
    if (!kj) return false;
    var pf = profilJob(kj);
    var dow = KAL() && KAL().tgl ? KAL().tgl(hariN != null ? hariN : S.hari).dow : 1;
    if (dow === 0) return false; /* Minggu libur */
    if (pf.hariKerja <= 5 && dow === 6) return false;
    return true;
  }

  function pangkatSekarang(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    var pf = profilJob(kj);
    var idx = Math.max(0, Math.min(pf.pangkat.length - 1, (k.level || 1) - 1));
    return pf.pangkat[idx] || ('Level ' + (k.level || 1));
  }

  function gajiPokokLevel(S, kj) {
    if (!kj) return 0;
    var dasar = g.KK_HIDUP && g.KK_HIDUP.gajiEfektif ? g.KK_HIDUP.gajiEfektif(S, kj) : kj.gaji;
    var k = siapkan(S);
    var multLvl = 1 + Math.max(0, (k.level || 1) - 1) * 0.16; /* +16% per jenjang pangkat */
    return Math.round(dasar * multLvl / 50000) * 50000;
  }

  function hitungEstimasiSlip(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return null;
    var pf = profilJob(kj, S);
    var pokok = gajiPokokLevel(S, kj);
    var hadir = k.hadirBulan || 0;
    var tunjMakan = hadir * pf.makanHarian;
    var tunjTrans = hadir * pf.transportHarian;
    var tunjJab = Math.round(pf.tunjJabatan * (1 + ((k.level || 1) - 1) * 0.35));
    var insentif = Math.round(k.insentifBulan || 0);
    var lembur = Math.round(k.lemburBulan || 0);
    var potong = Math.round(k.potonganBulan || 0);
    var targetHari = pf.hariKerja >= 6 ? 24 : 20;
    var rasioHadir = hadir >= targetHari ? 1 : Math.min(1, Math.max(0.35, hadir / targetHari));
    var pokokProrata = Math.round(pokok * rasioHadir / 10000) * 10000;
    var totalBersih = Math.max(0, pokokProrata + tunjMakan + tunjTrans + tunjJab + insentif + lembur - potong);
    return {
      pokok: pokok, pokokProrata: pokokProrata, hadir: hadir, targetHari: targetHari,
      tunjMakan: tunjMakan, tunjTrans: tunjTrans, tunjJab: tunjJab,
      insentif: insentif, lembur: lembur, potongan: potong, totalBersih: totalBersih,
      pangkat: pangkatSekarang(S), kpi: Math.round(k.kpi || 0), spCount: (k.sp || []).length
    };
  }

  function cekLokasiKerja(S, k) {
    if (S.distrib && S.distrib.covid && S.distrib.covid.sampai >= (S.hari || 0)) return '🦠 Kamu sedang isolasi mandiri — tidak bisa masuk kantor.';
    var negSkrgK = (g.KK_LN && g.KK_LN.negaraAktif) ? g.KK_LN.negaraAktif(S) : 'id';
    var negKerja = k.negara || 'id';
    if (negSkrgK !== negKerja) return '✈️ Kamu sedang di luar negara tempat kantormu berada! Kembali ke negara tempat kerja dulu (atau ambil cuti).';
    return null;
  }
  /* Aksi 1: Absen Masuk Kerja Harian */
  function absenMasuk(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum memiliki pekerjaan tetap.';
    var errLok = cekLokasiKerja(S, k);
    if (errLok) return errLok;
    if (!hariKerjaAktif(S)) return 'Hari ini hari libur jadwal kerjamu! Istirahat atau ambil sampingan/ojol.';
    if (k.harian.cuti) return 'Hari ini kamu sudah mengambil cuti/izin resmi.';
    if (k.harian.absen) return 'Kamu sudah absen masuk hari ini. Lanjutkan tugas harianmu!';
    if (S.diri && S.diri.stamina < 15) return 'Stamina terlalu lemah untuk masuk kerja. Istirahat atau makan dulu.';
    var pf = profilJob(kj, S);
    var mSkrg = Math.floor(S.menit || 480) % 1440;
    var batasMasuk = ((kj.jamMasuk || 8) * 60) + 20;
    var telat = mSkrg > batasMasuk;
    k.harian.absen = true;
    k.harian.telat = telat;
    k.kerjaHariIni = S.hari;
    k.hadirBulan = (k.hadirBulan || 0) + 1;
    k.totalHadir = (k.totalHadir || 0) + 1;
    if (telat) {
      k.telatBulan = (k.telatBulan || 0) + 1;
      k.potonganBulan = (k.potonganBulan || 0) + pf.potongTelat;
      k.kpi = batas((k.kpi || 65) - 5, 0, 100);
      var kenaSpT = false, kenaPhkT = false;
      if (k.telatBulan >= 4) {
        k.telatBulan = 0;
        k.sp.push({ hari: S.hari, tingkat: k.sp.length + 1, alasan: 'Terlambat absen berulang (4× bulan ini)' });
        kenaSpT = true;
        if (k.sp.length >= 3) {
          kenaPhkT = true;
          k.id = null; k.level = 1; k.sp = [];
        }
      }
      return { ok: true, menit: 20, teks: '⏰ Absen masuk TERLAMBAT di ' + kj.kantorNama + '! Potongan telat ' + rp(pf.potongTelat, S) + ' & KPI -5%.' + (kenaPhkT ? ' 🚨 Kena SP3 & resmi di-PHK karena keterlambatan berulang!' : kenaSpT ? (' ⚠️ Kena Surat Peringatan (SP' + k.sp.length + ')!') : '') };
    }
    k.kpi = batas((k.kpi || 65) + 3, 0, 100);
    return { ok: true, menit: 15, teks: '✅ Absen masuk tepat waktu di ' + kj.kantorNama + ' (' + pangkatSekarang(S) + ')! KPI +3%. Kerjakan SOP & tugas harianmu sekarang.' };
  }

  /* Aksi 2 & 3: Kerjakan Tugas Inti SOP / Tugas Khusus Profesi */
  function kerjakanTugas(S, tipe) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum memiliki pekerjaan tetap.';
    var errLokT = cekLokasiKerja(S, k);
    if (errLokT) return errLokT;
    if (!hariKerjaAktif(S)) return 'Hari ini hari libur kerja.';
    if (k.harian.cuti) return 'Hari ini kamu sedang cuti resmi.';
    if (!k.harian.absen) return 'Absen masuk dulu sebelum menjalankan tugas hari ini!';
    var isKhusus = tipe === 'khusus';
    if (!isKhusus && k.harian.inti) return 'Tugas SOP inti hari ini sudah beres! Lanjutkan ke tugas khusus atau lembur.';
    if (isKhusus && k.harian.khusus) return 'Tugas khusus profesi hari ini sudah selesai dikerjakan.';
    var pf = profilJob(kj, S);
    var tg = isKhusus ? pf.tugasKhusus : pf.tugasInti;
    if (S.diri && S.diri.stamina < 16) return 'Stamina kurang! Makan/minum kopi dulu sebelum lanjut kerja.';

    if (!isKhusus) k.harian.inti = true;
    else k.harian.khusus = true;

    if (S.diri) {
      var maxStKt = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
      S.diri.stamina = batas((S.diri.stamina || 60) + tg.stm, 0, maxStKt);
      S.diri.kenyang = batas((S.diri.kenyang || 60) - 10, 0, 100);
      S.diri.minum = batas((S.diri.minum || 60) - 12, 0, 100);
    }
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, tg.str);

    var ins = Math.round(tg.insentif * (0.85 + Math.random() * 0.35) * (1 + ((k.level || 1) - 1) * 0.15) / 5000) * 5000;
    k.insentifBulan = (k.insentifBulan || 0) + ins;
    k.kpi = batas((k.kpi || 65) + tg.kpi, 0, 100);

    var evTeks = '';
    if (pf.eventAcak && pf.eventAcak.length && Math.random() < 0.42) {
      var ev = pf.eventAcak[Math.floor(Math.random() * pf.eventAcak.length)];
      if (ev.kpi) k.kpi = batas(k.kpi + ev.kpi, 0, 100);
      if (ev.bonus) {
        k.insentifBulan += ev.bonus;
        evTeks = ' ' + ev.teks + ' (+' + rp(ev.bonus, S) + ' ke slip)';
      } else if (ev.potong) {
        k.potonganBulan = (k.potonganBulan || 0) + ev.potong;
        evTeks = ' ' + ev.teks + ' (-' + rp(ev.potong, S) + ')';
      }
    }
    return {
      ok: true, menit: tg.mnt,
      teks: tg.ikon + ' Selesai: ' + tg.nama + '! KPI ' + Math.round(k.kpi) + '% · Insentif/komisi +' + rp(ins, S) + ' dicatat ke slip gaji.' + evTeks
    };
  }

  /* Aksi 4: Lembur Resmi (2 jam) */
  function kerjaLembur(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum memiliki pekerjaan tetap.';
    var errLokL = cekLokasiKerja(S, k);
    if (errLokL) return errLokL;
    if (k.harian.cuti) return 'Sedang cuti, tidak bisa lembur hari ini.';
    if (!k.harian.absen && hariKerjaAktif(S)) return 'Absen masuk kerja dulu sebelum ambil lembur.';
    if (k.harian.lembur) return 'Kamu sudah mengambil lembur hari ini. Jaga kesehatan!';
    if (S.diri && S.diri.stamina < 20) return 'Stamina terlalu rendah untuk lembur.';
    var pf = profilJob(kj, S);
    var jamL = 2;
    var upahL = Math.round(pf.lemburPerJam * jamL * (1 + ((k.level || 1) - 1) * 0.12) / 5000) * 5000;
    k.harian.lembur = true;
    k.lemburBulan = (k.lemburBulan || 0) + upahL;
    k.jamLemburBulan = (k.jamLemburBulan || 0) + jamL;
    k.kpi = batas((k.kpi || 65) + 6, 0, 100);
    if (S.diri) {
      var maxStKl = g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100;
      S.diri.stamina = batas((S.diri.stamina || 60) - 18, 0, maxStKl);
      S.diri.kenyang = batas((S.diri.kenyang || 60) - 10, 0, 100);
    }
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, 10);
    return { ok: true, menit: 120, teks: '🌙 Lembur ' + jamL + ' jam selesai! Upah lembur +' + rp(upahL, S) + ' masuk rekap slip gaji & KPI +6%.' };
  }

  /* Aksi 5: Ambil Cuti Tahunan (agar bebas mangkir) */
  function ambilCuti(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum memiliki pekerjaan tetap.';
    if (!hariKerjaAktif(S)) return 'Hari ini memang hari libur, tidak perlu cuti.';
    if (k.harian.absen) return 'Kamu sudah masuk kerja hari ini.';
    if (k.harian.cuti) return 'Hari ini sudah tercatat cuti resmi.';
    if ((k.cuti || 0) <= 0) return 'Saldo cuti tahunanmu habis (bertambah +1 hari tiap awal bulan kerja).';
    k.cuti--;
    k.harian.cuti = true;
    k.kerjaHariIni = S.hari;
    k.hadirBulan = (k.hadirBulan || 0) + 1; /* cuti dibayar penuh */
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -12);
    return { ok: true, teks: '🏖️ Cuti resmi disetujui! Gaji tetap utuh tanpa potongan (sisa cuti: ' + k.cuti + ' hari).' };
  }

  /* Aksi 6: Ikut Pelatihan / Sertifikasi & Ajukan Promosi Pangkat */
  function ikutPelatihan(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum bekerja tetap.';
    var biaya = 250000 * (k.level || 1);
    var by = UANG() && UANG().bayarPilihan ? UANG().bayarPilihan(S, biaya, 'Pelatihan & Sertifikasi ' + kj.nama, S._metodeBayar || 'bank') : true;
    if (by !== true) return by;
    k.kpi = batas((k.kpi || 65) + 15, 0, 100);
    if (S.hariIni) S.hariIni.pribadi = (S.hariIni.pribadi || 0) + biaya;
    return { ok: true, menit: 90, teks: '📜 Pelatihan profesi selesai (' + rp(biaya) + ')! Kompetensi & KPI naik +15% (kini ' + Math.round(k.kpi) + '%).' };
  }

  function ajukanPromosi(S) {
    var k = siapkan(S), kj = cariJob(k.id);
    if (!kj) return 'Kamu belum bekerja tetap.';
    var pf = profilJob(kj);
    if ((k.level || 1) >= pf.pangkat.length) return 'Kamu sudah di jenjang jabatan tertinggi (' + pangkatSekarang(S) + ')!';
    var syaratHadir = (k.level || 1) * 18;
    if ((k.sp || []).length > 0) return 'Pengajuan promosi ditolak HRD: kamu masih memiliki Surat Peringatan (SP) aktif.';
    if ((k.kpi || 0) < 82) return 'Butuh KPI minimal 82% untuk naik jabatan (saat ini ' + Math.round(k.kpi || 0) + '%).';
    if ((k.totalHadir || 0) < syaratHadir) return 'Butuh minimal ' + syaratHadir + ' hari kerja hadir (saat ini ' + (k.totalHadir || 0) + ' hari).';
    k.level = (k.level || 1) + 1;
    k.kpi = 70;
    var pBaru = pangkatSekarang(S), gjBaru = gajiPokokLevel(S, kj);
    return { ok: true, teks: '🎉 SELAMAT NAIK PANGKAT! Kini jabatanmu ' + pBaru + ' (Lv.' + k.level + ') · Gaji pokok naik menjadi ' + rp(gjBaru, S) + '/bln!' };
  }

  /* Dipanggil di pergantian hari dari kehidupan.js: cek mangkir kemarin, gajian bulanan rinci, bonus kuartal, gaji ke-13, & mutasi SP */
  function gantiHari(S, nLama, nBaru) {
    var k = siapkan(S), kabar = [];
    if (!k.id) return kabar;
    var kj = cariJob(k.id);
    if (!kj) return kabar;
    var pf = profilJob(kj, S);
    var tL = KAL().tgl(nLama), tB = KAL().tgl(nBaru);

    /* 1. Cek apakah kemarin hari kerja tapi pemain mangkir tanpa absen & tanpa cuti */
    if (hariKerjaAktif(S, nLama) && k.mulaiKerja != null && nLama > k.mulaiKerja) {
      var kemarinHadir = (k.kerjaHariIni === nLama) || (k.harian && k.harian.hari === nLama && (k.harian.absen || k.harian.cuti));
      if (!kemarinHadir) {
        k.mangkirBulan = (k.mangkirBulan || 0) + 1;
        k.potonganBulan = (k.potonganBulan || 0) + pf.potongMangkir;
        k.kpi = batas((k.kpi || 65) - 10, 0, 100);
        if (k.mangkirBulan >= 3) {
          var lvlSp = (k.sp || []).length + 1;
          k.sp.push({ hari: nBaru, tingkat: lvlSp, alasan: 'Mangkir kerja tanpa izin (' + k.mangkirBulan + ' hr bulan ini)' });
          k.mangkirBulan = 0;
          if (lvlSp >= 3) {
            kabar.push('🚨 PHK (SP3)! Kamu diberhentikan dari ' + kj.nama + ' karena mangkir berulang.');
            k.id = null;
            return kabar;
          }
          kabar.push('⚠️ Kamu mendapat SP' + lvlSp + ' dari ' + kj.kantorNama + ' karena sering mangkir kerja!');
        } else {
          kabar.push('⚠️ Kemarin mangkir dari ' + kj.kantorNama + ': potong ' + rp(pf.potongMangkir, S) + ' & KPI -10%.');
        }
      }
    }

    /* Reset checklist harian untuk hari baru */
    k.harian = { hari: nBaru, absen: false, telat: false, inti: false, khusus: false, lembur: false, cuti: false };

    /* 2. Gajian Bulanan Rinci + Tambah Cuti + Bonus Kuartal + Gaji ke-13 (Juni) */
    if (tB.m !== tL.m) {
      var slip = hitungEstimasiSlip(S);
      if (slip) {
        var bonusKuartalRp = 0;
        if (pf.bonusKuartal && (tB.m === 4 || tB.m === 7 || tB.m === 10 || tB.m === 1) && (k.kpi || 0) >= 80 && (k.sp || []).length === 0) {
          bonusKuartalRp = Math.round(slip.pokok * pf.bonusKuartal / 10000) * 10000;
        }
        var gaji13Rp = 0;
        if (pf.gajiKe13 && tB.m === 6) {
          gaji13Rp = slip.pokok;
        }
        var totalMasuk = slip.totalBersih + bonusKuartalRp + gaji13Rp;
        if (UANG() && UANG().tambahBank) {
          UANG().tambahBank(S, totalMasuk, 'Gaji ' + kj.nama + ' (' + slip.pangkat + ')');
        } else if (S.bank) {
          S.bank.saldo += totalMasuk;
          S.bank.mutasi = S.bank.mutasi || [];
          S.bank.mutasi.unshift({ n: nBaru, ket: 'Gaji ' + kj.nama + ' (' + slip.pangkat + ')', jml: totalMasuk });
          S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + totalMasuk;
        }
        slip.bulan = tL.m + '/' + tL.y;
        slip.bonusKuartal = bonusKuartalRp;
        slip.gaji13 = gaji13Rp;
        slip.totalMasuk = totalMasuk;
        k.riwayatSlip.unshift(slip);
        if (k.riwayatSlip.length > 6) k.riwayatSlip.length = 6;
        kabar.push('💼 Slip Gaji ' + kj.nama + ' (' + slip.pangkat + '): ' + rp(totalMasuk, S) + ' cair ke bank!' + (bonusKuartalRp ? ' (termasuk Bonus Kuartal ' + rp(bonusKuartalRp, S) + ')' : '') + (gaji13Rp ? ' (termasuk Gaji ke-13 ' + rp(gaji13Rp, S) + ')' : ''));
      }
      /* Reset counter bulanan & tambah hak cuti 1 hari (maks 12) */
      k.hadirBulan = 0; k.insentifBulan = 0; k.lemburBulan = 0; k.jamLemburBulan = 0;
      k.potonganBulan = 0; k.telatBulan = 0; k.mangkirBulan = 0;
      k.cuti = Math.min(12, (k.cuti || 0) + 1);
      /* SP lama memutih setelah 180 hari bersih */
      k.sp = (k.sp || []).filter(function (s) { return (nBaru - (s.hari || 0)) < 180; });
    }
    return kabar;
  }

  g.KK_KARIER = {
    SEKTOR: SEKTOR,
    PROFIL_SEKTOR: PROFIL_SEKTOR,
    cariJob: cariJob,
    profilJob: profilJob,
    siapkan: siapkan,
    hariKerjaAktif: hariKerjaAktif,
    pangkatSekarang: pangkatSekarang,
    gajiPokokLevel: gajiPokokLevel,
    hitungEstimasiSlip: hitungEstimasiSlip,
    absenMasuk: absenMasuk,
    kerjakanTugas: kerjakanTugas,
    kerjaLembur: kerjaLembur,
    ambilCuti: ambilCuti,
    ikutPelatihan: ikutPelatihan,
    ajukanPromosi: ajukanPromosi,
    gantiHari: gantiHari,
    rp: rp
  };
})(window);
