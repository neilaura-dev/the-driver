/* australia_nz.js — Peta Wilayah LENGKAP Australia (8/8 Negara Bagian & Teritori: 30 wilayah, 73 distrik) & Selandia Baru (16/16 Region: 12 wilayah, 28 distrik). */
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

  /* ===================== AUSTRALIA (AU — 8/8 STATE & TERITORI) ===================== */
  var P_AU_NSW = 'New South Wales (NSW · Sydney–Newcastle–Wollongong–Byron Bay–Outback)';
  var AU_NSW = {
    au_sydney: bangun(P_AU_NSW, 'Sydney Metropolitan (Harbour, Bondi, Parramatta & Blue Mountains)', [
      ['au_syd_kota', 'Sydney CBD, Circular Quay & North Sydney', -33.8688, 151.2093, 'kota', 'Sydney Opera House|Sydney Harbour Bridge|Circular Quay|The Rocks|Darling Harbour|Barangaroo|North Sydney|Chatswood|Manly Beach'],
      ['au_syd_bondi', 'Eastern Suburbs, Bondi, Botany & Cronulla', -33.8915, 151.2767, 'pesisir', 'Bondi Beach|Coogee|Maroubra|Randwick|Mascot (Bandara SYD)|Port Botany|Brighton-Le-Sands|Cronulla'],
      ['au_syd_parramatta', 'Parramatta, Liverpool & Western Sydney', -33.8150, 151.0011, 'kota', 'Parramatta CBD|Lakemba|Bankstown|Auburn|Olympic Park|Blacktown|Liverpool|Campbelltown|Penrith'],
      ['au_syd_bluemountains', 'Blue Mountains, Katoomba & Hawkesbury', -33.7150, 150.3120, 'gunung', 'Katoomba & Three Sisters|Leura|Wentworth Falls|Springwood|Lithgow|Windsor|Richmond|Bilpin']
    ]),
    au_newcastle: bangun(P_AU_NSW, 'Newcastle, Hunter Valley & Central Coast', [
      ['au_ntl_kota', 'Newcastle, Lake Macquarie & Central Coast', -32.9283, 151.7817, 'pesisir', 'Newcastle Harbour|Nobbys Beach|Charlestown|Lake Macquarie|Gosford|Terrigal|The Entrance|Wyong'],
      ['au_ntl_hunter', 'Hunter Valley, Maitland & Port Stephens', -32.7331, 151.5574, 'mulus', 'Maitland|Cessnock|Pokolbin Wine Region|Singleton|Muswellbrook|Nelson Bay|Port Stephens|Raymond Terrace']
    ]),
    au_wollongong: bangun(P_AU_NSW, 'Wollongong, Illawarra & South Coast NSW', [
      ['au_wol_kota', 'Wollongong, Shellharbour & Kiama', -34.4278, 150.8931, 'pesisir', 'Wollongong City|Port Kembla|Sea Cliff Bridge|Thirroul|Shellharbour|Kiama Blowhole|Albion Park'],
      ['au_wol_southcoast', 'Shoalhaven, Jervis Bay & Sapphire Coast', -35.0260, 150.6690, 'pesisir', 'Nowra|Huskisson & Jervis Bay|Ulladulla|Batemans Bay|Narooma|Bega|Merimbula|Eden']
    ]),
    au_byronbay: bangun(P_AU_NSW, 'Northern Rivers & Mid North Coast (Byron Bay–Coffs Harbour–Port Macquarie)', [
      ['au_byr_kota', 'Byron Bay, Ballina, Tweed Heads & Lismore', -28.6474, 153.6020, 'pesisir', 'Cape Byron Lighthouse|Main Beach Byron Bay|Ballina|Lennox Head|Mullumbimby|Lismore|Tweed Heads|Murwillumbah'],
      ['au_byr_coffs', 'Coffs Harbour, Grafton & Port Macquarie', -30.2963, 153.1135, 'pesisir', 'Coffs Harbour Big Banana|Sawtell|Grafton|Yamba|Kempsey|Port Macquarie|Forster|Taree']
    ]),
    au_albury: bangun(P_AU_NSW, 'Riverina, Snowy Mountains & Outback NSW (Albury–Wagga–Broken Hill)', [
      ['au_alb_kota', 'Albury, Wagga Wagga & Snowy Mountains', -36.0737, 146.9135, 'bukit', 'Albury CBD|Wagga Wagga|Gundagai|Cooma|Jindabyne|Thredbo & Mount Kosciuszko|Griffith|Bathurst|Orange'],
      ['au_alb_brokenhill', 'Dubbo, Bourke & Broken Hill (Outback NSW)', -31.9539, 141.4539, 'mulus', 'Dubbo Taronga Western Plains|Parkes|Cobar|Bourke|Wilcannia|Broken Hill (Silver City)|Silverton|Menindee']
    ])
  };

  var P_AU_ACT = 'Australian Capital Territory (ACT · Canberra Ibu Kota Federal)';
  var AU_ACT = {
    au_canberra: bangun(P_AU_ACT, 'Canberra (Ibu Kota Federal Australia · Civic, Parliament & Namadgi)', [
      ['au_cbr_kota', 'Canberra Civic, Lake Burley Griffin & Parliamentary Triangle', -35.2809, 149.1300, 'kota', 'Parliament House Canberra|Old Parliament House|Australian War Memorial|Lake Burley Griffin|Civic City Centre|Braddon|Barton|Kingston Foreshore'],
      ['au_cbr_belconnen', 'Belconnen, Gungahlin & ANU Acton', -35.2389, 149.0695, 'mulus', 'ANU Acton|Belconnen Town Centre|Lake Ginninderra|Bruce|Gungahlin|Dickson|Yarralumla Mosque & Embassies'],
      ['au_cbr_tuggeranong', 'Woden, Tuggeranong, Queanbeyan & Namadgi NP', -35.4244, 149.0888, 'bukit', 'Woden Valley|Phillip|Tuggeranong|Tidbinbilla Nature Reserve|Namadgi National Park|Queanbeyan|Goulburn']
    ])
  };

  var P_AU_VIC = 'Victoria (VIC · Melbourne–Geelong–Great Ocean Road–Ballarat–Gippsland)';
  var AU_VIC = {
    au_melbourne: bangun(P_AU_VIC, 'Melbourne Metropolitan (CBD, St Kilda, Yarra Valley & Phillip Island)', [
      ['au_mel_kota', 'Melbourne CBD, Southbank, Docklands & Port Melbourne', -37.8136, 144.9631, 'kota', 'Flinders Street Station|Federation Square|Southbank & Crown|Docklands|Carlton & Fitzroy|Footscray|Tullamarine Airport (MEL)|Port Melbourne'],
      ['au_mel_stkilda', 'St Kilda, Brighton, Frankston & Mornington Peninsula', -37.8676, 144.9809, 'pesisir', 'St Kilda Beach & Luna Park|Brighton Bathing Boxes|Sandringham|Frankston|Mornington|Sorrento Ferry|Portsea'],
      ['au_mel_east', 'Preston, Box Hill, Dandenong & Yarra Valley', -37.8180, 145.1250, 'kota', 'Preston Mosque|Box Hill|Chadstone|Dandenong|Ringwood|Puffing Billy Belgrave|Healesville & Yarra Valley'],
      ['au_mel_phillip', 'Phillip Island & Western Port', -38.4899, 145.2038, 'pesisir', 'Cowes Phillip Island|Penguin Parade Summerlands|San Remo|Cranbourne|Wonthaggi|Inverloch']
    ]),
    au_geelong: bangun(P_AU_VIC, 'Geelong, Surf Coast & Great Ocean Road (Twelve Apostles–Warrnambool)', [
      ['au_gee_kota', 'Geelong Waterfront, Corio Quay (Feri Tasmania) & Bellarine', -38.1499, 144.3617, 'pesisir', 'Geelong Waterfront|Spirit of Tasmania Quay (Corio)|Belmont|Queenscliff|Ocean Grove|Barwon Heads|Werribee'],
      ['au_gee_torquay', 'Torquay, Bells Beach, Lorne & Apollo Bay', -38.3310, 144.3256, 'pesisir', 'Torquay Surf Coast|Bells Beach|Anglesea|Aireys Inlet Lighthouse|Lorne|Kennett River|Apollo Bay'],
      ['au_gee_apostles', 'Twelve Apostles, Port Campbell & Warrnambool', -38.6659, 143.1051, 'pesisir', 'Cape Otway|Twelve Apostles|Loch Ard Gorge|Port Campbell|Warrnambool|Port Fairy|Portland']
    ]),
    au_ballarat: bangun(P_AU_VIC, 'Ballarat, Bendigo, Grampians & Mildura (Goldfields–Mallee)', [
      ['au_bal_kota', 'Ballarat, Sovereign Hill & Grampians NP', -37.5622, 143.8503, 'mulus', 'Ballarat CBD|Sovereign Hill|Lake Wendouree|Daylesford|Ararat|Halls Gap (Grampians)|Horsham'],
      ['au_bal_bendigo', 'Bendigo, Echuca, Shepparton & Mildura', -36.7570, 144.2794, 'mulus', 'Bendigo Sacred Heart|Castlemaine|Echuca Murray River|Shepparton|Swan Hill|Mildura']
    ]),
    au_gippsland: bangun(P_AU_VIC, 'Gippsland, Lakes Entrance & Victorian Alps', [
      ['au_gip_kota', 'Traralgon, Sale, Lakes Entrance & Wilsons Promontory', -38.1950, 146.5400, 'pesisir', 'Warragul|Morwell|Traralgon|Sale|Bairnsdale|Lakes Entrance|Mallacoota|Wilsons Promontory'],
      ['au_gip_alps', 'Wangaratta, Bright, Mount Buller & Falls Creek', -36.7294, 146.9600, 'gunung', 'Wodonga|Wangaratta|Beechworth|Bright|Mount Hotham|Falls Creek|Mount Buller|Mansfield']
    ])
  };

  var P_AU_QLD = 'Queensland (QLD · Brisbane–Gold Coast–Sunshine Coast–Whitsundays–Townsville–Cairns)';
  var AU_QLD = {
    au_brisbane: bangun(P_AU_QLD, 'Brisbane, Moreton Bay, Ipswich & Toowoomba', [
      ['au_bne_kota', 'Brisbane CBD, South Bank & Fortitude Valley', -27.4705, 153.0260, 'kota', 'Brisbane Queen Street|South Bank Parklands|Story Bridge|Fortitude Valley|Kangaroo Point|Mount Coot-tha|Port of Brisbane|Brisbane Airport (BNE)'],
      ['au_bne_ipswich', 'Ipswich, Logan & Toowoomba Darling Downs', -27.6146, 152.7608, 'mulus', 'Ipswich|Springfield|Logan City|Kuraby Mosque|Gatton|Toowoomba|Warwick|Roma'],
      ['au_bne_redcliffe', 'Redcliffe, Caboolture & Moreton Bay Islands', -27.2307, 153.1095, 'pesisir', 'Redcliffe Peninsula|Sandgate|Caboolture|Bribie Island|Tangalooma Moreton Island|North Stradbroke Island']
    ]),
    au_goldcoast: bangun(P_AU_QLD, 'Gold Coast (Surfers Paradise–Coolangatta) & Hinterland', [
      ['au_ool_kota', 'Surfers Paradise, Broadbeach, Southport & Coolangatta', -28.0167, 153.4000, 'pesisir', 'Surfers Paradise Beach|Q1 SkyPoint|Broadbeach|Southport|Burleigh Heads|Coolangatta & Bandara OOL|Theme Parks Oxenford'],
      ['au_ool_hinterland', 'Tamborine Mountain, Springbrook & Lamington', -27.9720, 153.1960, 'bukit', 'Mount Tamborine|Springbrook National Park|Lamington National Park|Nerang|Beaudesert|Robina']
    ]),
    au_sunshinecoast: bangun(P_AU_QLD, 'Sunshine Coast, Noosa, Fraser Island & Bundaberg', [
      ['au_mcy_kota', 'Maroochydore, Mooloolaba, Caloundra & Noosa Heads', -26.6500, 153.0667, 'pesisir', 'Maroochydore|Mooloolaba Beach|Caloundra|Noosa Heads & Hastings Street|Glass House Mountains|Maleny|Australia Zoo Beerwah'],
      ['au_mcy_fraser', 'Gympie, Hervey Bay, K\'gari (Fraser Island) & Bundaberg', -25.2986, 152.8535, 'pesisir', 'Gympie|Maryborough|Hervey Bay|K\'gari Fraser Island (UNESCO)|Rainbow Beach|Bundaberg|Bargara']
    ]),
    au_rockhampton: bangun(P_AU_QLD, 'Central Queensland: Rockhampton, Gladstone, Mackay & Whitsundays', [
      ['au_rok_kota', 'Rockhampton, Yeppoon & Gladstone', -23.3791, 150.5100, 'pesisir', 'Rockhampton Fitzroy River|Yeppoon & Capricorn Coast|Great Keppel Island|Gladstone Port|Agnes Water|Emerald'],
      ['au_rok_mackay', 'Mackay, Airlie Beach & Whitsunday Islands', -21.1411, 149.1860, 'pesisir', 'Mackay Marina|Eungella National Park|Proserpine|Airlie Beach|Hamilton Island|Whitehaven Beach Whitsundays|Bowen']
    ]),
    au_townsville: bangun(P_AU_QLD, 'Townsville, Magnetic Island & Outback Mount Isa', [
      ['au_tsv_kota', 'Townsville, The Strand & Magnetic Island', -19.2590, 146.8169, 'pesisir', 'Townsville The Strand|Castle Hill|Port of Townsville|Magnetic Island|Ayr|Ingham|Mission Beach'],
      ['au_tsv_mtisa', 'Charters Towers, Longreach & Mount Isa (Outback QLD)', -20.7256, 139.4927, 'mulus', 'Charters Towers|Hughenden|Winton|Longreach Qantas Founders|Cloncurry|Mount Isa|Camooweal (↔ NT)']
    ]),
    au_cairns: bangun(P_AU_QLD, 'Cairns, Great Barrier Reef, Daintree & Cape York', [
      ['au_cns_kota', 'Cairns Esplanade, Kuranda & Atherton Tablelands', -16.9186, 145.7781, 'pesisir', 'Cairns Esplanade & Lagoon|Cairns Reef Fleet Terminal|Great Barrier Reef|Palm Cove|Kuranda Skyrail|Atherton Tablelands|Innisfail'],
      ['au_cns_daintree', 'Port Douglas, Mossman, Daintree & Cooktown', -16.4838, 145.4673, 'hutan', 'Port Douglas Four Mile Beach|Mossman Gorge|Daintree Rainforest (UNESCO)|Cape Tribulation|Cooktown|Mareeba'],
      ['au_cns_capeyork', 'Weipa, Cape York Peninsula & Thursday Island', -12.6300, 141.8800, 'tanah', 'Laura|Coen|Weipa|Bamaga|Cape York Tip (Ujung Utara Australia)|Thursday Island (Torres Strait)']
    ])
  };

  var P_AU_SA = 'South Australia (SA · Adelaide–Barossa–Kangaroo Island–Mount Gambier–Outback)';
  var AU_SA = {
    au_adelaide: bangun(P_AU_SA, 'Adelaide, Glenelg, Adelaide Hills & Barossa Valley', [
      ['au_adl_kota', 'Adelaide CBD, Glenelg & Port Adelaide', -34.9285, 138.6007, 'kota', 'Rundle Mall & Victoria Square|Adelaide Oval|Central Adelaide Mosque (1888)|North Terrace|Glenelg Beach|Henley Beach|Port Adelaide|Adelaide Airport (ADL)'],
      ['au_adl_barossa', 'Adelaide Hills, Hahndorf, Barossa & Clare Valley', -34.5333, 138.9500, 'bukit', 'Mount Lofty|Hahndorf German Village|Stirling|Tanunda Barossa Valley|Nuriootpa|Gawler|Clare Valley'],
      ['au_adl_fleurieu', 'McLaren Vale, Victor Harbor & Cape Jervis (Feri KI)', -35.5522, 138.6215, 'pesisir', 'McLaren Vale|Willunga|Goolwa|Victor Harbor & Granite Island|Yankalilla|Cape Jervis (Terminal Feri ↔ Kangaroo Island)']
    ]),
    au_kangarooisland: bangun(P_AU_SA, 'Kangaroo Island (Kingscote, Penneshaw & Flinders Chase)', [
      ['au_kgi_kota', 'Kingscote, Penneshaw Ferry & Flinders Chase NP', -35.6558, 137.6388, 'pesisir', 'Penneshaw Ferry Terminal|Kingscote|American River|Seal Bay Conservation Park|Vivonne Bay|Flinders Chase & Remarkable Rocks|Admirals Arch', 1]
    ]),
    au_mountgambier: bangun(P_AU_SA, 'Limestone Coast & Murraylands (Mount Gambier–Robe–Murray Bridge)', [
      ['au_mgb_kota', 'Mount Gambier, Blue Lake, Robe & Naracoorte', -37.8284, 140.7804, 'mulus', 'Mount Gambier Blue Lake|Umpherston Sinkhole|Port MacDonnell|Millicent|Robe Beach|Naracoorte Caves UNESCO|Bordertown'],
      ['au_mgb_murray', 'Murray Bridge, Mannum, Renmark & Riverland', -35.1190, 139.2740, 'mulus', 'Murray Bridge|Tailem Bend|Mannum|Loxton|Berri|Renmark|Waikerie']
    ]),
    au_portaugusta: bangun(P_AU_SA, 'Flinders Ranges, Eyre Peninsula & Coober Pedy Outback', [
      ['au_pga_kota', 'Port Augusta, Port Pirie, Whyalla & Flinders Ranges', -32.4936, 137.7743, 'mulus', 'Port Augusta (Crossroads of Australia)|Port Pirie|Whyalla|Quorn|Wilpena Pound (Flinders Ranges)|Leigh Creek|Marree'],
      ['au_pga_lincoln', 'Port Lincoln, Coffin Bay & Ceduna (Nullarbor Gate)', -34.7240, 135.8586, 'pesisir', 'Port Lincoln Tuna Capital|Coffin Bay|Tumby Bay|Streaky Bay|Ceduna|Penong|Nullarbor Roadhouse'],
      ['au_pga_cooberpedy', 'Coober Pedy, Woomera & Kati Thanda–Lake Eyre', -29.0135, 134.7544, 'tanah', 'Woomera|Glendambo|Coober Pedy (Kota Opal Bawah Tanah)|Breakaways Reserve|William Creek|Kati Thanda–Lake Eyre|Marla']
    ])
  };

  var P_AU_WA = 'Western Australia (WA · Perth–Margaret River–Kalgoorlie–Coral Coast–Kimberley)';
  var AU_WA = {
    au_perth: bangun(P_AU_WA, 'Perth, Fremantle Port, Rottnest Island & Mandurah', [
      ['au_per_kota', 'Perth CBD, Kings Park, Subiaco & South Perth', -31.9505, 115.8605, 'kota', 'Elizabeth Quay|Kings Park & Botanic Garden|Perth Mosque (1905)|Northbridge|Subiaco|South Perth|Optus Stadium|Perth Airport (PER)'],
      ['au_per_fremantle', 'Fremantle Port, Cottesloe & Rottnest Island', -32.0569, 115.7439, 'pesisir', 'Pelabuhan Fremantle (↔ Bali/Jakarta/Hindia)|Fremantle Markets & Prison|Cottesloe Beach|Scarborough Beach|Rottnest Island (Quokka)|Rockingham'],
      ['au_per_joondalup', 'Joondalup, Swan Valley, Midland & Mandurah', -31.7450, 115.7661, 'mulus', 'Joondalup|Hillarys Boat Harbour|Swan Valley|Midland|Armadale|Mandurah Canal|Pinjarra']
    ]),
    au_margaretriver: bangun(P_AU_WA, 'South West WA (Bunbury–Busselton–Margaret River–Albany–Esperance)', [
      ['au_mrg_kota', 'Margaret River, Busselton Jetty & Cape Leeuwin', -33.9536, 115.0739, 'pesisir', 'Margaret River Town|Busselton Jetty|Dunsborough|Yallingup|Augusta & Cape Leeuwin Lighthouse|Hamelin Bay'],
      ['au_mrg_bunbury', 'Bunbury, Collie, Pemberton & Walpole', -33.3271, 115.6414, 'hutan', 'Bunbury Dolphin Discovery|Collie|Bridgetown|Manjimup|Pemberton Karri Forest|Walpole Valley of the Giants'],
      ['au_mrg_albany', 'Albany, Denmark & Esperance Lucky Bay', -35.0269, 117.8837, 'pesisir', 'Albany Waterfront & ANZAC Centre|The Gap & Natural Bridge|Denmark Greens Pool|Stirling Range|Ravensthorpe|Esperance & Lucky Bay']
    ]),
    au_kalgoorlie: bangun(P_AU_WA, 'Goldfields–Nullarbor (Kalgoorlie–Boulder, Norseman & Eucla)', [
      ['au_kgi_gold', 'Kalgoorlie–Boulder Super Pit & Coolgardie', -30.7490, 121.4660, 'mulus', 'Kalgoorlie Hannan Street|Super Pit Gold Mine|Boulder|Coolgardie|Kambalda|Leonora|Southern Cross|Merredin'],
      ['au_kgi_norseman', 'Norseman, Balladonia & Eucla (90-Mile Straight Nullarbor)', -32.1995, 121.7784, 'mulus', 'Norseman|Balladonia|Caiguna (90-Mile Straight)|Cocklebiddy|Madura Pass|Mundrabilla|Eucla Border (↔ SA)']
    ]),
    au_geraldton: bangun(P_AU_WA, 'Coral Coast & Pilbara (Geraldton–Shark Bay–Exmouth–Port Hedland)', [
      ['au_get_kota', 'Geraldton, Pinnacles Desert & Kalbarri', -28.7774, 114.6149, 'pesisir', 'Cervantes & Pinnacles Desert|Jurien Bay|Dongara|Geraldton Marina|Abrolhos Islands|Northampton|Kalbarri National Park'],
      ['au_get_exmouth', 'Shark Bay, Carnarvon, Coral Bay & Exmouth Ningaloo', -21.9313, 114.1237, 'pesisir', 'Denham & Monkey Mia (Shark Bay UNESCO)|Carnarvon|Coral Bay|Exmouth|Ningaloo Reef Marine Park|Cape Range NP'],
      ['au_get_pilbara', 'Karratha, Dampier, Karijini NP & Port Hedland', -20.3107, 118.5878, 'mulus', 'Karratha|Dampier Port|Roebourne|Tom Price|Karijini National Park Gorges|Newman|Port Hedland Iron Ore Port']
    ]),
    au_broome: bangun(P_AU_WA, 'Kimberley (Broome–Derby–Fitzroy Crossing–Kununurra)', [
      ['au_bme_kota', 'Broome Cable Beach, Roebuck Bay & Derby', -17.9614, 122.2359, 'pesisir', 'Broome Chinatown|Cable Beach Sunset|Gantheaume Point|Port of Broome|Cape Leveque|Derby Boab Prison Tree|Horizontal Falls'],
      ['au_bme_kununurra', 'Fitzroy Crossing, Halls Creek, Bungle Bungle & Kununurra', -15.7736, 128.7386, 'tanah', 'Fitzroy Crossing & Geikie Gorge|Halls Creek|Purnululu Bungle Bungle UNESCO|Wyndham|Kununurra|Lake Argyle (↔ NT)']
    ])
  };

  var P_AU_NT = 'Northern Territory (NT · Darwin–Kakadu–Katherine–Alice Springs–Uluru)';
  var AU_NT = {
    au_darwin: bangun(P_AU_NT, 'Darwin, Palmerston, Litchfield & Kakadu National Park', [
      ['au_drw_kota', 'Darwin Harbour, Mindil Beach & Palmerston', -12.4634, 130.8456, 'pesisir', 'Darwin Waterfront|Pelabuhan Darwin (↔ Kupang/Dili)|Mindil Beach Sunset Market|Darwin Islamic Centre|Casuarina|Palmerston|Darwin Airport (DRW)'],
      ['au_drw_kakadu', 'Kakadu National Park, Jabiru & Arnhem Land', -12.6695, 132.8364, 'hutan', 'Humpty Doo|Corroboree Billabong|Jabiru|Ubirr & Nourlangie Rock (Kakadu UNESCO)|Yellow Water|Cooinda|Nhulunbuy (Arnhem Land)'],
      ['au_drw_tiwi', 'Litchfield National Park & Tiwi Islands', -13.1000, 130.7800, 'hutan', 'Batchelor|Florence Falls|Wangi Falls (Litchfield)|Berry Springs|Wurrumiyanga (Tiwi Islands)']
    ]),
    au_katherine: bangun(P_AU_NT, 'Katherine Gorge, Mataranka & Tennant Creek (Stuart–Barkly Hwy)', [
      ['au_kth_kota', 'Katherine, Nitmiluk Gorge, Mataranka & Timber Creek', -14.4520, 132.2699, 'mulus', 'Katherine Town|Nitmiluk (Katherine) Gorge|Edith Falls|Mataranka Thermal Pool|Pine Creek|Timber Creek (↔ WA)'],
      ['au_kth_tennant', 'Daly Waters, Elliott & Tennant Creek (Barkly Crossroads)', -19.6497, 134.1910, 'mulus', 'Daly Waters Historic Pub|Elliott|Three Ways Junction (↔ QLD)|Tennant Creek|Karlu Karlu (Devils Marbles)|Barrow Creek']
    ]),
    au_alicesprings: bangun(P_AU_NT, 'Alice Springs, Uluru (Ayers Rock) & Red Centre Outback', [
      ['au_asp_kota', 'Alice Springs, MacDonnell Ranges & Hermannsburg', -23.6980, 133.8807, 'mulus', 'Alice Springs Todd Mall|Anzac Hill|Simpsons Gap|Standley Chasm|Ormiston Gorge|West MacDonnell Ranges|Hermannsburg|Stuart Well'],
      ['au_asp_uluru', 'Uluru–Kata Tjuta, Yulara & Kings Canyon', -25.3444, 131.0369, 'mulus', 'Yulara Ayers Rock Resort|Uluru (Ayers Rock) UNESCO|Kata Tjuta (The Olgas)|Kings Canyon (Watarrka)|Curtin Springs|Erldunda|Kulgera (↔ SA)']
    ])
  };

  var P_AU_TAS = 'Tasmania (TAS · Hobart–Launceston–Devonport Ferry–Cradle Mountain)';
  var AU_TAS = {
    au_hobart: bangun(P_AU_TAS, 'Hobart, Mount Wellington, Port Arthur & Bruny Island', [
      ['au_hba_kota', 'Hobart Waterfront, Salamanca, MONA & Kunanyi', -42.8821, 147.3272, 'pesisir', 'Salamanca Place|Hobart Constitution Dock|MONA Museum|Mount Wellington (Kunanyi)|Battery Point|Sandy Bay|Glenorchy|Richmond Historic Bridge', 1],
      ['au_hba_portarthur', 'Tasman Peninsula, Port Arthur & Sorell', -43.1469, 147.8492, 'pesisir', 'Sorell|Eaglehawk Neck|Port Arthur Historic Site UNESCO|Remarkable Cave|Cape Raoul|Orford|Maria Island', 1],
      ['au_hba_huon', 'Huon Valley, Geeveston & Bruny Island', -43.0300, 147.0500, 'bukit', 'Kingston|Kettering Ferry|Bruny Island Neck & Lighthouse|Huonville|Cygnet|Geeveston|Tahune AirWalk', 1]
    ]),
    au_launceston: bangun(P_AU_TAS, 'Launceston, Tamar Valley & East Coast Freycinet', [
      ['au_lst_kota', 'Launceston, Cataract Gorge & Tamar Valley', -41.4332, 147.1441, 'bukit', 'Launceston City|Cataract Gorge|Tamar Valley|George Town|Low Head|Longford|Ross Historic Town|Campbell Town', 1],
      ['au_lst_freycinet', 'St Helens, Bay of Fires, Bicheno & Freycinet', -42.1260, 148.2880, 'pesisir', 'Scottsdale|St Helens|Bay of Fires|Bicheno|Coles Bay|Freycinet & Wineglass Bay|Swansea', 1]
    ]),
    au_devonport: bangun(P_AU_TAS, 'Devonport (Feri Melbourne), Burnie & Cradle Mountain', [
      ['au_dpo_kota', 'Devonport Ferry Terminal, Ulverstone, Burnie & Stanley', -41.1789, 146.3519, 'pesisir', 'Devonport Spirit of Tasmania Terminal|Mersey Bluff|Ulverstone|Penguin|Burnie|Wynyard|Stanley The Nut|Smithton', 1],
      ['au_dpo_cradle', 'Cradle Mountain, Sheffield, Queenstown & Strahan', -41.6411, 145.9475, 'gunung', 'Sheffield Town of Murals|Dove Lake Cradle Mountain UNESCO|Rosebery|Zeehan|Queenstown TAS|Strahan & Gordon River|Lake St Clair', 1]
    ])
  };

  var PENDUDUK_AU = {
    au_sydney: 5450000, au_newcastle: 980000, au_wollongong: 540000, au_byronbay: 495000, au_albury: 410000,
    au_canberra: 472000,
    au_melbourne: 5280000, au_geelong: 485000, au_ballarat: 445000, au_gippsland: 360000,
    au_brisbane: 2710000, au_goldcoast: 745000, au_sunshinecoast: 585000, au_rockhampton: 425000, au_townsville: 385000, au_cairns: 320000,
    au_adelaide: 1460000, au_kangarooisland: 5200, au_mountgambier: 145000, au_portaugusta: 135000,
    au_perth: 2310000, au_margaretriver: 295000, au_kalgoorlie: 62000, au_geraldton: 135000, au_broome: 52000,
    au_darwin: 158000, au_katherine: 34000, au_alicesprings: 42000,
    au_hobart: 256000, au_launceston: 162000, au_devonport: 155000
  };
  var IBADAH_AU = {
    au_syd_kota: ['Auburn Gallipoli Mosque', 'St Mary\'s Cathedral Sydney', 'St Andrew\'s Cathedral Sydney'],
    au_syd_parramatta: ['Lakemba Mosque (Masjid Imam Ali bin Abi Thalib)', 'Auburn Gallipoli Mosque', 'Parramatta Mosque'],
    au_cbr_kota: ['Canberra Mosque (Yarralumla)', 'St Christopher\'s Cathedral Canberra'],
    au_mel_kota: ['Melbourne City Mosque', 'St Patrick\'s Cathedral Melbourne', 'St Paul\'s Cathedral Melbourne'],
    au_mel_east: ['Preston Mosque Melbourne', 'Dandenong Mosque'],
    au_bne_kota: ['Holland Park Mosque Brisbane', 'St John\'s Cathedral Brisbane'],
    au_bne_ipswich: ['Kuraby Mosque Brisbane', 'Darra Mosque'],
    au_ool_kota: ['Gold Coast Mosque Arundel', 'Sacred Heart Church Clear Island'],
    au_adl_kota: ['Central Adelaide Mosque (1888)', 'St Peter\'s Cathedral Adelaide'],
    au_per_kota: ['Perth Mosque (1905)', 'St Mary\'s Cathedral Perth'],
    au_drw_kota: ['Darwin Islamic Centre', 'St Mary\'s Star of the Sea Cathedral'],
    au_hba_kota: ['Hobart Mosque', 'St David\'s Cathedral Hobart']
  };

  /* ===================== SELANDIA BARU (NZ — 16/16 REGION) ===================== */
  var P_NZ_N = 'Pulau Utara Selandia Baru (Auckland–Waikato–Rotorua–Hawke\'s Bay–Taranaki–Wellington)';
  var NZ_N = {
    nz_auckland: bangun(P_NZ_N, 'Auckland Metropolitan & Northland (Bay of Islands–Cape Reinga)', [
      ['nz_akl_kota', 'Auckland CBD, Sky Tower, Ponsonby & North Shore', -36.8485, 174.7633, 'kota', 'Sky Tower & Viaduct Harbour|Queen Street|Ponsonby Mosque|Mount Eden|Devonport|Takapuna|Albany|Ports of Auckland', 1],
      ['nz_akl_south', 'Manukau, Auckland Airport & Waiheke Island', -36.9939, 174.8799, 'pesisir', 'Newmarket|Onehunga|Manukau City|Auckland Airport (AKL)|Papakura|Pukekohe|Waiheke Island|Rangitoto', 1],
      ['nz_akl_northland', 'Whangārei, Bay of Islands, Paihia & Cape Reinga', -35.7275, 174.3166, 'pesisir', 'Warkworth|Whangārei|Tutukaka|Paihia (Bay of Islands)|Waitangi Treaty Grounds|Kerikeri|Kaitaia|Ninety Mile Beach & Cape Reinga', 1]
    ]),
    nz_hamilton: bangun(P_NZ_N, 'Waikato & Bay of Plenty (Hamilton–Hobbiton–Tauranga–Coromandel)', [
      ['nz_hlz_kota', 'Hamilton, Cambridge, Te Awamutu & Waitomo Caves', -37.7870, 175.2793, 'mulus', 'Hamilton Gardens & Waikato River|Hamilton Mosque|Cambridge|Te Awamutu|Ōtorohanga|Waitomo Glowworm Caves|Huntly', 1],
      ['nz_hlz_tauranga', 'Tauranga, Mount Maunganui & Semenanjung Coromandel', -37.6878, 176.1651, 'pesisir', 'Tauranga Harbour|Mount Maunganui|Papamoa|Te Puke|Waihi|Whitianga|Cathedral Cove & Hot Water Beach (Coromandel)', 1],
      ['nz_hlz_hobbiton', 'Matamata (Hobbiton), Morrinsville & Raglan', -37.8106, 175.7624, 'bukit', 'Matamata|Hobbiton Movie Set|Tirau|Tokoroa|Morrinsville|Raglan Surf Beach', 1]
    ]),
    nz_rotorua: bangun(P_NZ_N, 'Rotorua, Danau Taupō, Tongariro & Gisborne East Cape', [
      ['nz_rot_kota', 'Rotorua (Geotermal & Budaya Māori) & Whakatāne', -38.1368, 176.2497, 'bukit', 'Rotorua Lakefront|Te Puia & Pohutu Geyser|Wai-O-Tapu Thermal|Redwoods Forest|Whakatāne|Ōpōtiki', 1],
      ['nz_rot_taupo', 'Danau Taupō, Tongariro Alpine & Gisborne', -38.6857, 176.0702, 'gunung', 'Taupō Lakefront|Huka Falls|Tūrangi|Tongariro National Park UNESCO|Mount Ruapehu|Gisborne (Kota Matahari Terbit Pertama)', 1]
    ]),
    nz_napier: bangun(P_NZ_N, 'Hawke\'s Bay (Napier Art Deco, Hastings & Cape Kidnappers)', [
      ['nz_npe_kota', 'Napier Art Deco City, Port of Napier & Hastings', -39.4928, 176.9120, 'pesisir', 'Napier Marine Parade & Art Deco|Ahuriri Port|Hastings|Flaxmere|Waipukurau|Wairoa', 1],
      ['nz_npe_hawkes', 'Havelock North, Te Mata Peak & Cape Kidnappers', -39.6690, 176.8800, 'bukit', 'Havelock North|Te Mata Peak|Cape Kidnappers Gannet Colony|Clive|Dannevirke', 1]
    ]),
    nz_newplymouth: bangun(P_NZ_N, 'Taranaki & Manawatū-Whanganui (New Plymouth–Whanganui–Palmerston North)', [
      ['nz_npl_kota', 'New Plymouth, Gunung Taranaki & Hawera', -39.0556, 174.0752, 'gunung', 'New Plymouth Coastal Walkway|Len Lye Centre|Egmont / Mount Taranaki NP|Stratford|Hawera|Waitara', 1],
      ['nz_npl_palmerston', 'Whanganui, Palmerston North & Levin', -40.3523, 175.6082, 'mulus', 'Whanganui River|Marton|Feilding|Palmerston North Square|Massey University|Levin|Ohakune', 1]
    ]),
    nz_wellington: bangun(P_NZ_N, 'Wellington (Ibu Kota · Feri Selat Cook) & Wairarapa', [
      ['nz_wlg_kota', 'Wellington CBD, Te Papa, Lower Hutt & Terminal Feri Interislander', -41.2865, 174.7762, 'pesisir', 'Lambton Quay & Beehive Parliament|Museum Te Papa|Mount Victoria|Kilbirnie Mosque|Terminal Feri Interislander & Bluebridge|Lower Hutt|Upper Hutt|Porirua', 1],
      ['nz_wlg_wairarapa', 'Kapiti Coast, Masterton & Martinborough', -40.9511, 175.6573, 'bukit', 'Paraparaumu (Kapiti Coast)|Ōtaki|Featherston|Greytown|Martinborough|Masterton|Cape Palliser', 1]
    ])
  };

  var P_NZ_S = 'Pulau Selatan Selandia Baru (Nelson–West Coast–Canterbury–Aoraki–Queenstown–Otago–Southland)';
  var NZ_S = {
    nz_nelson: bangun(P_NZ_S, 'Nelson, Abel Tasman & Marlborough (Picton Ferry–Blenheim)', [
      ['nz_nsn_kota', 'Nelson, Richmond, Motueka & Abel Tasman NP', -41.2706, 173.2840, 'pesisir', 'Nelson City & Tahunanui|Richmond|Motueka|Kaiteriteri|Abel Tasman National Park|Takaka (Golden Bay)|Murchison', 1],
      ['nz_nsn_picton', 'Picton (Terminal Feri Selat Cook), Blenheim & Marlborough Sounds', -41.2931, 174.0019, 'pesisir', 'Picton Ferry Terminal (↔ Wellington)|Queen Charlotte Sound|Havelock|Blenheim|Renwick Wine Country|Seddon', 1]
    ]),
    nz_greymouth: bangun(P_NZ_S, 'West Coast (Westport–Punakaiki–Greymouth–Franz Josef & Fox Glacier)', [
      ['nz_gmn_kota', 'Westport, Punakaiki Pancake Rocks & Greymouth', -42.4504, 171.2108, 'pesisir', 'Westport|Cape Foulwind|Punakaiki Pancake Rocks|Greymouth|Shantytown|Reefton|Arthur\'s Pass', 1],
      ['nz_gmn_glacier', 'Hokitika, Franz Josef Glacier, Fox Glacier & Haast Pass', -43.3887, 170.1819, 'gunung', 'Hokitika Gorge|Ross|Harihari|Franz Josef Glacier|Fox Glacier & Lake Matheson|Haast|Haast Pass', 1]
    ]),
    nz_christchurch: bangun(P_NZ_S, 'Canterbury (Christchurch–Lyttelton–Kaikōura–Akaroa)', [
      ['nz_chc_kota', 'Christchurch CBD, Lyttelton Port & Riccarton', -43.5321, 172.6362, 'kota', 'Cathedral Square & Botanic Gardens|Al Noor Mosque|Riccarton|Sumner Beach|Lyttelton Port (↔ Antartika)|Christchurch Airport (CHC)|Rolleston|Rangiora', 1],
      ['nz_chc_kaikoura', 'Kaikōura Whale Watch, Waipara & Hanmer Springs', -42.4008, 173.6814, 'pesisir', 'Kaikōura Peninsula (Wisata Paus)|Ohau Point|Cheviot|Hanmer Springs Thermal|Amberley|Waipara Valley', 1],
      ['nz_chc_akaroa', 'Akaroa (Banks Peninsula), Methven & Ashburton', -43.8036, 172.9681, 'bukit', 'Akaroa French Village|Banks Peninsula|Lincoln|Ashburton|Methven & Mount Hutt', 1]
    ]),
    nz_timaru: bangun(P_NZ_S, 'South Canterbury & Mackenzie (Timaru–Lake Tekapo–Aoraki Mount Cook)', [
      ['nz_tiu_kota', 'Timaru, Geraldine, Waimate & Oamaru', -44.3967, 171.2536, 'pesisir', 'Timaru Caroline Bay|Temuka|Geraldine|Fairlie|Waimate|Oamaru Victorian Precinct|Moeraki Boulders', 1],
      ['nz_tiu_mtcook', 'Lake Tekapo, Lake Pukaki, Twizel & Aoraki Mount Cook', -44.0047, 170.4771, 'gunung', 'Lake Tekapo & Church of the Good Shepherd|Mount John Observatory|Lake Pukaki|Twizel|Aoraki / Mount Cook Village|Tasman Glacier|Omarama', 1]
    ]),
    nz_queenstown: bangun(P_NZ_S, 'Queenstown, Wānaka & Fiordland (Te Anau–Milford Sound)', [
      ['nz_zqn_kota', 'Queenstown, Frankton, Arrowtown & Glenorchy', -45.0312, 168.6626, 'gunung', 'Queenstown Bay & Skyline|Remarkables Park|Frankton Airport (ZQN)|Arrowtown|Kawarau Gorge|Kingston|Glenorchy', 1],
      ['nz_zqn_wanaka', 'Wānaka, Cardrona, Cromwell & Alexandra', -44.7032, 169.1321, 'gunung', 'Lake Wānaka & That Wānaka Tree|Cardrona Alpine|Cromwell|Bannockburn|Alexandra|Clyde', 1],
      ['nz_zqn_milford', 'Te Anau, Manapouri & Milford Sound (Fiordland UNESCO)', -44.6414, 167.8974, 'gunung', 'Te Anau Lakefront|Manapouri|Doubtful Sound|Homer Tunnel|Milford Sound & Mitre Peak|Lumsden', 1]
    ]),
    nz_dunedin: bangun(P_NZ_S, 'Otago & Southland (Dunedin–Catlins–Invercargill–Stewart Island)', [
      ['nz_dud_kota', 'Dunedin, Otago Peninsula, Port Chalmers & Balclutha', -45.8788, 170.5028, 'pesisir', 'Dunedin Octagon & Railway Station|University of Otago|Baldwin Street|Port Chalmers|Larnach Castle & Otago Peninsula|Mosgiel|Balclutha', 1],
      ['nz_dud_invercargill', 'Gore, Catlins, Invercargill, Bluff & Pulau Stewart', -46.4132, 168.3538, 'pesisir', 'Gore|Nugget Point (The Catlins)|Invercargill|Bluff (Ujung Selatan SH1)|Oban Stewart Island (Rakiura)', 1]
    ])
  };

  var PENDUDUK_NZ = {
    nz_auckland: 1920000, nz_hamilton: 860000, nz_rotorua: 265000, nz_napier: 184000, nz_newplymouth: 385000, nz_wellington: 555000,
    nz_nelson: 162000, nz_greymouth: 35000, nz_christchurch: 625000, nz_timaru: 98000, nz_queenstown: 96000, nz_dunedin: 245000
  };
  var IBADAH_NZ = {
    nz_akl_kota: ['Ponsonby Mosque Auckland', 'Holy Trinity Cathedral Auckland', 'St Patrick\'s Cathedral Auckland'],
    nz_hlz_kota: ['Hamilton Mosque (Jamia Masjid)', 'St Peter\'s Cathedral Hamilton'],
    nz_wlg_kota: ['Kilbirnie Mosque Wellington', 'Old St Paul\'s Wellington'],
    nz_chc_kota: ['Al Noor Mosque Christchurch', 'Linwood Islamic Centre', 'Christchurch Transitional Cathedral'],
    nz_dud_kota: ['Al-Huda Mosque Dunedin', 'First Church of Otago Dunedin']
  };

  function daftar(id, nama, data, neg, pend, ib) {
    var a = [id, nama, data, null, ib || {}, { luarNegeri: true, negara: neg, penduduk: pend || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('au_nsw', P_AU_NSW, AU_NSW, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_act', P_AU_ACT, AU_ACT, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_vic', P_AU_VIC, AU_VIC, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_qld', P_AU_QLD, AU_QLD, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_sa', P_AU_SA, AU_SA, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_wa', P_AU_WA, AU_WA, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_nt', P_AU_NT, AU_NT, 'au', PENDUDUK_AU, IBADAH_AU);
  daftar('au_tas', P_AU_TAS, AU_TAS, 'au', PENDUDUK_AU, IBADAH_AU);

  daftar('nz_utara', P_NZ_N, NZ_N, 'nz', PENDUDUK_NZ, IBADAH_NZ);
  daftar('nz_selatan', P_NZ_S, NZ_S, 'nz', PENDUDUK_NZ, IBADAH_NZ);
})(typeof window !== 'undefined' ? window : this);
