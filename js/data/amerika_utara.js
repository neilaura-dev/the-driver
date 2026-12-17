/* amerika_utara.js — Peta Wilayah Benua Amerika Utara LENGKAP (Amerika Serikat 11 koridor, Kanada 6 koridor, Meksiko 6 koridor). */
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

  /* ===================== AMERIKA SERIKAT (US) ===================== */
  var P_US_NE = 'Pantai Timur & New England (New York–Boston–Philadelphia–Washington D.C.)';
  var US_NE = {
    us_newyork: bangun(P_US_NE, 'New York City, New Jersey, Philadelphia & Boston', [
      ['us_nyc_kota', 'Manhattan, Brooklyn, Queens, Newark, Philadelphia & Boston', 40.7128, -74.0060, 'kota', 'Times Square (Manhattan)|Wall Street & Lower Manhattan|Central Park|Brooklyn Bridge & DUMBO|Queens & Bandara JFK|Newark (New Jersey)|Philadelphia (Liberty Bell)|Boston (Harvard & MIT)|Buffalo & Niagara Falls (↔ Kanada)']
    ]),
    us_washington: bangun(P_US_NE, 'Washington D.C., Baltimore, Virginia & Atlanta (Pantai Timur Selatan)', [
      ['us_wdc_kota', 'Washington D.C., Arlington, Baltimore, Charlotte & Atlanta', 38.9072, -77.0369, 'kota', 'National Mall & Capitol Hill|White House & Georgetown|Arlington (Virginia)|Baltimore Inner Harbor|Richmond|Raleigh & Charlotte (North Carolina)|Atlanta Downtown|Bandara Hartsfield-Jackson Atlanta|Savannah']
    ])
  };
  var P_US_SE = 'Florida & Pesisir Teluk (Miami–Orlando–Tampa–Key West)';
  var US_SE = {
    us_miami: bangun(P_US_SE, 'Miami, Orlando, Tampa & Florida Keys', [
      ['us_mia_kota', 'Miami (South Beach & Brickell), Orlando, Tampa & Key West', 25.7617, -80.1918, 'pesisir', 'Miami Beach & Ocean Drive|Brickell & Downtown Miami|Pelabuhan Miami (↔ Bahama/Karibia)|Everglades National Park|Key West (Overseas Highway)|Orlando (Theme Parks)|Cape Canaveral (Kennedy Space Center)|Tampa Bay|Jacksonville']
    ])
  };
  var P_US_MW = 'Midwest & Great Lakes (Chicago–Detroit–Minneapolis–St. Louis)';
  var US_MW = {
    us_chicago: bangun(P_US_MW, 'Chicago, Detroit, Minneapolis & St. Louis', [
      ['us_chi_kota', 'Chicago Loop, Detroit (↔ Windsor Kanada), Milwaukee & Minneapolis', 41.8781, -87.6298, 'kota', 'Chicago Loop & Millennium Park|Willis Tower & Navy Pier|Bandara O\'Hare Chicago|Milwaukee|Detroit Downtown & Ambassador Bridge (↔ Kanada)|Cleveland|Indianapolis|Minneapolis–Saint Paul|St. Louis (Gateway Arch)']
    ])
  };
  var P_US_TX = 'Texas & South Central (Dallas–Houston–Austin–El Paso ↔ Meksiko)';
  var US_TX = {
    us_dallas: bangun(P_US_TX, 'Dallas–Fort Worth, Houston, Austin, San Antonio & Laredo (↔ Meksiko)', [
      ['us_dfw_kota', 'Dallas, Houston, Austin, San Antonio, Laredo & El Paso', 32.7767, -96.7970, 'mulus', 'Downtown Dallas & Fort Worth|Bandara DFW|Houston Downtown & NASA Johnson Space Center|Austin (Silicon Hills)|San Antonio (The Alamo)|New Orleans (French Quarter)|Laredo Border (↔ Nuevo Laredo Meksiko)|El Paso Border (↔ Ciudad Juárez Meksiko)']
    ])
  };
  var P_US_MT = 'Pegunungan Rocky & Gurun Barat Daya (Denver–Las Vegas–Phoenix–Grand Canyon)';
  var US_MT = {
    us_denver: bangun(P_US_MT, 'Denver, Salt Lake City, Las Vegas, Grand Canyon & Phoenix', [
      ['us_den_kota', 'Denver, Aspen Rockies, Salt Lake City, Las Vegas & Phoenix', 39.7392, -104.9903, 'gunung', 'Denver Downtown|Rocky Mountain & Aspen|Salt Lake City (Utah)|Yellowstone & Grand Teton|Las Vegas Strip (Nevada)|Hoover Dam|Grand Canyon (Arizona)|Phoenix & Scottsdale|Albuquerque (Route 66)']
    ])
  };
  var P_US_CA = 'California & Pantai Barat (Los Angeles–San Diego–San Francisco–Silicon Valley)';
  var US_CA = {
    us_losangeles: bangun(P_US_CA, 'Los Angeles, Hollywood, Santa Monica & San Diego (↔ Tijuana Meksiko)', [
      ['us_lax_kota', 'Los Angeles, Hollywood, Beverly Hills, Anaheim & San Diego', 34.0522, -118.2437, 'kota', 'Downtown Los Angeles|Hollywood & Griffith Observatory|Beverly Hills & Rodeo Drive|Santa Monica Pier & Venice Beach|Bandara LAX & Long Beach|Anaheim & Orange County|Palm Springs|San Diego Downtown|San Ysidro Border (↔ Tijuana Meksiko)']
    ]),
    us_sanfrancisco: bangun(P_US_CA, 'San Francisco, Silicon Valley, Sacramento & Yosemite', [
      ['us_sfo_kota', 'San Francisco (Golden Gate), San Jose, Palo Alto, Oakland & Yosemite', 37.7749, -122.4194, 'pesisir', 'Golden Gate Bridge & Fisherman\'s Wharf|Downtown San Francisco|Oakland & Berkeley|Palo Alto & Mountain View (Silicon Valley)|San Jose|Napa Valley|Sacramento|Taman Nasional Yosemite|Big Sur (Pacific Coast Highway)']
    ])
  };
  var P_US_NW = 'Pacific Northwest, Alaska & Hawaii (Seattle–Portland–Anchorage–Honolulu)';
  var US_NW = {
    us_seattle: bangun(P_US_NW, 'Seattle, Bellevue, Portland & Blaine (↔ Vancouver Kanada)', [
      ['us_sea_kota', 'Seattle (Space Needle), Bellevue, Tacoma, Portland & Blaine', 47.6062, -122.3321, 'pesisir', 'Seattle Downtown & Space Needle|Pike Place Market|Bellevue & Redmond|Bandara Sea-Tac|Mount Rainier|Portland (Oregon)|Bellingham|Blaine / Peace Arch Border (↔ Vancouver Kanada)']
    ]),
    us_alaska: bangun(P_US_NW, 'Anchorage, Fairbanks, Denali & Juneau (Alaska ↔ Yukon Kanada)', [
      ['us_anc_kota', 'Anchorage, Fairbanks, Taman Nasional Denali & Tok (Alaska Highway)', 61.2181, -149.9003, 'gunung', 'Anchorage Downtown|Bandara Ted Stevens Anchorage|Taman Nasional Denali|Fairbanks (Aurora Borealis)|Seward & Kenai Fjords|Juneau|Tok & Alcan Border (↔ Beaver Creek Yukon Kanada)']
    ]),
    us_hawaii: bangun(P_US_NW, 'Honolulu (Oahu), Maui, Big Island & Kauai (Kepulauan Hawaii)', [
      ['us_hnl_kota', 'Honolulu (Waikiki & Pearl Harbor), Maui, Hilo & Kauai', 21.3069, -157.8583, 'pesisir', 'Waikiki Beach & Diamond Head|Downtown Honolulu|Pearl Harbor|North Shore Oahu|Kahului & Lahaina (Maui)|Haleakalā|Kailua-Kona & Gunung Kīlauea (Big Island)|Lihue (Kauai)', 1]
    ])
  };
  var PENDUDUK_US = {
    us_newyork: 36500000, us_washington: 28400000, us_miami: 22600000, us_chicago: 29800000,
    us_dallas: 34200000, us_denver: 18500000, us_losangeles: 23800000, us_sanfrancisco: 15600000,
    us_seattle: 12100000, us_alaska: 740000, us_hawaii: 1450000
  };
  var IBADAH_US = {
    us_nyc_kota: ['Islamic Cultural Center of New York', 'St. Patrick\'s Cathedral NYC', 'Masjid Malcolm Shabazz'],
    us_wdc_kota: ['Islamic Center of Washington D.C.', 'Washington National Cathedral'],
    us_chi_kota: ['Mosque Foundation Bridgeview', 'Islamic Center of America (Dearborn)'],
    us_lax_kota: ['Islamic Center of Southern California', 'Cathedral of Our Lady of the Angels'],
    us_dfw_kota: ['East Plano Islamic Center (EPIC)', 'Islamic Society of Greater Houston']
  };

  /* ===================== KANADA (CA) ===================== */
  var P_CA_E = 'Kanada Timur (Ontario–Quebec–Atlantik: Toronto–Ottawa–Montreal–Halifax)';
  var CA_E = {
    ca_toronto: bangun(P_CA_E, 'Toronto, Ottawa, Mississauga & Niagara Falls (Ontario ↔ AS)', [
      ['ca_yyz_kota', 'Toronto (CN Tower), Ottawa (Ibu Kota), Niagara Falls & Windsor', 43.6532, -79.3832, 'kota', 'Downtown Toronto & CN Tower|Mississauga & Bandara Pearson|Scarborough|Niagara Falls & Rainbow Bridge (↔ Buffalo AS)|Hamilton|London Ontario|Windsor (↔ Detroit AS)|Ottawa (Parliament Hill)']
    ]),
    ca_montreal: bangun(P_CA_E, 'Montreal, Quebec City & Halifax (Quebec–Atlantik)', [
      ['ca_yul_kota', 'Montreal, Quebec City, Fredericton & Halifax', 45.5017, -73.5673, 'kota', 'Old Montreal & Mount Royal|Downtown Montreal|Laval|Quebec City (Château Frontenac)|Mont-Tremblant|Saint-Bernard-de-Lacolle (↔ New York AS)|Moncton|Halifax Harbour (Nova Scotia)|St. John\'s (Newfoundland)']
    ])
  };
  var P_CA_W = 'Kanada Barat & Utara (Prairie–Rocky Mountains–Vancouver–Yukon)';
  var CA_W = {
    ca_winnipeg: bangun(P_CA_W, 'Winnipeg, Regina & Saskatoon (Manitoba & Saskatchewan)', [
      ['ca_ywg_kota', 'Winnipeg, Brandon, Regina & Saskatoon (Trans-Canada Highway)', 49.8951, -97.1384, 'mulus', 'Winnipeg Downtown & The Forks|Emerson Border (↔ Minnesota AS)|Brandon|Regina (Saskatchewan)|Moose Jaw|Saskatoon|Thunder Bay']
    ]),
    ca_calgary: bangun(P_CA_W, 'Calgary, Banff Rockies, Jasper & Edmonton (Alberta)', [
      ['ca_yyc_kota', 'Calgary, Banff, Lake Louise, Jasper & Edmonton', 51.0447, -114.0719, 'gunung', 'Calgary Downtown & Calgary Tower|Canmore|Banff National Park|Lake Louise & Moraine Lake|Icefields Parkway & Jasper|Edmonton (West Edmonton Mall)|Coutts Border (↔ Montana AS)']
    ]),
    ca_vancouver: bangun(P_CA_W, 'Vancouver, Victoria, Whistler & Kelowna (British Columbia ↔ Seattle)', [
      ['ca_yvr_kota', 'Vancouver, Surrey, Victoria, Whistler & Peace Arch (↔ Seattle AS)', 49.2827, -123.1207, 'pesisir', 'Downtown Vancouver & Stanley Park|Richmond & Bandara YVR|Burnaby & Surrey|Whistler Blackcomb|Kelowna (Okanagan Valley)|Victoria (Vancouver Island)|Peace Arch Border (↔ Blaine/Seattle AS)']
    ]),
    ca_yukon: bangun(P_CA_W, 'Whitehorse, Dawson City & Yellowknife (Yukon & Northwest Territories ↔ Alaska)', [
      ['ca_yxy_kota', 'Whitehorse, Kluane, Beaver Creek (↔ Alaska AS) & Yellowknife', 60.7212, -135.0568, 'gunung', 'Whitehorse (Alaska Highway)|Taman Nasional Kluane|Haines Junction|Dawson City (Klondike)|Beaver Creek Border (↔ Alaska AS)|Watson Lake|Yellowknife (Aurora Utara)']
    ])
  };
  var PENDUDUK_CA = { ca_toronto: 15800000, ca_montreal: 11200000, ca_winnipeg: 2650000, ca_calgary: 4750000, ca_vancouver: 5500000, ca_yukon: 130000 };
  var IBADAH_CA = {
    ca_yyz_kota: ['Islamic Foundation of Toronto', 'Ottawa Mosque', 'St. Michael\'s Cathedral Toronto'],
    ca_yul_kota: ['Centre Culturel Islamique de Montréal', 'Notre-Dame Basilica Montreal'],
    ca_yvr_kota: ['Al-Jamia Masjid Vancouver', 'Christ Church Cathedral Vancouver']
  };

  /* ===================== MEKSIKO (MX) ===================== */
  var P_MX_N = 'Meksiko Utara & Perbatasan AS (Monterrey–Tijuana–Baja California)';
  var MX_N = {
    mx_monterrey: bangun(P_MX_N, 'Monterrey, Nuevo Laredo (↔ Texas), Chihuahua & Tampico', [
      ['mx_mty_kota', 'Monterrey, San Pedro, Saltillo, Nuevo Laredo & Ciudad Juárez', 25.6866, -100.3161, 'kota', 'Monterrey Centro & Macroplaza|San Pedro Garza García|Saltillo|Nuevo Laredo (↔ Laredo Texas AS)|Reynosa|Chihuahua|Ciudad Juárez (↔ El Paso Texas AS)|Tampico']
    ]),
    mx_tijuana: bangun(P_MX_N, 'Tijuana (↔ San Diego), Mexicali, Ensenada & Los Cabos (Baja California)', [
      ['mx_tij_kota', 'Tijuana, San Ysidro Crossing, Mexicali, Ensenada & Cabo San Lucas', 32.5149, -117.0382, 'pesisir', 'Tijuana Centro & Zona Río|Garita de San Ysidro (↔ San Diego AS)|Playas de Rosarito|Ensenada|Mexicali|Hermosillo (Sonora)|La Paz|Cabo San Lucas (Los Cabos)']
    ])
  };
  var P_MX_C = 'Meksiko Tengah & Pesisir Pasifik (Mexico City–Guadalajara–Puebla)';
  var MX_C = {
    mx_cdmx: bangun(P_MX_C, 'Mexico City (CDMX), Puebla, Querétaro & Acapulco', [
      ['mx_mex_kota', 'Ciudad de México (Zócalo–Polanco), Teotihuacán, Puebla & Acapulco', 19.4326, -99.1332, 'kota', 'Zócalo & Centro Histórico CDMX|Paseo de la Reforma & Polanco|Roma Norte & Condesa|Coyoacán|Piramida Teotihuacán|Toluca|Querétaro|Puebla|Cuernavaca|Acapulco']
    ]),
    mx_guadalajara: bangun(P_MX_C, 'Guadalajara, Tequila, León & Puerto Vallarta (Jalisco–Bajío)', [
      ['mx_gdl_kota', 'Guadalajara, Zapopan, Tequila, León & Puerto Vallarta', 20.6597, -103.3496, 'kota', 'Guadalajara Centro|Zapopan|Tlaquepaque|Kota Tequila|Danau Chapala|León (Guanajuato)|San Miguel de Allende|Puerto Vallarta|Mazatlán']
    ])
  };
  var P_MX_S = 'Meksiko Selatan & Semenanjung Yucatán (Cancún–Mérida–Oaxaca–Tapachula ↔ Belize/Guatemala)';
  var MX_S = {
    mx_cancun: bangun(P_MX_S, 'Cancún, Riviera Maya, Mérida & Chetumal (Yucatán ↔ Belize)', [
      ['mx_cun_kota', 'Cancún, Playa del Carmen, Tulum, Chichén Itzá, Mérida & Chetumal', 21.1619, -86.8515, 'pesisir', 'Zona Hotelera Cancún|Downtown Cancún|Isla Mujeres|Playa del Carmen & Cozumel|Tulum Ruins|Chichén Itzá UNESCO|Mérida|Campeche|Bacalar|Chetumal / Subteniente López (↔ Corozal Belize)']
    ]),
    mx_tapachula: bangun(P_MX_S, 'Oaxaca, Veracruz, Tuxtla Gutiérrez & Tapachula (Chiapas ↔ Guatemala)', [
      ['mx_tap_kota', 'Oaxaca, Veracruz, Villahermosa, San Cristóbal & Tapachula', 14.9056, -92.2633, 'bukit', 'Oaxaca Centro & Monte Albán|Puerto Escondido|Veracruz|Villahermosa (Tabasco)|Palenque Ruins|Tuxtla Gutiérrez|San Cristóbal de las Casas|Tapachula|Ciudad Hidalgo / Talismán (↔ Tecún Umán Guatemala)']
    ])
  };
  var PENDUDUK_MX = { mx_monterrey: 16200000, mx_tijuana: 8400000, mx_cdmx: 38500000, mx_guadalajara: 22400000, mx_cancun: 7200000, mx_tapachula: 18500000 };
  var IBADAH_MX = {
    mx_mex_kota: ['Mezquita Al-Hikmah CDMX', 'Catedral Metropolitana Ciudad de México'],
    mx_mty_kota: ['Centro Islámico de Monterrey', 'Catedral Metropolitana de Monterrey']
  };

  function daftar(id, nama, data, neg, pend, ib) {
    var a = [id, nama, data, null, ib || {}, { luarNegeri: true, negara: neg, penduduk: pend || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('us_timur', P_US_NE, US_NE, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_florida', P_US_SE, US_SE, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_midwest', P_US_MW, US_MW, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_texas', P_US_TX, US_TX, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_rockies', P_US_MT, US_MT, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_california', P_US_CA, US_CA, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_pasifik', P_US_NW, US_NW, 'us', PENDUDUK_US, IBADAH_US);

  daftar('ca_timur', P_CA_E, CA_E, 'ca', PENDUDUK_CA, IBADAH_CA);
  daftar('ca_barat', P_CA_W, CA_W, 'ca', PENDUDUK_CA, IBADAH_CA);

  daftar('mx_utara', P_MX_N, MX_N, 'mx', PENDUDUK_MX, IBADAH_MX);
  daftar('mx_tengah', P_MX_C, MX_C, 'mx', PENDUDUK_MX, IBADAH_MX);
  daftar('mx_selatan', P_MX_S, MX_S, 'mx', PENDUDUK_MX, IBADAH_MX);
})(typeof window !== 'undefined' ? window : this);
