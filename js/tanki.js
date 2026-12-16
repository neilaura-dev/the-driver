/* P100 — Tanki BBM di rumah.
   Stok BBM bisa dibeli dari agen (tanpa antre), disimpan di tanki, lalu dipakai mengisi kendaraan.
   Aturan:
   - Harga tanki mengikuti bahan baja (estimasi game), kapasitas 200 L sampai 5.000 L, bisa di-upgrade.
   - Rumah milik sendiri maksimal 4 tanki. Kos & kontrakan maksimal 1 tanki.
   - Satu tanki hanya satu jenis BBM. Ganti jenis harus menunggu tanki kosong.
   - Jual ke warung = 90% harga jual warung (12rb -> 11rb, 18rb -> 16rb).
   - Jual ke pengecer minimal 110% harga SPBU.
   - Warung darurat (tanpa SPBU) menjual 12rb/L, naik ke 18rb/L saat BBM langka.
   - SPBU dijatah: motor Rp30.000, mobil Rp100.000 per kunjungan, dengan antrean 4-6 jam.
   - Pertamax hemat 10%, Pertamax Turbo hemat 20% (atau 15% pada anjuran Pertamax); Dexlite hemat 10%, Pertamina Dex hemat 20% (atau 15% pada anjuran Dexlite). */
(function (g) {
  'use strict';

  var KAP = [200, 500, 1000, 5000];
  var HARGA_TANKI = { 200: 1500000, 500: 3000000, 1000: 5500000, 5000: 24000000 };
  var BATAS_RUMAH = 4, BATAS_HUNIAN = 1;
  var WARUNG_NORMAL = 12000, WARUNG_LANGKA = 18000;
  var FAKTOR = { pertalite: 1, pertamax: 1.10, turbo: 1.20, solar: 1, dexlite: 1.10, dex: 1.20, listrik: 1 };
  var KUOTA_MOTOR = 30000, KUOTA_MOBIL = 100000;
  var BENSIN = ['pertalite', 'pertamax', 'turbo'], SOLAR = ['solar', 'dexlite', 'dex'];
  var JENIS_TANKI = ['pertalite', 'pertamax', 'turbo', 'solar', 'dexlite', 'dex'];
  var RON_T = { pertalite: 90, pertamax: 92, turbo: 98 };
  var CN_T = { solar: 48, dexlite: 51, dex: 53 };

  function N() { return g.KK_NYATA || {}; }
  function motorModul() { return g.KK_MOTOR; }

  function daftar(S) { if (!S.tanki) S.tanki = []; return S.tanki; }
  function cari(S, id) { return daftar(S).filter(function (t) { return t.id === id; })[0] || null; }
  function batas(S) { return (S.rumah && S.rumah.jenis === 'rumah') ? BATAS_RUMAH : BATAS_HUNIAN; }
  function harga(kap) { return HARGA_TANKI[kap] || 0; }
  /* stok SPBU per jenis, diundi sekali per hari: normal / langka (antre) / habis (tombol nonaktif) */
  function stokHari(S) {
    var st = S.bbmStok;
    if (!st || st.hari !== S.hari) {
      var rp = Math.random(), rs = Math.random();
      st = S.bbmStok = { hari: S.hari };
      st.pertalite = rp < 0.04 ? 'habis' : rp < 0.16 ? 'langka' : 'normal';
      st.solar = rs < 0.05 ? 'habis' : rs < 0.85 ? 'langka' : 'normal'; /* biosolar langka ~80% hari */
      st.pertamax = Math.random() < 0.03 ? 'langka' : 'normal';
      st.turbo = Math.random() < 0.03 ? 'langka' : 'normal';
      st.dexlite = Math.random() < 0.03 ? 'langka' : 'normal';
      st.dex = Math.random() < 0.03 ? 'langka' : 'normal';
    }
    return st;
  }
  function stokJenis(S, jenis) { return stokHari(S)[jenis] || 'normal'; }
  /* warung darurat ikut naik harga kalau pertalite atau biosolar sedang langka/habis */
  function langka(S) { return stokJenis(S, 'pertalite') !== 'normal' || stokJenis(S, 'solar') !== 'normal'; }
  function warungHarga(S) { return langka(S) ? WARUNG_LANGKA : WARUNG_NORMAL; }
  function hargaJualWarung(S) { return Math.round(warungHarga(S) * 0.9 / 1000) * 1000; }
  function hargaSpbu(S, jenis) { return motorModul().hargaBbm(S, jenis); }
  function minPengecer(S, jenis) { return Math.ceil(hargaSpbu(S, jenis) * 1.1 / 100) * 100; }
  /* jatah per kunjungan hanya berlaku saat jenis itu langka (motor Rp30rb, mobil Rp100rb); stok normal isi sampai penuh */
  function kuotaSpbu(S, mobil, jenis) { return (jenis && stokJenis(S, jenis) === 'langka') ? (mobil ? KUOTA_MOBIL : KUOTA_MOTOR) : Infinity; }
  /* P105: waktu isi realistis = bayar 2 mnt + antre (normal 1-4 mnt, langka 15-30 mnt) + pompa ~12 L/mnt */
  function antreMenit(S, jenis, liter) {
    var lk = S && jenis && stokJenis(S, jenis) === 'langka';
    var antre = lk ? 12 + Math.floor(Math.random() * 14) : 1 + Math.floor(Math.random() * 3); /* P669: antrean realistis tanpa hang lama */
    return Math.min(lk ? 30 : 8, 1 + antre + Math.ceil((liter || 0) / 15));
  }
  function faktorKonsumsi(vehBbm, jenis) {
    if (!jenis || vehBbm === 'listrik') return 1;
    if (SOLAR.indexOf(vehBbm) >= 0) {
      var anjS = CN_T[vehBbm] ? vehBbm : 'solar';
      if (anjS === 'solar') {
        if (jenis === 'dexlite') return 1 / 0.90; /* hemat 10% konsumsi BBM diesel */
        if (jenis === 'dex') return 1 / 0.80;     /* hemat 20% konsumsi BBM diesel */
        return 1;
      }
      if (anjS === 'dexlite') {
        if (jenis === 'dex') return 1 / 0.85;     /* hemat 15% konsumsi BBM diesel */
        return 1;
      }
      return 1;
    }
    var anj = RON_T[vehBbm] ? vehBbm : 'pertalite';
    if (anj === 'pertalite') {
      if (jenis === 'pertamax') return 1 / 0.90; /* hemat 10% konsumsi BBM */
      if (jenis === 'turbo') return 1 / 0.80;    /* hemat 20% konsumsi BBM */
      return 1;
    }
    if (anj === 'pertamax') {
      if (jenis === 'turbo') return 1 / 0.85;    /* hemat 15% konsumsi BBM */
      return 1; /* pertamax normal; pertalite normal tapi servis 35% lebih cepat */
    }
    return 1; /* wajib turbo: konsumsi normal; di bawahnya servis 35% lebih cepat */
  }
  function infoEfekBbm(vehBbm, jenis) {
    if (!jenis || vehBbm === 'listrik') return '';
    if (SOLAR.indexOf(vehBbm) >= 0) {
      var anjS = CN_T[vehBbm] ? vehBbm : 'solar';
      if (CN_T[jenis] && CN_T[jenis] < CN_T[anjS]) return '⚠️ Servis 35% lebih cepat';
      if (anjS === 'solar') {
        if (jenis === 'dexlite') return 'Hemat BBM 10%';
        if (jenis === 'dex') return 'Hemat BBM 20%';
      } else if (anjS === 'dexlite' && jenis === 'dex') {
        return 'Hemat BBM 15%';
      }
      return 'Konsumsi normal';
    }
    var anj = RON_T[vehBbm] ? vehBbm : 'pertalite';
    if (RON_T[jenis] && RON_T[jenis] < RON_T[anj]) return '⚠️ Servis 35% lebih cepat';
    if (anj === 'pertalite') {
      if (jenis === 'pertamax') return 'Hemat BBM 10%';
      if (jenis === 'turbo') return 'Hemat BBM 20%';
    } else if (anj === 'pertamax' && jenis === 'turbo') {
      return 'Hemat BBM 15%';
    }
    return 'Konsumsi normal';
  }
  function ausServisBbm(m, km) {
    if (!m || !m.ngelitik || !(km > 0)) return;
    m.kmServis = (m.kmServis || 0) - km * 0.35;
  }

  /* baseKml/kmlDasar disimpan sekali; konsumsi (kml) mengikuti upgrade efisiensi + jenis BBM terhadap anjuran */
  function catatKml(m, jenis) {
    if (!m || !m.kml) return;
    if (!m.kmlDasar) m.kmlDasar = m.baseKml || m.kml;
    var base = m.baseKml || m.kmlDasar || m.kml;
    var upgF = 1 + (((m.upg && m.upg.efisiensi) || 0) * 0.12);
    var jenisAkt = jenis || m.bbmJenisAktif || m.bbm;
    var f = faktorKonsumsi(m.bbm || 'pertalite', jenisAkt);
    m.kml = Math.round(base * upgF * f * 100) / 100;
    m.bbmJenisAktif = jenisAkt;
    if (m.bbm !== 'listrik') {
      if (SOLAR.indexOf(m.bbm) >= 0 && CN_T[jenisAkt] && CN_T[m.bbm]) m.ngelitik = CN_T[jenisAkt] < CN_T[m.bbm];
      else if (RON_T[jenisAkt] && RON_T[m.bbm]) m.ngelitik = RON_T[jenisAkt] < RON_T[m.bbm];
      else m.ngelitik = false;
    }
  }


  function bayar(S, jml, ket, opsi) {
    return g.KK_UANG.bayarPilihan(S, jml, ket, S._metodeBayar || 'dompet', opsi) === true;
  }

  function beli(S, kap) {
    var list = daftar(S);
    if (list.length >= batas(S)) return { ok: false, teks: 'Batas tanki sudah tercapai (maks ' + batas(S) + ' tanki).' };
    if (!harga(kap)) return { ok: false, teks: 'Ukuran tanki tidak tersedia.' };
    if (!bayar(S, harga(kap), 'Beli tanki BBM ' + kap + ' L')) return { ok: false, teks: 'Pembayaran tidak berhasil.' };
    var id = (S.tankiId || 1); S.tankiId = id + 1;
    list.push({ id: id, kap: kap, isi: 0, jenis: null });
    return { ok: true, teks: 'Tanki ' + kap + ' L terpasang di rumah.' };
  }

  function upgrade(S, id, kapBaru) {
    var t = cari(S, id);
    if (!t) return { ok: false, teks: 'Tanki tidak ditemukan.' };
    if (kapBaru <= t.kap || !harga(kapBaru)) return { ok: false, teks: 'Pilih ukuran yang lebih besar.' };
    var selisih = harga(kapBaru) - harga(t.kap);
    if (!bayar(S, selisih, 'Upgrade tanki ' + t.kap + ' L ke ' + kapBaru + ' L')) return { ok: false, teks: 'Pembayaran tidak berhasil.' };
    t.kap = kapBaru;
    return { ok: true, teks: 'Tanki di-upgrade ke ' + kapBaru + ' L.' };
  }

  /* beli BBM dari agen ke tanki: harga SPBU, tanpa antre dan tanpa jatah */
  /* jenis di tanki dipakai kendaraan: diesel hanya solar-family; bensin ke bensin (mesin ngelitik jika RON lebih rendah) */
  function kompatibel(vehBbm, tJenis) {
    if (SOLAR.indexOf(vehBbm) >= 0) return SOLAR.indexOf(tJenis) >= 0;
    return BENSIN.indexOf(tJenis) >= 0;
  }
  function isiAgen(S, id, jenis, liter) {
    var t = cari(S, id);
    if (!t) return { ok: false, teks: 'Tanki tidak ditemukan.' };
    if (stokJenis(S, jenis) === 'habis') return { ok: false, teks: N().bbm.nama[jenis] + ' belum ada stok di agen hari ini.' };
    if (t.jenis && t.isi > 0 && t.jenis !== jenis) return { ok: false, teks: 'Tanki berisi ' + N().bbm.nama[t.jenis] + '. Kosongkan dulu sebelum diisi ' + N().bbm.nama[jenis] + '.' };
    var ruang = Math.floor((t.kap - t.isi) * 10) / 10;
    liter = Math.min(+liter || 0, ruang);
    if (liter < 1) return { ok: false, teks: 'Tanki sudah penuh.' };
    var biaya = Math.round(liter * hargaSpbu(S, jenis) / 100) * 100;
    if (!bayar(S, biaya, 'Beli BBM agen ' + liter + ' L')) return { ok: false, teks: 'Pembayaran tidak berhasil.' };
    t.isi = Math.round((t.isi + liter) * 10) / 10; t.jenis = jenis;
    return { ok: true, teks: 'Tanki diisi ' + liter + ' L ' + N().bbm.nama[jenis] + '.' };
  }

  /* isi kendaraan dari tanki; jenis harus sama dengan kebutuhan kendaraan, tanpa biaya tambahan */
  function isiKendaraan(S, id, mobil) {
    var t = cari(S, id);
    if (!t || !t.isi) return { ok: false, teks: 'Tanki kosong.' };
    var k = mobil ? S.mobil : S.motor;
    if (!k) return { ok: false, teks: 'Belum punya kendaraan.' };
    if (!kompatibel(k.bbm, t.jenis)) return { ok: false, teks: (mobil ? 'Mobil ' : 'Motor ') + N().bbm.nama[k.bbm] + ' tidak cocok dengan tanki yang berisi ' + N().bbm.nama[t.jenis] + '.' };
    var tangki = k.tangki || (mobil ? 40 : 4);
    var kosong = mobil ? (1 - (Number(k.isi) || 0)) * tangki : tangki - (Number(k.isi) || 0);
    kosong = Math.max(0, Math.round(kosong * 10) / 10);
    if (kosong < 0.2) return { ok: false, teks: 'Tangki kendaraan sudah penuh.' };
    var liter = Math.min(t.isi, kosong);
    if (mobil) k.isi = Math.min(1, (Number(k.isi) || 0) + liter / tangki);
    else k.isi = Math.min(tangki, (Number(k.isi) || 0) + liter);
    var jenisIsi = t.jenis;
    t.isi = Math.round((t.isi - liter) * 10) / 10;
    if (t.isi < 0.1) { t.isi = 0; t.jenis = null; }
    catatKml(k, jenisIsi);
    if (SOLAR.indexOf(k.bbm) < 0) k.ngelitik = RON_T[jenisIsi] < RON_T[k.bbm];
    return { ok: true, liter: liter, teks: 'Mengisi ' + liter.toFixed(1).replace('.', ',') + ' L ' + N().bbm.nama[k.bbm] + ' dari tanki rumah.' };
  }

  function jualWarung(S, id, liter) {
    var t = cari(S, id);
    if (!t || !t.isi) return { ok: false, teks: 'Tanki kosong.' };
    liter = Math.min(+liter || 0, t.isi);
    if (liter < 1) return { ok: false, teks: 'Jumlah tidak valid.' };
    var hasil = hargaJualWarung(S) * liter;
    S.uang.dompet = (S.uang.dompet || 0) + hasil;
    t.isi = Math.round((t.isi - liter) * 10) / 10;
    if (t.isi < 0.1) { t.isi = 0; t.jenis = null; }
    return { ok: true, teks: 'Warung membeli ' + liter + ' L seharga ' + hasil.toLocaleString('id-ID') + ' (tunai).' };
  }

  function jualPengecer(S, id, liter, persen) {
    var t = cari(S, id);
    if (!t || !t.isi || !t.jenis) return { ok: false, teks: 'Tanki kosong.' };
    liter = Math.min(+liter || 0, t.isi);
    if (liter < 1) return { ok: false, teks: 'Jumlah tidak valid.' };
    var hargaL = Math.max(minPengecer(S, t.jenis), Math.ceil(hargaSpbu(S, t.jenis) * (persen || 110) / 100 / 100) * 100);
    var hasil = hargaL * liter;
    S.uang.dompet = (S.uang.dompet || 0) + hasil;
    t.isi = Math.round((t.isi - liter) * 10) / 10;
    if (t.isi < 0.1) { t.isi = 0; t.jenis = null; }
    return { ok: true, teks: 'Pengecer membeli ' + liter + ' L × ' + hargaL.toLocaleString('id-ID') + ' (tunai).' };
  }

  /* warung darurat: beli langsung ke kendaraan saat tidak ada SPBU di jalan */
  function belWarung(S, mobil, liter) {
    var k = mobil ? S.mobil : S.motor;
    if (!k) return { ok: false, teks: 'Belum punya kendaraan.' };
    var tangki = k.tangki || (mobil ? 40 : 4);
    var kosong = mobil ? (1 - (Number(k.isi) || 0)) * tangki : tangki - (Number(k.isi) || 0);
    liter = Math.min(+liter || 0, Math.max(0, Math.round(kosong * 10) / 10));
    if (liter < 1) return { ok: false, teks: 'Tangki sudah penuh.' };
    var biaya = warungHarga(S) * liter;
    if (!bayar(S, biaya, 'Beli BBM warung ' + liter + ' L')) return { ok: false, teks: 'Pembayaran tidak berhasil.' };
    if (mobil) k.isi = Math.min(1, (Number(k.isi) || 0) + liter / tangki);
    else k.isi = Math.min(tangki, (Number(k.isi) || 0) + liter);
    catatKml(k, k.bbm);
    return { ok: true, teks: 'Beli ' + liter + ' L di warung seharga ' + biaya.toLocaleString('id-ID') + '.' };
  }

  g.KK_TANKI = {
    KAP: KAP, harga: harga, batas: batas, daftar: daftar, cari: cari,
    warungHarga: warungHarga, hargaJualWarung: hargaJualWarung, minPengecer: minPengecer,
    kuotaSpbu: kuotaSpbu, antreMenit: antreMenit, catatKml: catatKml, langka: langka, stokJenis: stokJenis,
    faktorKonsumsi: faktorKonsumsi, infoEfekBbm: infoEfekBbm, ausServisBbm: ausServisBbm,
    kompatibel: kompatibel, JENIS_TANKI: JENIS_TANKI, SOLAR: SOLAR,
    beli: beli, upgrade: upgrade, isiAgen: isiAgen, isiKendaraan: isiKendaraan,
    jualWarung: jualWarung, jualPengecer: jualPengecer, belWarung: belWarung
  };
})(window);
