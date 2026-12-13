/* afrikaselatan.js — Peta Wilayah Republik Afrika Selatan LENGKAP 9 Provinsi (Gauteng, Limpopo, Mpumalanga, KwaZulu-Natal, Western Cape, Eastern Cape, Free State, North West & Northern Cape). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var P_UT = 'Gauteng, Limpopo & Mpumalanga (Pretoria–Johannesburg–Polokwane–Kruger ↔ Zimbabwe/Mozambik/Eswatini)';
  var ZA_UT = {
    za_pretoria: bangun(P_UT, 'Pretoria (Ibu Kota Eksekutif) & Johannesburg (Gauteng)', [
      ['za_pry_kota', 'Pretoria (Tshwane), Johannesburg (Sandton–Soweto), Midrand & O.R. Tambo', -25.7479, 28.2293, 'kota', 'Pretoria Pusat (Union Buildings)|Hatfield|Centurion|Midrand|Sandton (Johannesburg CBD)|Rosebank|Soweto (Vilakazi Street)|Bandara O.R. Tambo|Benoni|Vereeniging']
    ]),
    za_polokwane: bangun(P_UT, 'Polokwane (Limpopo), Musina (↔ Zimbabwe) & Mbombela–Kruger (Mpumalanga ↔ Mozambik/Eswatini)', [
      ['za_ptg_kota', 'Polokwane, Musina (Beitbridge ↔ Zimbabwe), Mbombela & Taman Nasional Kruger', -23.9045, 29.4689, 'mulus', 'Polokwane|Mokopane|Tzaneen|Musina|Beitbridge Border (↔ Zimbabwe)|Mbombela (Nelspruit)|Taman Nasional Kruger|Blyde River Canyon|Komatipoort / Lebombo (↔ Maputo Mozambik)|Oshoek Border (↔ Eswatini)']
    ])
  };

  var P_PES = 'Pesisir Samudra Hindia & Atlantik (Cape Town–Garden Route–Gqeberha–Durban)';
  var ZA_PES = {
    za_durban: bangun(P_PES, 'Durban (eThekwini), Pietermaritzburg & Drakensberg (KwaZulu-Natal ↔ Eswatini/Lesotho)', [
      ['za_dur_kota', 'Durban (Golden Mile & Pelabuhan), Umhlanga, Pietermaritzburg, Richards Bay & Drakensberg', -29.8587, 31.0218, 'pesisir', 'Durban Golden Mile|Pelabuhan Durban|Umhlanga Rocks|Pietermaritzburg|Richards Bay|St Lucia (iSimangaliso UNESCO)|Pegunungan Drakensberg (uKhahlamba)|Golela Border (↔ Lavumisa Eswatini)|Underberg & Sani Pass (↔ Lesotho)']
    ]),
    za_capetown: bangun(P_PES, 'Cape Town (Ibu Kota Legislatif), Stellenbosch, Garden Route & Gqeberha (Western & Eastern Cape ↔ Namibia)', [
      ['za_cpt_kota', 'Cape Town (Table Mountain–V&A Waterfront), Stellenbosch, Knysna, Gqeberha & Vioolsdrif', -33.9249, 18.4241, 'pesisir', 'Cape Town City Bowl|V&A Waterfront|Table Mountain|Tanjung Harapan (Cape of Good Hope)|Stellenbosch|Franschhoek|George|Knysna (Garden Route)|Gqeberha (Port Elizabeth)|East London|Springbok|Vioolsdrif Border (↔ Noordoewer Namibia)']
    ])
  };

  var P_PED = 'Dataran Tinggi Karoo & Pedalaman (Free State–Northern Cape–North West ↔ Lesotho/Botswana/Namibia)';
  var ZA_PED = {
    za_bloemfontein: bangun(P_PED, 'Bloemfontein (Ibu Kota Yudisial), Kimberley, Upington & Mahikeng (↔ Lesotho/Botswana/Namibia)', [
      ['za_bfn_kota', 'Bloemfontein, Maseru Bridge, Kimberley, Upington & Mahikeng–Rustenburg', -29.0852, 26.1596, 'mulus', 'Bloemfontein (Free State)|Welkom|Maseru Bridge (↔ Lesotho)|Ficksburg (↔ Maputsoe Lesotho)|Kimberley (Big Hole)|Upington (Augrabies Falls)|Nakop Border (↔ Ariamsvlei Namibia)|Mahikeng|Rustenburg (Sun City)|Kopfontein / Ramatlabama (↔ Gaborone Botswana)']
    ])
  };

  var PENDUDUK_ZA = { za_pretoria: 16200000, za_polokwane: 11200000, za_durban: 12400000, za_capetown: 14600000, za_bloemfontein: 8600000 };
  var IBADAH_ZA = {
    za_pry_kota: ['Nizamiye Mosque Midrand', 'St. George\'s Cathedral', 'Houghton Mosque Johannesburg'],
    za_cpt_kota: ['Auwal Mosque Bo-Kaap (Masjid Tertua Afrika Selatan)', 'St. George\'s Cathedral Cape Town'],
    za_dur_kota: ['Juma Masjid Grey Street Durban', 'Emmanuel Cathedral Durban']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ZA, { luarNegeri: true, negara: 'za', penduduk: PENDUDUK_ZA }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('za_utara', P_UT, ZA_UT);
  daftar('za_pesisir', P_PES, ZA_PES);
  daftar('za_pedalaman', P_PED, ZA_PED);
})(typeof window !== 'undefined' ? window : this);
