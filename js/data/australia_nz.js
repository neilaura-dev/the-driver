/* australia_nz.js — Peta Wilayah Australia (8 koridor seluruh negara bagian & teritori) & Selandia Baru (4 koridor Pulau Utara & Selatan). */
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

  /* ===================== AUSTRALIA (AU) ===================== */
  var P_AU_NSW = 'New South Wales & ACT (Sydney–Canberra–Blue Mountains)';
  var AU_NSW = {
    au_sydney: bangun(P_AU_NSW, 'Sydney, Canberra (Ibu Kota), Newcastle & Wollongong', [
      ['au_syd_kota', 'Sydney CBD, Bondi, Parramatta, Canberra & Blue Mountains', -33.8688, 151.2093, 'pesisir', 'Sydney Opera House & Harbour Bridge|Circular Quay & Darling Harbour|Bondi Beach|Parramatta|Blue Mountains (Three Sisters)|Parliament House Canberra|Newcastle|Wollongong|Byron Bay']
    ])
  };
  var P_AU_VIC = 'Victoria (Melbourne–Great Ocean Road–Geelong)';
  var AU_VIC = {
    au_melbourne: bangun(P_AU_VIC, 'Melbourne, Geelong, Great Ocean Road & Ballarat', [
      ['au_mel_kota', 'Melbourne CBD, St Kilda, Geelong & Twelve Apostles', -37.8136, 144.9631, 'kota', 'Flinders Street & Federation Square|Southbank & Docklands|St Kilda Beach|Port of Melbourne (Feri ↔ Tasmania)|Geelong|Great Ocean Road & Twelve Apostles|Phillip Island|Ballarat|Bendigo']
    ])
  };
  var P_AU_QLD = 'Queensland (Brisbane–Gold Coast–Cairns Great Barrier Reef)';
  var AU_QLD = {
    au_brisbane: bangun(P_AU_QLD, 'Brisbane, Gold Coast, Sunshine Coast, Townsville & Cairns', [
      ['au_bne_kota', 'Brisbane CBD, Surfers Paradise, Cairns & Great Barrier Reef', -27.4705, 153.0260, 'pesisir', 'South Bank Brisbane|Story Bridge & Fortitude Valley|Gold Coast & Surfers Paradise|Sunshine Coast & Noosa|Whitsunday Islands|Townsville|Cairns Esplanade|Great Barrier Reef Marine Park|Port Douglas']
    ])
  };
  var P_AU_SA = 'Australia Selatan (Adelaide–Barossa–Kangaroo Island)';
  var AU_SA = {
    au_adelaide: bangun(P_AU_SA, 'Adelaide, Barossa Valley, Kangaroo Island & Port Augusta', [
      ['au_adl_kota', 'Adelaide CBD, Glenelg, Barossa Valley & Port Augusta', -34.9285, 138.6007, 'pesisir', 'Rundle Mall & Adelaide Oval|Glenelg Beach|Adelaide Hills (Hahndorf)|Barossa Valley|Kangaroo Island|Port Augusta (Persimpangan Outback)|Mount Gambier|Port Lincoln|Coober Pedy South']
    ])
  };
  var P_AU_WA = 'Australia Barat (Perth–Fremantle–Margaret River–Broome)';
  var AU_WA = {
    au_perth: bangun(P_AU_WA, 'Perth, Fremantle, Margaret River, Kalgoorlie & Broome', [
      ['au_per_kota', 'Perth CBD, Fremantle Port, Rottnest Island & Broome', -31.9505, 115.8605, 'pesisir', 'Elizabeth Quay & Kings Park Perth|Pelabuhan Fremantle (↔ Samudera Hindia)|Rottnest Island|Cottesloe Beach|Margaret River|Albany|Kalgoorlie (Tambang Emas)|Geraldton & Pinnacles|Broome (Cable Beach)']
    ])
  };
  var P_AU_NT = 'Northern Territory (Darwin–Kakadu–Alice Springs–Uluru)';
  var AU_NT = {
    au_darwin: bangun(P_AU_NT, 'Darwin, Kakadu National Park & Katherine (↔ Indonesia/Timor-Leste)', [
      ['au_drw_kota', 'Darwin Harbour, Mindil Beach, Kakadu & Katherine', -12.4634, 130.8456, 'pesisir', 'Darwin Waterfront & Pelabuhan Darwin (↔ Kupang/Dili)|Mindil Beach Sunset Market|Litchfield National Park|Taman Nasional Kakadu UNESCO|Jabiru|Katherine Gorge (Nitmiluk)|Tiwi Islands|Tennant Creek|Kununurra (Kimberley)']
    ]),
    au_alicesprings: bangun(P_AU_NT, 'Alice Springs, Uluru (Ayers Rock) & Red Centre Outback', [
      ['au_asp_kota', 'Alice Springs, Uluru-Kata Tjuta & Coober Pedy', -23.6980, 133.8807, 'mulus', 'Alice Springs Town Centre|MacDonnell Ranges|Uluru (Ayers Rock) UNESCO|Kata Tjuta (The Olgas)|Kings Canyon|Stuart Highway (Outback)|Coober Pedy (Kota Bawah Tanah)|Yulara Resort|Devils Marbles']
    ])
  };
  var P_AU_TAS = 'Tasmania (Hobart–Launceston–Cradle Mountain)';
  var AU_TAS = {
    au_hobart: bangun(P_AU_TAS, 'Hobart, Devonport (↔ Feri Melbourne), Launceston & Cradle Mountain', [
      ['au_hba_kota', 'Hobart Waterfront, Mount Wellington, Devonport & Launceston', -42.8821, 147.3272, 'pesisir', 'Salamanca Place & Hobart Waterfront|MONA Museum|Mount Wellington (Kunanyi)|Port Arthur Historic Site|Freycinet & Wineglass Bay|Launceston & Cataract Gorge|Devonport (Terminal Feri Spirit of Tasmania)|Cradle Mountain UNESCO|Strahan']
    ])
  };
  var PENDUDUK_AU = { au_sydney: 8800000, au_melbourne: 6800000, au_brisbane: 5400000, au_adelaide: 1850000, au_perth: 2900000, au_darwin: 255000, au_alicesprings: 68000, au_hobart: 575000 };
  var IBADAH_AU = {
    au_sydney: ['Lakemba Mosque (Masjid Imam Ali bin Abi Thalib)', 'St Mary\'s Cathedral Sydney'],
    au_melbourne: ['Preston Mosque Melbourne', 'St Patrick\'s Cathedral Melbourne'],
    au_perth: ['Perth Mosque (1905)', 'St Mary\'s Cathedral Perth'],
    au_darwin: ['Darwin Islamic Centre', 'St Mary\'s Star of the Sea Cathedral']
  };

  /* ===================== SELANDIA BARU (NZ) ===================== */
  var P_NZ_N = 'Pulau Utara Selandia Baru (Auckland–Rotorua–Wellington)';
  var NZ_N = {
    nz_auckland: bangun(P_NZ_N, 'Auckland, Bay of Islands, Hamilton, Rotorua & Hobbiton', [
      ['nz_akl_kota', 'Auckland CBD, Sky Tower, Waitemata Harbour & Rotorua', -36.8485, 174.7633, 'pesisir', 'Sky Tower & Viaduct Harbour Auckland|Waiheke Island|Mount Eden|Bay of Islands & Cape Reinga|Hamilton|Matamata (Hobbiton Movie Set)|Tauranga & Mount Maunganui|Rotorua (Geotermal & Budaya Māori)|Waitomo Glowworm Caves']
    ]),
    nz_wellington: bangun(P_NZ_N, 'Wellington (Ibu Kota), Danau Taupō, Tongariro & Napier', [
      ['nz_wlg_kota', 'Wellington Waterfront, Te Papa, Taupō & Terminal Feri Selat Cook', -41.2865, 174.7762, 'pesisir', 'Lambton Quay & Beehive Parliament|Museum Te Papa Tongarewa|Mount Victoria Lookout|Terminal Feri Interislander (↔ Pulau Selatan)|Danau Taupō|Taman Nasional Tongariro|Napier (Art Deco City)|New Plymouth (Gunung Taranaki)|Palmerston North']
    ])
  };
  var P_NZ_S = 'Pulau Selatan Selandia Baru (Christchurch–Mount Cook–Queenstown)';
  var NZ_S = {
    nz_christchurch: bangun(P_NZ_S, 'Christchurch, Picton, Kaikōura, Tekapo & Aoraki Mount Cook', [
      ['nz_chc_kota', 'Christchurch Garden City, Picton (↔ Feri), Kaikōura & Mount Cook', -43.5321, 172.6362, 'gunung', 'Christchurch Botanic Gardens & Cathedral Square|Lyttelton Port (↔ Ekspedisi Antartika)|Picton (Pelabuhan Feri ↔ Wellington)|Nelson & Abel Tasman NP|Kaikōura (Wisata Paus)|Danau Tekapo|Aoraki / Mount Cook National Park|Franz Josef & Fox Glacier|Greymouth']
    ]),
    nz_queenstown: bangun(P_NZ_S, 'Queenstown, Milford Sound, Wānaka, Dunedin & Invercargill', [
      ['nz_zqn_kota', 'Queenstown, Danau Wakatipu, Fiordland Milford Sound & Dunedin', -45.0312, 168.6626, 'gunung', 'Queenstown Bay & Skyline Gondola|Arrowtown|Danau Wānaka|Te Anau|Milford Sound (Fiordland UNESCO)|Dunedin & Semenanjung Otago|Oamaru|Invercargill & Bluff|Pulau Stewart (Rakiura)']
    ])
  };
  var PENDUDUK_NZ = { nz_auckland: 2450000, nz_wellington: 1450000, nz_christchurch: 820000, nz_queenstown: 480000 };
  var IBADAH_NZ = {
    nz_auckland: ['Ponsonby Mosque Auckland', 'Holy Trinity Cathedral Auckland'],
    nz_christchurch: ['Al Noor Mosque Christchurch', 'Christchurch Transitional Cathedral']
  };

  function daftar(id, nama, data, neg, pend, ib) {
    var a = [id, nama, data, null, ib || {}, { luarNegeri: true, negara: neg, penduduk: pend || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('au_nsw', P_AU_NSW, AU_NSW, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_vic', P_AU_VIC, AU_VIC, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_qld', P_AU_QLD, AU_QLD, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_sa', P_AU_SA, AU_SA, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_wa', P_AU_WA, AU_WA, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_nt', P_AU_NT, AU_NT, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_tas', P_AU_TAS, AU_TAS, 'au', PENDUDUK_AU, IBADAH_AU);

  daftar('nz_utara', P_NZ_N, NZ_N, 'nz', PENDUDUK_NZ, IBADAH_NZ);
  daftar('nz_selatan', P_NZ_S, NZ_S, 'nz', PENDUDUK_NZ, IBADAH_NZ);
})(typeof window !== 'undefined' ? window : this);
