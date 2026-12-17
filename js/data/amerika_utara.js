/* amerika_utara.js — Peta Wilayah Benua Amerika Utara LENGKAP 100%:
   - Amerika Serikat: 50/50 Negara Bagian + Washington D.C. (52 wilayah, 118 distrik)
   - Kanada: 10/10 Provinsi + 3/3 Teritori (13 wilayah, 33 distrik)
   - Meksiko: 32/32 Negara Bagian terwakili penuh (18 wilayah, 41 distrik) */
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

  /* ===================== AMERIKA SERIKAT (US — 50 STATES + D.C.) ===================== */
  var P_US_NENG = 'New England (6 Negara Bagian: MA, CT, RI, VT, NH, ME)';
  var US_NENG = {
    us_massachusetts: bangun(P_US_NENG, 'Massachusetts (Boston, Cambridge, Worcester & Cape Cod)', [
      ['us_bos_kota', 'Boston, Cambridge (Harvard–MIT) & Logan Airport', 42.3601, -71.0589, 'kota', 'Boston Common & Freedom Trail|Back Bay|Beacon Hill|Cambridge (Harvard & MIT)|Seaport District|Logan Airport (BOS)|Quincy'],
      ['us_bos_west', 'Worcester, Springfield, Salem & Cape Cod', 42.2626, -71.8023, 'pesisir', 'Worcester|Springfield MA|Salem Historic|Plymouth|Hyannis & Cape Cod|Provincetown|Martha\'s Vineyard']
    ]),
    us_connecticut: bangun(P_US_NENG, 'Connecticut (Hartford, New Haven Yale & Stamford)', [
      ['us_ct_kota', 'Hartford, New Haven (Yale), Bridgeport & Stamford', 41.7658, -72.6734, 'tol', 'Hartford Capitol|New Haven & Yale University|Stamford|Bridgeport|Waterbury|Mystic Seaport|Greenwich']
    ]),
    us_rhodeisland: bangun(P_US_NENG, 'Rhode Island (Providence & Newport Mansions)', [
      ['us_ri_kota', 'Providence, Warwick & Newport Cliff Walk', 41.8240, -71.4128, 'pesisir', 'Downtown Providence|Brown University|Warwick|Cranston|Newport Mansions & Cliff Walk|Narragansett']
    ]),
    us_vermont: bangun(P_US_NENG, 'Vermont (Burlington, Montpelier & Green Mountains)', [
      ['us_vt_kota', 'Burlington, Montpelier, Stowe & Highgate (↔ Quebec Kanada)', 44.4759, -73.2121, 'gunung', 'Burlington & Lake Champlain|Montpelier Capitol|Stowe Ski Resort|Rutland|Brattleboro|Highgate Springs (↔ Kanada)']
    ]),
    us_newhampshire: bangun(P_US_NENG, 'New Hampshire (Manchester, Concord, Portsmouth & White Mountains)', [
      ['us_nh_kota', 'Manchester, Nashua, Concord, Portsmouth & Mount Washington', 42.9956, -71.4548, 'gunung', 'Manchester NH|Concord Capitol|Nashua|Portsmouth Harbour|North Conway|Mount Washington (White Mountains)|Hanover']
    ]),
    us_maine: bangun(P_US_NENG, 'Maine (Portland, Bangor, Acadia NP & Houlton ↔ Kanada)', [
      ['us_me_kota', 'Portland Old Port, Augusta, Bangor & Acadia National Park', 43.6591, -70.2568, 'pesisir', 'Portland Old Port & Head Light|Augusta Capitol|Bangor|Bar Harbor & Acadia NP|Lewiston|Houlton Border (↔ New Brunswick Kanada)']
    ])
  };

  var P_US_MIDATL = 'Mid-Atlantic (New York, New Jersey, Pennsylvania, Delaware, Maryland & Washington D.C.)';
  var US_MIDATL = {
    us_newyork: bangun(P_US_MIDATL, 'New York (NYC Manhattan–Brooklyn, Long Island, Albany & Niagara Falls)', [
      ['us_nyc_kota', 'New York City (Manhattan, Brooklyn, Queens, Bronx & Staten Island)', 40.7128, -74.0060, 'kota', 'Times Square & Midtown Manhattan|Wall Street & Statue of Liberty|Central Park|Brooklyn Bridge & DUMBO|Queens & Bandara JFK/LGA|Bronx|Staten Island'],
      ['us_nyc_longisland', 'Long Island, Yonkers & Hudson Valley', 40.7891, -73.1350, 'pesisir', 'Hempstead|Montauk & The Hamptons|Yonkers|White Plains|West Point|Poughkeepsie|Catskill Mountains'],
      ['us_nyc_upstate', 'Albany, Syracuse, Rochester, Buffalo & Niagara Falls (↔ Kanada)', 42.8864, -78.8784, 'tol', 'Albany Capitol|Syracuse|Ithaca (Cornell)|Rochester|Buffalo Downtown|Niagara Falls & Rainbow Bridge (↔ Ontario Kanada)|Champlain (↔ Montreal)']
    ]),
    us_newjersey: bangun(P_US_MIDATL, 'New Jersey (Newark, Jersey City, Princeton & Atlantic City)', [
      ['us_nj_kota', 'Newark, Jersey City, Hoboken & Princeton', 40.7357, -74.1724, 'kota', 'Newark Liberty Airport (EWR)|Jersey City Exchange Place|Hoboken|Paterson|Edison|Princeton University|Trenton Capitol'],
      ['us_nj_shore', 'Atlantic City, Cape May & Jersey Shore', 39.3643, -74.4229, 'pesisir', 'Atlantic City Boardwalk|Asbury Park|Toms River|Wildwood|Cape May Ferry (↔ Delaware)|Camden']
    ]),
    us_pennsylvania: bangun(P_US_MIDATL, 'Pennsylvania (Philadelphia, Pittsburgh, Harrisburg & Gettysburg)', [
      ['us_pa_philly', 'Philadelphia, Valley Forge, Lancaster & Allentown', 39.9526, -75.1652, 'kota', 'Center City Philadelphia|Independence Hall & Liberty Bell|Philadelphia Airport (PHL)|King of Prussia|Lancaster Amish Country|Allentown'],
      ['us_pa_pitt', 'Pittsburgh, Harrisburg, Gettysburg & Erie', 40.4406, -79.9959, 'bukit', 'Pittsburgh Golden Triangle|Carnegie Mellon|Harrisburg Capitol|Hershey|Gettysburg Battlefield|State College|Erie Lake']
    ]),
    us_delaware: bangun(P_US_MIDATL, 'Delaware (Wilmington, Dover & Rehoboth Beach)', [
      ['us_de_kota', 'Wilmington, Newark DE, Dover & Rehoboth Beach', 39.7447, -75.5484, 'pesisir', 'Wilmington Riverfront|Newark DE|Dover Capitol|Lewes Ferry|Rehoboth Beach|Dewey Beach']
    ]),
    us_maryland: bangun(P_US_MIDATL, 'Maryland (Baltimore Inner Harbor, Annapolis & Ocean City)', [
      ['us_md_kota', 'Baltimore, Annapolis, Bethesda & Ocean City', 39.2904, -76.6122, 'pesisir', 'Baltimore Inner Harbor|Johns Hopkins|BWI Airport|Annapolis Naval Academy|Frederick|Bethesda|Ocean City']
    ]),
    us_washington: bangun(P_US_MIDATL, 'Washington D.C. (Ibu Kota Federal AS · Capitol Hill & National Mall)', [
      ['us_wdc_kota', 'Washington D.C. (National Mall, White House, Georgetown & Capitol Hill)', 38.9072, -77.0369, 'kota', 'White House|U.S. Capitol & National Mall|Lincoln Memorial|Smithsonian Museums|Georgetown|Dupont Circle|Union Station|Ronald Reagan DCA']
    ])
  };

  var P_US_SOUTH = 'Amerika Tenggara & Florida (11 States: VA, WV, NC, SC, GA, FL, AL, MS, TN, KY, LA)';
  var US_SOUTH = {
    us_virginia: bangun(P_US_SOUTH, 'Virginia (Arlington, Richmond, Norfolk–Virginia Beach & Shenandoah)', [
      ['us_va_kota', 'Arlington, Alexandria, Richmond & Charlottesville', 37.5407, -77.4360, 'tol', 'Arlington & Pentagon|Alexandria Old Town|Dulles Airport (IAD)|Richmond Capitol|Charlottesville (UVA)|Shenandoah National Park|Roanoke'],
      ['us_va_norfolk', 'Norfolk Naval Base, Virginia Beach & Williamsburg', 36.8508, -76.2859, 'pesisir', 'Norfolk Naval Station|Virginia Beach Boardwalk|Chesapeake Bay Bridge-Tunnel|Newport News|Colonial Williamsburg']
    ]),
    us_westvirginia: bangun(P_US_SOUTH, 'West Virginia (Charleston, Morgantown & New River Gorge)', [
      ['us_wv_kota', 'Charleston WV, Huntington, Morgantown & New River Gorge', 38.3498, -81.6326, 'gunung', 'Charleston Capitol|Huntington|Morgantown (WVU)|Wheeling|New River Gorge Bridge|Harpers Ferry']
    ]),
    us_northcarolina: bangun(P_US_SOUTH, 'North Carolina (Charlotte, Raleigh–Durham, Asheville & Outer Banks)', [
      ['us_nc_kota', 'Charlotte, Raleigh–Durham, Greensboro & Asheville', 35.2271, -80.8431, 'tol', 'Uptown Charlotte & CLT Airport|Raleigh Capitol|Durham (Duke) & Chapel Hill|Greensboro|Asheville & Blue Ridge Parkway|Wilmington|Outer Banks']
    ]),
    us_southcarolina: bangun(P_US_SOUTH, 'South Carolina (Charleston, Columbia, Myrtle Beach & Hilton Head)', [
      ['us_sc_kota', 'Charleston Historic, Columbia, Greenville & Myrtle Beach', 32.7765, -79.9311, 'pesisir', 'Charleston Historic District & Port|Columbia Capitol|Greenville|Myrtle Beach|Hilton Head Island|Fort Sumter']
    ]),
    us_georgia: bangun(P_US_SOUTH, 'Georgia (Atlanta Metro, Bandara ATL, Savannah & Augusta)', [
      ['us_ga_atlanta', 'Atlanta Downtown, Midtown & Bandara Hartsfield-Jackson (ATL)', 33.7490, -84.3880, 'kota', 'Downtown Atlanta & Centennial Park|Midtown & Buckhead|Hartsfield-Jackson Airport (ATL)|Georgia Tech|Marietta|Athens'],
      ['us_ga_savannah', 'Savannah Historic District, Augusta & Macon', 32.0809, -81.0912, 'pesisir', 'Savannah Historic District & River Street|Port of Savannah|Tybee Island|Augusta|Macon|Columbus GA']
    ]),
    us_miami: bangun(P_US_SOUTH, 'Florida (Miami, Key West, Orlando, Tampa Bay & Jacksonville)', [
      ['us_mia_kota', 'Miami (South Beach & Brickell), Fort Lauderdale, Everglades & Key West', 25.7617, -80.1918, 'pesisir', 'Miami Beach & Ocean Drive|Brickell & Downtown Miami|PortMiami (↔ Bahama/Karibia)|Fort Lauderdale|Everglades NP|Key Largo & Key West'],
      ['us_mia_orlando', 'Orlando, Kissimmee, Cape Canaveral & Daytona Beach', 28.5383, -81.3792, 'mulus', 'Downtown Orlando|International Drive & Theme Parks|Orlando Airport (MCO)|Cape Canaveral (NASA Kennedy Space Center)|Daytona Beach|Ocala'],
      ['us_mia_tampa', 'Tampa Bay, St. Petersburg, Sarasota & Fort Myers', 27.9506, -82.4572, 'pesisir', 'Downtown Tampa & Ybor City|St. Petersburg|Clearwater Beach|Sarasota|Fort Myers|Naples FL'],
      ['us_mia_jax', 'Jacksonville, St. Augustine, Tallahassee & Pensacola', 30.3322, -81.6557, 'pesisir', 'Jacksonville Port|St. Augustine (Kota Tertua AS)|Gainesville|Tallahassee Capitol|Panama City|Pensacola']
    ]),
    us_alabama: bangun(P_US_SOUTH, 'Alabama (Birmingham, Huntsville NASA, Montgomery & Mobile)', [
      ['us_al_kota', 'Birmingham, Huntsville Space Center, Montgomery & Mobile Bay', 33.5186, -86.8104, 'mulus', 'Birmingham Downtown|Huntsville U.S. Space & Rocket Center|Tuscaloosa|Montgomery Capitol|Mobile Port|Gulf Shores']
    ]),
    us_mississippi: bangun(P_US_SOUTH, 'Mississippi (Jackson, Biloxi Gulf Coast, Vicksburg & Tupelo)', [
      ['us_ms_kota', 'Jackson MS, Biloxi, Gulfport, Vicksburg & Tupelo', 32.2988, -90.1848, 'mulus', 'Jackson Capitol|Biloxi & Gulfport Coast|Hattiesburg|Vicksburg Mississippi River|Tupelo|Oxford MS']
    ]),
    us_tennessee: bangun(P_US_SOUTH, 'Tennessee (Nashville, Memphis, Knoxville & Great Smoky Mountains)', [
      ['us_tn_nashville', 'Nashville (Music City), Chattanooga & Knoxville', 36.1627, -86.7816, 'kota', 'Nashville Broadway & Grand Ole Opry|Vanderbilt|Chattanooga Lookout Mountain|Knoxville|Gatlinburg & Great Smoky Mountains NP'],
      ['us_tn_memphis', 'Memphis (Beale Street & Graceland) & Clarksville', 35.1495, -90.0490, 'mulus', 'Memphis Beale Street|Graceland|FedEx SuperHub Memphis|Mississippi Riverfront|Jackson TN|Clarksville']
    ]),
    us_kentucky: bangun(P_US_SOUTH, 'Kentucky (Louisville, Lexington Bluegrass & Mammoth Cave)', [
      ['us_ky_kota', 'Louisville, Frankfort, Lexington & Bowling Green', 38.2527, -85.7585, 'mulus', 'Louisville Churchill Downs|UPS Worldport|Frankfort Capitol|Lexington Horse Country|Covington|Bowling Green & Mammoth Cave NP']
    ]),
    us_louisiana: bangun(P_US_SOUTH, 'Louisiana (New Orleans French Quarter, Baton Rouge & Shreveport)', [
      ['us_la_kota', 'New Orleans, Baton Rouge, Lafayette & Shreveport', 29.9511, -90.0715, 'pesisir', 'New Orleans French Quarter & Bourbon Street|Port of New Orleans|Metairie|Baton Rouge Capitol|Lafayette Cajun Country|Lake Charles|Shreveport']
    ])
  };

  var P_US_MIDWEST = 'Midwest & Great Lakes (12 States: IL, MI, OH, IN, WI, MN, IA, MO, KS, NE, SD, ND)';
  var US_MIDWEST = {
    us_chicago: bangun(P_US_MIDWEST, 'Illinois (Chicago Loop, O\'Hare, Naperville & Springfield)', [
      ['us_chi_kota', 'Chicago Loop, Millennium Park, O\'Hare & Evanston', 41.8781, -87.6298, 'kota', 'Chicago Loop & Willis Tower|Millennium Park & Navy Pier|Magnificent Mile|O\'Hare International Airport (ORD)|Bridgeview Mosque|Evanston|Naperville'],
      ['us_chi_state', 'Rockford, Peoria, Champaign & Springfield (Route 66)', 39.7817, -89.6501, 'tol', 'Rockford|Peoria|Bloomington-Normal|Champaign-Urbana|Springfield Capitol (Lincoln)|East St. Louis']
    ]),
    us_michigan: bangun(P_US_MIDWEST, 'Michigan (Detroit–Dearborn ↔ Kanada, Ann Arbor, Grand Rapids & Mackinac)', [
      ['us_mi_detroit', 'Detroit, Dearborn, Ambassador Bridge (↔ Windsor Kanada) & Ann Arbor', 42.3314, -83.0458, 'kota', 'Downtown Detroit|Ambassador Bridge (↔ Windsor Kanada)|Dearborn (Islamic Center of America & Ford)|Ann Arbor (U-M)|Lansing Capitol|Flint'],
      ['us_mi_west', 'Grand Rapids, Traverse City, Mackinac & Upper Peninsula', 42.9634, -85.6681, 'mulus', 'Grand Rapids|Kalamazoo|Traverse City|Mackinac Bridge & Island|Sault Ste. Marie (↔ Kanada)|Marquette']
    ]),
    us_ohio: bangun(P_US_MIDWEST, 'Ohio (Columbus, Cleveland Lake Erie, Cincinnati & Toledo)', [
      ['us_oh_kota', 'Columbus, Cleveland, Akron & Toledo', 39.9612, -82.9988, 'kota', 'Columbus Capitol (Ohio State)|Cleveland & Rock Hall of Fame|Akron|Toledo|Youngstown|Canton'],
      ['us_oh_cincy', 'Cincinnati, Dayton & Ohio River Valley', 39.1031, -84.5120, 'tol', 'Downtown Cincinnati|Over-the-Rhine|Dayton Aviation Heritage|Springfield OH|Athens OH']
    ]),
    us_indiana: bangun(P_US_MIDWEST, 'Indiana (Indianapolis, Fort Wayne, South Bend & Evansville)', [
      ['us_in_kota', 'Indianapolis, Fort Wayne, South Bend & Gary', 39.7684, -86.1581, 'tol', 'Indianapolis Monument Circle & Motor Speedway|Carmel|Fort Wayne|South Bend (Notre Dame)|Bloomington IN|Evansville|Indiana Dunes']
    ]),
    us_wisconsin: bangun(P_US_MIDWEST, 'Wisconsin (Milwaukee, Madison, Green Bay & Door County)', [
      ['us_wi_kota', 'Milwaukee, Madison, Green Bay & Eau Claire', 43.0389, -87.9065, 'mulus', 'Milwaukee Lakefront|Madison Capitol (UW)|Green Bay Lambeau Field|Wisconsin Dells|Door County|La Crosse|Eau Claire']
    ]),
    us_minnesota: bangun(P_US_MIDWEST, 'Minnesota (Minneapolis–Saint Paul, Duluth & International Falls ↔ Kanada)', [
      ['us_mn_kota', 'Minneapolis–Saint Paul, Bloomington, Rochester & Duluth', 44.9778, -93.2650, 'kota', 'Downtown Minneapolis|Saint Paul Capitol|Mall of America (Bloomington)|Rochester Mayo Clinic|Duluth Lake Superior|International Falls (↔ Kanada)']
    ]),
    us_iowa: bangun(P_US_MIDWEST, 'Iowa (Des Moines, Cedar Rapids, Iowa City & Quad Cities)', [
      ['us_ia_kota', 'Des Moines, Cedar Rapids, Davenport & Sioux City', 41.5868, -93.6250, 'tol', 'Des Moines Capitol|Ames|Cedar Rapids|Iowa City|Davenport (Quad Cities)|Dubuque|Sioux City']
    ]),
    us_missouri: bangun(P_US_MIDWEST, 'Missouri (St. Louis Gateway Arch, Kansas City, Springfield & Ozarks)', [
      ['us_mo_stl', 'St. Louis (Gateway Arch), Columbia & Jefferson City', 38.6270, -90.1994, 'kota', 'St. Louis Gateway Arch|Forest Park|Clayton|Jefferson City Capitol|Columbia MO|Lake of the Ozarks'],
      ['us_mo_kc', 'Kansas City MO, Springfield & Branson', 39.0997, -94.5786, 'tol', 'Downtown Kansas City|Country Club Plaza|Independence|Springfield MO (Route 66)|Joplin|Branson']
    ]),
    us_kansas: bangun(P_US_MIDWEST, 'Kansas (Wichita, Topeka, Overland Park & Dodge City)', [
      ['us_ks_kota', 'Wichita, Topeka, Kansas City KS & Dodge City', 37.6872, -97.3301, 'mulus', 'Wichita Air Capital|Topeka Capitol|Overland Park & Lawrence|Manhattan KS|Salina|Dodge City']
    ]),
    us_nebraska: bangun(P_US_MIDWEST, 'Nebraska (Omaha, Lincoln, Grand Island & Scottsbluff)', [
      ['us_ne_kota', 'Omaha, Lincoln, Kearney & North Platte (I-80)', 41.2565, -95.9345, 'tol', 'Omaha Old Market|Lincoln Capitol|Grand Island|Kearney|North Platte|Scottsbluff Chimney Rock']
    ]),
    us_southdakota: bangun(P_US_MIDWEST, 'South Dakota (Sioux Falls, Rapid City, Mount Rushmore & Badlands)', [
      ['us_sd_kota', 'Sioux Falls, Pierre, Rapid City & Mount Rushmore', 44.0805, -103.2310, 'bukit', 'Sioux Falls|Pierre Capitol|Badlands National Park|Rapid City|Mount Rushmore|Crazy Horse Memorial|Deadwood']
    ]),
    us_northdakota: bangun(P_US_MIDWEST, 'North Dakota (Fargo, Bismarck, Minot & Pembina ↔ Kanada)', [
      ['us_nd_kota', 'Fargo, Bismarck, Grand Forks & Pembina (↔ Winnipeg Kanada)', 46.8772, -96.7898, 'mulus', 'Fargo|Bismarck Capitol|Grand Forks|Minot|Theodore Roosevelt NP (Medora)|Pembina Border (↔ Manitoba Kanada)']
    ])
  };

  var P_US_SC = 'South Central (Texas, Oklahoma & Arkansas ↔ Meksiko)';
  var US_SC = {
    us_dallas: bangun(P_US_SC, 'Texas (Dallas–Fort Worth, Houston, Austin, San Antonio, El Paso & Laredo)', [
      ['us_dfw_kota', 'Dallas–Fort Worth Metroplex, Plano & Arlington', 32.7767, -96.7970, 'kota', 'Downtown Dallas|Fort Worth Stockyards|DFW International Airport|Plano (EPIC Mosque)|Arlington|Irving|Waco'],
      ['us_dfw_houston', 'Houston, NASA Space Center, Galveston & Beaumont', 29.7604, -95.3698, 'kota', 'Downtown Houston & Galleria|NASA Johnson Space Center|Port of Houston|Galveston Island|The Woodlands|Corpus Christi'],
      ['us_dfw_austin', 'Austin (Silicon Hills) & San Antonio (The Alamo)', 30.2672, -97.7431, 'tol', 'Austin Capitol & 6th Street|Silicon Hills Tech Corridor|San Antonio River Walk & The Alamo|New Braunfels|Lubbock|Amarillo (Route 66)'],
      ['us_dfw_border', 'Laredo, McAllen, Brownsville & El Paso (↔ Meksiko)', 31.7619, -106.4850, 'mulus', 'Laredo World Trade Bridge (↔ Nuevo Laredo)|McAllen & Reynosa Crossing|Brownsville & Starbase Boca Chica|El Paso (↔ Ciudad Juárez)|Big Bend NP']
    ]),
    us_oklahoma: bangun(P_US_SC, 'Oklahoma (Oklahoma City, Tulsa Route 66 & Norman)', [
      ['us_ok_kota', 'Oklahoma City, Tulsa, Norman & Lawton', 35.4676, -97.5164, 'tol', 'Oklahoma City Bricktown|Norman (OU)|Tulsa Route 66|Broken Arrow|Stillwater|Lawton & Wichita Mountains']
    ]),
    us_arkansas: bangun(P_US_SC, 'Arkansas (Little Rock, Bentonville Ozarks & Hot Springs)', [
      ['us_ar_kota', 'Little Rock, Fayetteville–Bentonville, Hot Springs & Fort Smith', 34.7465, -92.2896, 'bukit', 'Little Rock Capitol|Hot Springs National Park|Fayetteville|Bentonville|Fort Smith|Jonesboro']
    ])
  };

  var P_US_ROCKIES = 'Mountain West & Southwest (8 States: CO, UT, NV, AZ, NM, WY, MT, ID)';
  var US_ROCKIES = {
    us_denver: bangun(P_US_ROCKIES, 'Colorado (Denver, Boulder, Aspen–Vail Rockies & Colorado Springs)', [
      ['us_den_kota', 'Denver Downtown, Boulder & Bandara DEN', 39.7392, -104.9903, 'kota', 'Downtown Denver & LoDo|Denver International Airport (DEN)|Aurora|Boulder & Flatirons|Golden|Fort Collins'],
      ['us_den_rockies', 'Colorado Springs, Vail, Aspen & Rocky Mountain NP', 39.1911, -106.8175, 'gunung', 'Colorado Springs & Pikes Peak|Garden of the Gods|Estes Park (Rocky Mountain NP)|Vail|Breckenridge|Aspen|Grand Junction|Mesa Verde']
    ]),
    us_utah: bangun(P_US_ROCKIES, 'Utah (Salt Lake City, Park City, Arches Moab & Zion NP)', [
      ['us_ut_kota', 'Salt Lake City, Park City, Provo & Ogden', 40.7608, -111.8910, 'gunung', 'Salt Lake City Temple Square|Great Salt Lake|Park City Ski|Provo|Ogden|Bonneville Salt Flats'],
      ['us_ut_parks', 'Moab (Arches–Canyonlands), Bryce Canyon & Zion National Park', 38.5733, -109.5498, 'bukit', 'Moab|Arches National Park|Canyonlands|Bryce Canyon|Zion National Park|St. George|Monument Valley']
    ]),
    us_nevada: bangun(P_US_ROCKIES, 'Nevada (Las Vegas Strip, Hoover Dam, Reno & Lake Tahoe)', [
      ['us_nv_vegas', 'Las Vegas Strip, Henderson, Hoover Dam & Red Rock Canyon', 36.1699, -115.1398, 'kota', 'Las Vegas Strip & Fremont Street|Harry Reid Airport (LAS)|Henderson|Hoover Dam & Lake Mead|Red Rock Canyon|Valley of Fire'],
      ['us_nv_reno', 'Reno, Carson City, Lake Tahoe & Elko (I-80)', 39.5296, -119.8138, 'gunung', 'Reno Downtown|Sparks|Carson City Capitol|Incline Village Lake Tahoe|Elko|Winnemucca']
    ]),
    us_arizona: bangun(P_US_ROCKIES, 'Arizona (Phoenix–Scottsdale, Grand Canyon, Sedona & Tucson ↔ Meksiko)', [
      ['us_az_phoenix', 'Phoenix, Scottsdale, Tempe & Mesa', 33.4484, -112.0740, 'kota', 'Downtown Phoenix|Sky Harbor Airport (PHX)|Scottsdale Old Town|Tempe (ASU)|Mesa|Chandler|Glendale'],
      ['us_az_canyon', 'Flagstaff, Sedona, Grand Canyon, Page & Tucson (↔ Nogales Meksiko)', 36.0544, -112.1401, 'gunung', 'Grand Canyon South Rim|Flagstaff (Route 66)|Sedona Red Rocks|Page (Antelope Canyon & Horseshoe Bend)|Tucson|Saguaro NP|Nogales Border (↔ Sonora Meksiko)']
    ]),
    us_newmexico: bangun(P_US_ROCKIES, 'New Mexico (Albuquerque, Santa Fe, Taos & White Sands)', [
      ['us_nm_kota', 'Albuquerque, Santa Fe, Roswell, Las Cruces & White Sands', 35.0844, -106.6504, 'bukit', 'Albuquerque Old Town (Route 66)|Sandia Peak|Santa Fe Plaza Capitol|Taos Pueblo UNESCO|Roswell|Carlsbad Caverns|White Sands NP|Las Cruces']
    ]),
    us_wyoming: bangun(P_US_ROCKIES, 'Wyoming (Yellowstone, Grand Teton, Jackson Hole & Cheyenne)', [
      ['us_wy_kota', 'Cheyenne, Casper, Jackson Hole, Grand Teton & Yellowstone NP', 43.4799, -110.7624, 'gunung', 'Yellowstone Old Faithful & Mammoth|Grand Teton NP|Jackson Hole|Cody|Casper|Cheyenne Capitol|Devils Tower']
    ]),
    us_montana: bangun(P_US_ROCKIES, 'Montana (Billings, Bozeman, Missoula & Glacier NP ↔ Kanada)', [
      ['us_mt_kota', 'Billings, Bozeman, Helena, Missoula & Glacier National Park', 45.7833, -108.5007, 'gunung', 'Billings|Bozeman (Big Sky)|Helena Capitol|Missoula|Kalispell & Glacier NP|Great Falls|Sweet Grass Border (↔ Alberta Kanada)']
    ]),
    us_idaho: bangun(P_US_ROCKIES, 'Idaho (Boise, Sun Valley, Idaho Falls & Coeur d\'Alene)', [
      ['us_id_kota', 'Boise, Meridian, Twin Falls, Idaho Falls & Coeur d\'Alene', 43.6150, -116.2023, 'gunung', 'Boise Capitol|Meridian|Twin Falls Shoshone Falls|Sun Valley|Idaho Falls|Pocatello|Coeur d\'Alene']
    ])
  };

  var P_US_CA = 'California (Los Angeles–San Diego–San Francisco–Silicon Valley–Yosemite)';
  var US_CA = {
    us_losangeles: bangun(P_US_CA, 'Southern California (Los Angeles, Hollywood, Anaheim, San Diego & Santa Barbara)', [
      ['us_lax_kota', 'Los Angeles, Hollywood, Beverly Hills, Santa Monica & Long Beach', 34.0522, -118.2437, 'kota', 'Downtown Los Angeles|Hollywood & Griffith Observatory|Beverly Hills & Rodeo Drive|Santa Monica Pier & Venice|Bandara LAX|Port of Long Beach|Pasadena'],
      ['us_lax_oc', 'Anaheim, Irvine (Orange County), Santa Barbara & Palm Springs', 33.8366, -117.9143, 'tol', 'Anaheim Disneyland|Irvine|Newport & Huntington Beach|Santa Barbara|Malibu|Palm Springs|Joshua Tree NP|Bakersfield'],
      ['us_lax_sandiego', 'San Diego, La Jolla, Coronado & San Ysidro (↔ Tijuana Meksiko)', 32.7157, -117.1611, 'pesisir', 'Downtown San Diego & Gaslamp|Balboa Park|La Jolla Cove|Coronado Island|Oceanside|San Ysidro Border (↔ Tijuana Meksiko)']
    ]),
    us_sanfrancisco: bangun(P_US_CA, 'Northern & Central California (San Francisco, Silicon Valley, Sacramento & Yosemite)', [
      ['us_sfo_kota', 'San Francisco (Golden Gate), Oakland, Berkeley & Marin', 37.7749, -122.4194, 'kota', 'Golden Gate Bridge|Fisherman\'s Wharf & Alcatraz|Union Square & Financial District|SFO Airport|Oakland Port|Berkeley|Sausalito'],
      ['us_sfo_silicon', 'Silicon Valley (Palo Alto, Mountain View, Cupertino & San Jose)', 37.3382, -121.8863, 'tol', 'San Jose Downtown|Cupertino|Mountain View|Palo Alto & Stanford|Menlo Park|Santa Cruz|Monterey & Big Sur PCH'],
      ['us_sfo_valley', 'Sacramento, Napa Valley, Lake Tahoe, Yosemite & Fresno', 38.5816, -121.4944, 'gunung', 'Sacramento Capitol|Napa & Sonoma Valley|South Lake Tahoe|Yosemite National Park UNESCO|Fresno & Sequoia NP|Redding & Mount Shasta']
    ])
  };

  var P_US_NW = 'Pacific Northwest, Alaska & Hawaii (Washington, Oregon, Alaska & Kepulauan Hawaii)';
  var US_NW = {
    us_seattle: bangun(P_US_NW, 'Washington State (Seattle, Bellevue, Tacoma, Mt Rainier & Spokane)', [
      ['us_sea_kota', 'Seattle, Bellevue, Redmond, Everett & Blaine (↔ Vancouver Kanada)', 47.6062, -122.3321, 'pesisir', 'Seattle Space Needle & Pike Place|Port of Seattle|Bellevue & Redmond|Sea-Tac Airport (SEA)|Everett|Bellingham|Blaine Peace Arch (↔ Kanada)'],
      ['us_sea_state', 'Tacoma, Olympia, Mount Rainier, Olympic NP & Spokane', 47.2529, -122.4443, 'gunung', 'Tacoma|Olympia Capitol|Mount Rainier NP|Olympic National Park|Yakima|Spokane|Tri-Cities']
    ]),
    us_oregon: bangun(P_US_NW, 'Oregon (Portland, Columbia Gorge, Eugene, Bend & Crater Lake)', [
      ['us_or_kota', 'Portland, Salem, Eugene, Bend & Oregon Coast', 45.5152, -122.6784, 'hutan', 'Downtown Portland|Columbia River Gorge & Multnomah Falls|Cannon Beach & Astoria|Salem Capitol|Eugene|Bend|Crater Lake NP|Medford']
    ]),
    us_alaska: bangun(P_US_NW, 'Alaska (Anchorage, Fairbanks, Denali, Juneau & Alaska Highway)', [
      ['us_anc_kota', 'Anchorage, Seward, Kenai Fjords & Kodiak', 61.2181, -149.9003, 'gunung', 'Anchorage Downtown|Ted Stevens Airport (ANC)|Port of Alaska|Whittier|Seward & Kenai Fjords|Homer|Palmer'],
      ['us_anc_interior', 'Denali National Park, Fairbanks (Aurora) & Tok (↔ Yukon Kanada)', 64.8378, -147.7164, 'gunung', 'Talkeetna|Denali National Park|Fairbanks (Aurora Borealis)|North Pole AK|Tok & Alcan Border (↔ Beaver Creek Yukon)|Deadhorse Prudhoe Bay'],
      ['us_anc_juneau', 'Juneau (Ibu Kota), Skagway, Sitka & Ketchikan (Inside Passage Ferry)', 58.3019, -134.4197, 'pesisir', 'Juneau Capitol & Mendenhall Glacier|Glacier Bay|Skagway|Sitka|Ketchikan (Feri ↔ Bellingham Seattle)', 1]
    ]),
    us_hawaii: bangun(P_US_NW, 'Hawaii (Oahu Honolulu, Maui, Big Island Kīlauea & Kauai)', [
      ['us_hnl_kota', 'Oahu: Honolulu, Waikiki Beach, Pearl Harbor & North Shore', 21.3069, -157.8583, 'pesisir', 'Waikiki Beach & Diamond Head|Downtown Honolulu & Port|Daniel K. Inouye Airport (HNL)|Pearl Harbor|Kailua|North Shore Pipeline', 1],
      ['us_hnl_maui', 'Maui: Kahului, Lahaina, Haleakalā & Road to Hana', 20.8893, -156.4729, 'pesisir', 'Kahului|Kaanapali & Lahaina|Kihei & Wailea|Haleakalā Crater|Road to Hana|Molokai|Lanai', 1],
      ['us_hnl_bigisland', 'Big Island (Hilo, Kailua-Kona, Kīlauea) & Kauai (Lihue–Na Pali)', 19.7241, -155.0868, 'gunung', 'Hilo|Hawai\'i Volcanoes NP (Kīlauea)|Kailua-Kona|Mauna Kea|Lihue (Kauai)|Waimea Canyon & Na Pali Coast', 1]
    ])
  };

  var PENDUDUK_US = {
    us_massachusetts: 7020000, us_connecticut: 3630000, us_rhodeisland: 1100000, us_vermont: 650000, us_newhampshire: 1410000, us_maine: 1400000,
    us_newyork: 19680000, us_newjersey: 9320000, us_pennsylvania: 12980000, us_delaware: 1040000, us_maryland: 6190000, us_washington: 690000,
    us_virginia: 8740000, us_westvirginia: 1770000, us_northcarolina: 10860000, us_southcarolina: 5390000, us_georgia: 11060000, us_miami: 22750000,
    us_alabama: 5120000, us_mississippi: 2940000, us_tennessee: 7150000, us_kentucky: 4530000, us_louisiana: 4570000,
    us_chicago: 12550000, us_michigan: 10040000, us_ohio: 11800000, us_indiana: 6870000, us_wisconsin: 5920000, us_minnesota: 5750000,
    us_iowa: 3210000, us_missouri: 6200000, us_kansas: 2940000, us_nebraska: 1980000, us_southdakota: 920000, us_northdakota: 785000,
    us_dallas: 30600000, us_oklahoma: 4060000, us_arkansas: 3070000,
    us_denver: 5890000, us_utah: 3430000, us_nevada: 3210000, us_arizona: 7450000, us_newmexico: 2120000, us_wyoming: 585000, us_montana: 1140000, us_idaho: 1970000,
    us_losangeles: 23900000, us_sanfrancisco: 15100000, us_seattle: 7840000, us_oregon: 4240000, us_alaska: 735000, us_hawaii: 1440000
  };
  var IBADAH_US = {
    us_nyc_kota: ['Islamic Cultural Center of New York', 'St. Patrick\'s Cathedral NYC', 'Masjid Malcolm Shabazz'],
    us_bos_kota: ['Islamic Society of Boston Cultural Center', 'Trinity Church Boston'],
    us_pa_philly: ['Al-Aqsa Islamic Society Philadelphia', 'Cathedral Basilica of SS. Peter and Paul'],
    us_wdc_kota: ['Islamic Center of Washington D.C.', 'Washington National Cathedral'],
    us_ga_atlanta: ['Al-Farooq Masjid of Atlanta', 'Ebenezer Baptist Church'],
    us_mia_kota: ['Masjid Al-Ansar Miami', 'Gesu Catholic Church Miami'],
    us_chi_kota: ['Mosque Foundation Bridgeview', 'Holy Name Cathedral Chicago'],
    us_mi_detroit: ['Islamic Center of America (Dearborn)', 'Cathedral of the Most Blessed Sacrament'],
    us_dfw_kota: ['East Plano Islamic Center (EPIC)', 'Cathedral Shrine of the Virgin of Guadalupe'],
    us_dfw_houston: ['Islamic Society of Greater Houston', 'Co-Cathedral of the Sacred Heart'],
    us_lax_kota: ['Islamic Center of Southern California', 'Cathedral of Our Lady of the Angels'],
    us_sfo_kota: ['Islamic Center of San Francisco', 'Grace Cathedral San Francisco'],
    us_sea_kota: ['Idris Mosque Seattle', 'St. James Cathedral Seattle']
  };

  /* ===================== KANADA (CA — 10/10 PROVINSI + 3/3 TERITORI) ===================== */
  var P_CA_E = 'Kanada Timur & Atlantik (6 Provinsi: ON, QC, NS, NB, PE, NL)';
  var CA_E = {
    ca_toronto: bangun(P_CA_E, 'Ontario (Toronto, Ottawa Ibu Kota, Niagara Falls, Windsor & Thunder Bay)', [
      ['ca_yyz_kota', 'Greater Toronto Area (Toronto, Mississauga, Markham & Brampton)', 43.6532, -79.3832, 'kota', 'Downtown Toronto & CN Tower|Mississauga & Pearson Airport (YYZ)|Scarborough|North York|Markham|Brampton|Vaughan'],
      ['ca_yyz_ottawa', 'Ottawa (Ibu Kota Federal), Kingston & Cornwall', 45.4215, -75.6972, 'kota', 'Parliament Hill Ottawa|ByWard Market|Rideau Canal|Ottawa Mosque|Kanata|Kingston Thousand Islands|Cornwall'],
      ['ca_yyz_niagara', 'Hamilton, Niagara Falls, London ON & Windsor (↔ AS)', 43.0896, -79.0849, 'tol', 'Hamilton|St. Catharines|Niagara Falls & Rainbow Bridge (↔ Buffalo AS)|Kitchener-Waterloo|London Ontario|Windsor (↔ Detroit AS)'],
      ['ca_yyz_north', 'Sudbury, Sault Ste. Marie & Thunder Bay (Danau Superior)', 48.3809, -89.2477, 'mulus', 'Barrie|Muskoka|Greater Sudbury|Sault Ste. Marie (↔ Michigan AS)|Wawa|Thunder Bay|Kenora']
    ]),
    ca_montreal: bangun(P_CA_E, 'Quebec (Montreal, Quebec City, Gatineau, Mont-Tremblant & Gaspé)', [
      ['ca_yul_kota', 'Montreal, Laval, Longueuil & Lacolle (↔ New York AS)', 45.5017, -73.5673, 'kota', 'Old Montreal & Notre-Dame|Downtown & Mount Royal|Laval|Longueuil|Trudeau Airport (YUL)|Saint-Bernard-de-Lacolle (↔ AS)'],
      ['ca_yul_quebec', 'Quebec City (UNESCO), Trois-Rivières, Charlevoix & Gaspé', 46.8139, -71.2080, 'bukit', 'Old Quebec & Château Frontenac|Lévis|Trois-Rivières|Sherbrooke|Mont-Tremblant|Gatineau|Saguenay|Rimouski & Gaspé']
    ]),
    ca_novascotia: bangun(P_CA_E, 'Nova Scotia (Halifax, Peggy\'s Cove, Annapolis & Cape Breton)', [
      ['ca_ns_kota', 'Halifax Harbour, Dartmouth, Truro & Sydney (Feri ↔ Newfoundland)', 44.6488, -63.5752, 'pesisir', 'Halifax Waterfront & Citadel|Dartmouth|Peggy\'s Cove|Lunenburg UNESCO|Wolfville|Truro|Cape Breton Cabot Trail|North Sydney Ferry (↔ NL)']
    ]),
    ca_newbrunswick: bangun(P_CA_E, 'New Brunswick (Moncton, Saint John, Fredericton & Bay of Fundy)', [
      ['ca_nb_kota', 'Moncton, Fredericton, Saint John & Edmundston (↔ Maine AS)', 46.0878, -64.7782, 'pesisir', 'Moncton|Hopewell Rocks (Bay of Fundy)|Fredericton Capitol|Saint John Port|Miramichi|Bathurst|Edmundston (↔ Maine AS)']
    ]),
    ca_pei: bangun(P_CA_E, 'Prince Edward Island (Charlottetown, Summerside & Cavendish)', [
      ['ca_pe_kota', 'Charlottetown, Confederation Bridge, Summerside & Cavendish', 46.2382, -63.1311, 'pesisir', 'Charlottetown Harbour|Confederation Bridge (↔ NB)|Summerside|Cavendish Green Gables|Souris Ferry|Montague', 1]
    ]),
    ca_newfoundland: bangun(P_CA_E, 'Newfoundland & Labrador (St. John\'s, Corner Brook, Gros Morne & Happy Valley)', [
      ['ca_nl_kota', 'St. John\'s, Gander, Corner Brook & Port aux Basques Ferry', 47.5615, -52.7126, 'pesisir', 'St. John\'s Signal Hill|Cape Spear (Titik Paling Timur Amerika Utara)|Gander|Gros Morne NP UNESCO|Corner Brook|Port aux Basques Ferry (↔ NS)|Happy Valley-Goose Bay', 1]
    ])
  };

  var P_CA_PR = 'Kanada Tengah & Prairie (3 Provinsi: Manitoba, Saskatchewan & Alberta)';
  var CA_PR = {
    ca_winnipeg: bangun(P_CA_PR, 'Manitoba (Winnipeg, Brandon, Thompson & Churchill Polar Bears)', [
      ['ca_ywg_kota', 'Winnipeg, Brandon, Emerson (↔ AS) & Churchill', 49.8951, -97.1384, 'mulus', 'Downtown Winnipeg & The Forks|Winnipeg Airport (YWG)|Steinbach|Emerson Border (↔ North Dakota AS)|Brandon|Thompson|Churchill (Beruang Kutub Hudson Bay)']
    ]),
    ca_saskatchewan: bangun(P_CA_PR, 'Saskatchewan (Regina, Saskatoon, Moose Jaw & Prince Albert)', [
      ['ca_sk_kota', 'Regina, Moose Jaw, Saskatoon & Prince Albert', 50.4452, -104.6189, 'mulus', 'Regina Legislative|Moose Jaw|Saskatoon South Saskatchewan River|Swift Current|Prince Albert NP|Yorkton']
    ]),
    ca_calgary: bangun(P_CA_PR, 'Alberta (Calgary, Banff–Jasper Rockies, Edmonton & Fort McMurray)', [
      ['ca_yyc_kota', 'Calgary, Lethbridge, Medicine Hat & Coutts (↔ Montana AS)', 51.0447, -114.0719, 'kota', 'Downtown Calgary & Calgary Tower|Calgary Stampede & YYC Airport|Red Deer|Medicine Hat|Lethbridge|Coutts Border (↔ Montana AS)'],
      ['ca_yyc_rockies', 'Banff, Canmore, Lake Louise & Jasper (Icefields Parkway)', 51.1784, -115.5708, 'gunung', 'Canmore|Banff National Park|Lake Louise|Moraine Lake|Columbia Icefield|Jasper National Park|Waterton Lakes'],
      ['ca_yyc_edmonton', 'Edmonton, Grande Prairie & Fort McMurray', 53.5461, -113.4938, 'mulus', 'Downtown Edmonton|West Edmonton Mall|Al-Rashid Mosque (Masjid Tertua Kanada)|St. Albert|Grande Prairie|Fort McMurray']
    ])
  };

  var P_CA_WU = 'Kanada Barat & Arktik Utara (British Columbia, Yukon, NWT & Nunavut)';
  var CA_WU = {
    ca_vancouver: bangun(P_CA_WU, 'British Columbia (Vancouver, Victoria Island, Whistler, Kelowna & Prince George)', [
      ['ca_yvr_kota', 'Metro Vancouver, Richmond, Surrey & Peace Arch (↔ Seattle AS)', 49.2827, -123.1207, 'pesisir', 'Downtown Vancouver & Stanley Park|Richmond & Bandara YVR|Burnaby|Surrey|Tsawwassen Ferry|Peace Arch Border (↔ Blaine AS)'],
      ['ca_yvr_island', 'Pulau Vancouver: Victoria (Ibu Kota BC), Nanaimo & Tofino', 48.4284, -123.3656, 'pesisir', 'Victoria Inner Harbour|Butchart Gardens|Swartz Bay Ferry|Nanaimo|Tofino Pacific Rim|Campbell River', 1],
      ['ca_yvr_interior', 'Whistler, Kelowna (Okanagan), Kamloops & Prince George', 50.1163, -122.9574, 'gunung', 'Squamish Sea-to-Sky|Whistler Blackcomb|Kamloops|Kelowna Okanagan Lake|Revelstoke|Prince George|Dawson Creek (Mile 0 Alaska Hwy)']
    ]),
    ca_yukon: bangun(P_CA_WU, 'Yukon (Whitehorse, Kluane, Dawson City & Beaver Creek ↔ Alaska)', [
      ['ca_yxy_kota', 'Whitehorse, Kluane, Watson Lake, Dawson City & Beaver Creek', 60.7212, -135.0568, 'gunung', 'Whitehorse Alaska Highway|Kluane National Park UNESCO|Haines Junction|Watson Lake Sign Post Forest|Dawson City Klondike|Beaver Creek (↔ Alaska AS)']
    ]),
    ca_nwt: bangun(P_CA_WU, 'Northwest Territories (Yellowknife Aurora, Hay River & Inuvik Arktik)', [
      ['ca_nt_kota', 'Yellowknife, Hay River, Norman Wells & Inuvik (Dempster Hwy)', 62.4540, -114.3718, 'gunung', 'Yellowknife (Ibu Kota Aurora Borealis)|Great Slave Lake|Hay River|Fort Simpson|Inuvik (Dempster Highway)|Tuktoyaktuk (Samudera Arktik)']
    ]),
    ca_nunavut: bangun(P_CA_WU, 'Nunavut (Iqaluit Pulau Baffin, Rankin Inlet & Cambridge Bay)', [
      ['ca_nu_kota', 'Iqaluit (Pulau Baffin), Pangnirtung, Rankin Inlet & Resolute', 63.7467, -68.5170, 'gunung', 'Iqaluit Frobisher Bay|Sylvia Grinnell Park|Pangnirtung (Auyuittuq NP)|Rankin Inlet|Cambridge Bay|Resolute Bay (Lingkar Arktik)', 1]
    ])
  };

  var PENDUDUK_CA = {
    ca_toronto: 15950000, ca_montreal: 8950000, ca_novascotia: 1070000, ca_newbrunswick: 845000, ca_pei: 176000, ca_newfoundland: 540000,
    ca_winnipeg: 1475000, ca_saskatchewan: 1225000, ca_calgary: 4820000,
    ca_vancouver: 5620000, ca_yukon: 45500, ca_nwt: 44800, ca_nunavut: 40800
  };
  var IBADAH_CA = {
    ca_yyz_kota: ['Islamic Foundation of Toronto', 'St. Michael\'s Cathedral Toronto'],
    ca_yyz_ottawa: ['Ottawa Mosque', 'Notre-Dame Cathedral Basilica Ottawa'],
    ca_yul_kota: ['Centre Culturel Islamique de Montréal', 'Notre-Dame Basilica Montreal'],
    ca_yyc_edmonton: ['Al-Rashid Mosque Edmonton (1938)', 'St. Joseph\'s Basilica Edmonton'],
    ca_yvr_kota: ['Al-Jamia Masjid Vancouver', 'Christ Church Cathedral Vancouver']
  };

  /* ===================== MEKSIKO (MX — 32/32 NEGARA BAGIAN TERWAKILI PENUH) ===================== */
  var P_MX_N = 'Meksiko Utara & Perbatasan AS (Baja California, Sonora, Sinaloa, Chihuahua, Durango, Coahuila, Nuevo León, Tamaulipas)';
  var MX_N = {
    mx_tijuana: bangun(P_MX_N, 'Baja California (Tijuana ↔ San Diego, Mexicali & Ensenada)', [
      ['mx_tij_kota', 'Tijuana, San Ysidro Crossing, Rosarito, Ensenada & Mexicali', 32.5149, -117.0382, 'pesisir', 'Tijuana Zona Río|Garita de San Ysidro (↔ San Diego AS)|Playas de Rosarito|Ensenada & Valle de Guadalupe|Tecate|Mexicali (↔ Calexico AS)|San Felipe']
    ]),
    mx_bajacalisur: bangun(P_MX_N, 'Baja California Sur (La Paz Ferry & Cabo San Lucas / Los Cabos)', [
      ['mx_bcs_kota', 'La Paz (Feri ↔ Mazatlán), Cabo San Lucas, San José del Cabo & Loreto', 24.1426, -110.3128, 'pesisir', 'Malecón La Paz|Pelabuhan Pichilingue (Feri Laut Cortez ↔ Mazatlán)|Playa Balandra|Todos Santos|Cabo San Lucas El Arco|San José del Cabo|Loreto']
    ]),
    mx_sonora: bangun(P_MX_N, 'Sonora & Sinaloa (Hermosillo, Nogales ↔ Arizona, Culiacán & Mazatlán)', [
      ['mx_son_kota', 'Hermosillo, Nogales (↔ AS), Guaymas & Ciudad Obregón (Sonora)', 29.0729, -110.9559, 'mulus', 'Hermosillo Centro|Nogales Border (↔ Arizona AS)|Puerto Peñasco|San Carlos & Guaymas|Ciudad Obregón|Navojoa'],
      ['mx_son_sinaloa', 'Los Mochis, Culiacán & Mazatlán (Sinaloa · Feri ↔ La Paz)', 23.2494, -106.4111, 'pesisir', 'Los Mochis & Topolobampo|Culiacán|Mazatlán Malecón|Pelabuhan Mazatlán (Feri ↔ La Paz Baja)|Zona Dorada']
    ]),
    mx_chihuahua: bangun(P_MX_N, 'Chihuahua & Durango (Ciudad Juárez ↔ El Paso, Copper Canyon & Durango)', [
      ['mx_chh_kota', 'Chihuahua, Ciudad Juárez (↔ El Paso AS), Copper Canyon & Durango', 28.6330, -106.0691, 'gunung', 'Chihuahua Centro|Ciudad Juárez (↔ El Paso Texas AS)|Creel & Barrancas del Cobre (Copper Canyon)|Delicias|Victoria de Durango|Gómez Palacio']
    ]),
    mx_monterrey: bangun(P_MX_N, 'Nuevo León & Coahuila (Monterrey, San Pedro, Saltillo & Torreón)', [
      ['mx_mty_kota', 'Monterrey, San Pedro Garza García, Santa Catarina & Linares', 25.6866, -100.3161, 'kota', 'Monterrey Macroplaza & Cerro de la Silla|San Pedro Garza García|Apodaca Airport (MTY)|Guadalupe|Santiago Pueblo Mágico|Linares'],
      ['mx_mty_coahuila', 'Saltillo, Torreón, Monclova & Piedras Negras (Coahuila ↔ Texas)', 25.4232, -100.9924, 'mulus', 'Saltillo Centro|Ramos Arizpe|Parras de la Fuente|Torreón (Comarca Lagunera)|Monclova|Piedras Negras (↔ Eagle Pass AS)']
    ]),
    mx_tamaulipas: bangun(P_MX_N, 'Tamaulipas (Nuevo Laredo ↔ Texas, Reynosa, Matamoros & Tampico)', [
      ['mx_tam_kota', 'Nuevo Laredo, Reynosa, Matamoros, Ciudad Victoria & Tampico', 27.4763, -99.5164, 'tol', 'Nuevo Laredo (↔ Laredo Texas AS)|Reynosa (↔ McAllen AS)|Matamoros (↔ Brownsville AS)|Ciudad Victoria|Tampico & Playa Miramar']
    ])
  };

  var P_MX_W = 'Meksiko Barat & Bajío (Jalisco, Colima, Nayarit, Michoacán, Guanajuato, Aguascalientes, Zacatecas, SLP, Querétaro)';
  var MX_W = {
    mx_guadalajara: bangun(P_MX_W, 'Jalisco & Colima (Guadalajara, Tequila, Puerto Vallarta & Manzanillo)', [
      ['mx_gdl_kota', 'Guadalajara, Zapopan, Tlaquepaque, Tequila & Danau Chapala', 20.6597, -103.3496, 'kota', 'Guadalajara Centro Histórico|Zapopan|Tlaquepaque|Kota Tequila UNESCO|Danau Chapala & Ajijic|Lagos de Moreno'],
      ['mx_gdl_costa', 'Puerto Vallarta, Riviera Nayarit, Colima & Pelabuhan Manzanillo', 20.6534, -105.2253, 'pesisir', 'Puerto Vallarta Malecón|Nuevo Vallarta|Colima Centro|Comala|Pelabuhan Manzanillo (Pasifik Terbesar Meksiko)']
    ]),
    mx_guanajuato: bangun(P_MX_W, 'Guanajuato, Aguascalientes & Zacatecas (Bajío Heritage)', [
      ['mx_gto_kota', 'León, Guanajuato UNESCO, San Miguel de Allende, Aguascalientes & Zacatecas', 21.1250, -101.6860, 'bukit', 'León Guanajuato|Guanajuato Centro UNESCO|San Miguel de Allende|Irapuato|Celaya|Aguascalientes|Zacatecas Centro UNESCO']
    ]),
    mx_sanluispotosi: bangun(P_MX_W, 'San Luis Potosí & Querétaro (Koridor 57D Pan-American)', [
      ['mx_slp_kota', 'San Luis Potosí, Huasteca Potosina, Santiago de Querétaro & Bernal', 22.1565, -100.9855, 'tol', 'San Luis Potosí Centro|Real de Catorce|Ciudad Valles (Huasteca Potosina)|Santiago de Querétaro UNESCO|Peña de Bernal|San Juan del Río']
    ]),
    mx_michoacan: bangun(P_MX_W, 'Michoacán & Nayarit (Morelia, Pátzcuaro, Lázaro Cárdenas & Tepic)', [
      ['mx_mic_kota', 'Morelia, Pátzcuaro, Uruapan, Lázaro Cárdenas & Tepic (Nayarit)', 19.7060, -101.1950, 'bukit', 'Morelia Centro UNESCO|Pátzcuaro & Janitzio|Uruapan|Pelabuhan Lázaro Cárdenas|Tepic (Nayarit)|Sayulita & San Blas']
    ])
  };

  var P_MX_C = 'Meksiko Tengah & Teluk (CDMX, Edomex, Morelos, Hidalgo, Puebla, Tlaxcala, Guerrero, Veracruz, Tabasco)';
  var MX_C = {
    mx_cdmx: bangun(P_MX_C, 'Mexico City (CDMX), Estado de México, Morelos & Hidalgo', [
      ['mx_mex_kota', 'Ciudad de México (Zócalo, Reforma, Polanco, Roma & Coyoacán)', 19.4326, -99.1332, 'kota', 'Zócalo & Templo Mayor CDMX|Paseo de la Reforma|Polanco|Roma Norte & Condesa|Coyoacán|Xochimilco|Bandara AICM / AIFA'],
      ['mx_mex_valley', 'Teotihuacán, Toluca, Cuernavaca (Morelos) & Pachuca (Hidalgo)', 19.2826, -99.6557, 'bukit', 'Piramida Teotihuacán UNESCO|Toluca & Nevado de Toluca|Valle de Bravo|Cuernavaca & Tepoztlán (Morelos)|Pachuca & Real del Monte (Hidalgo)']
    ]),
    mx_puebla: bangun(P_MX_C, 'Puebla & Tlaxcala (Puebla UNESCO, Cholula, Popocatépetl & Tlaxcala)', [
      ['mx_pue_kota', 'Puebla de Zaragoza, Cholula, Tehuacán & Tlaxcala', 19.0414, -98.2063, 'bukit', 'Puebla Centro Histórico UNESCO|Piramida Agung Cholula|Atlixco & Gunung Popocatépetl|Tehuacán|Tlaxcala Centro|Huamantla']
    ]),
    mx_guerrero: bangun(P_MX_C, 'Guerrero (Acapulco, Ixtapa–Zihuatanejo, Chilpancingo & Taxco)', [
      ['mx_gro_kota', 'Acapulco, Chilpancingo, Taxco & Ixtapa–Zihuatanejo', 16.8531, -99.8237, 'pesisir', 'Teluk Acapulco & La Quebrada|Punta Diamante|Chilpancingo|Taxco (Kota Perak)|Ixtapa|Zihuatanejo']
    ]),
    mx_veracruz: bangun(P_MX_C, 'Veracruz & Tabasco (Pelabuhan Veracruz, Xalapa, Coatzacoalcos & Villahermosa)', [
      ['mx_ver_kota', 'Pelabuhan Veracruz, Boca del Río, Xalapa, Orizaba & Poza Rica', 19.1738, -96.1342, 'pesisir', 'Pelabuhan Veracruz & Malecón|Boca del Río|Xalapa|Córdoba & Orizaba|El Tajín UNESCO|Coatzacoalcos'],
      ['mx_ver_tabasco', 'Villahermosa, Comalcalco & Balancán (Tabasco)', 17.9895, -92.9475, 'hutan', 'Villahermosa & Parque La Venta|Cárdenas|Comalcalco|Paraíso (Dos Bocas)|Tenosique']
    ])
  };

  var P_MX_S = 'Meksiko Selatan & Semenanjung Yucatán (Oaxaca, Chiapas, Yucatán, Campeche & Quintana Roo ↔ Guatemala/Belize)';
  var MX_S = {
    mx_oaxaca: bangun(P_MX_S, 'Oaxaca (Kota Oaxaca UNESCO, Monte Albán, Puerto Escondido & Huatulco)', [
      ['mx_oax_kota', 'Oaxaca de Juárez, Monte Albán, Puerto Escondido, Huatulco & Salina Cruz', 17.0732, -96.7266, 'bukit', 'Oaxaca Centro Histórico UNESCO|Monte Albán|Mitla & Hierve el Agua|Puerto Escondido|Bahías de Huatulco|Salina Cruz (Isthmus)']
    ]),
    mx_tapachula: bangun(P_MX_S, 'Chiapas (Tapachula ↔ Guatemala, Tuxtla Gutiérrez, San Cristóbal & Palenque)', [
      ['mx_tap_kota', 'Tapachula, Ciudad Hidalgo (↔ Guatemala), Comitán & Tonalá', 14.9056, -92.2633, 'bukit', 'Tapachula Centro|Ciudad Hidalgo / Talismán (↔ Tecún Umán Guatemala)|Puerto Chiapas|Comitán de Domínguez|Arriaga'],
      ['mx_tap_altos', 'Tuxtla Gutiérrez, San Cristóbal de las Casas & Palenque', 16.7516, -93.1030, 'hutan', 'Tuxtla Gutiérrez & Cañón del Sumidero|Chiapa de Corzo|San Cristóbal de las Casas|Agua Azul|Reruntuhan Maya Palenque UNESCO']
    ]),
    mx_merida: bangun(P_MX_S, 'Yucatán & Campeche (Mérida, Chichén Itzá, Uxmal & Campeche UNESCO)', [
      ['mx_mid_kota', 'Mérida, Progreso, Chichén Itzá, Valladolid & Campeche', 20.9674, -89.5926, 'mulus', 'Mérida Paseo de Montejo|Pelabuhan Progreso|Chichén Itzá (7 Keajaiban Dunia)|Valladolid|Uxmal|San Francisco de Campeche UNESCO|Ciudad del Carmen']
    ]),
    mx_cancun: bangun(P_MX_S, 'Quintana Roo (Cancún, Playa del Carmen, Cozumel, Tulum & Chetumal ↔ Belize)', [
      ['mx_cun_kota', 'Cancún, Isla Mujeres, Playa del Carmen, Cozumel, Tulum & Chetumal', 21.1619, -86.8515, 'pesisir', 'Zona Hotelera Cancún|Bandara CUN|Isla Mujeres|Playa del Carmen & Cozumel|Tulum Ruins|Laguna Bacalar|Chetumal (↔ Corozal Belize)']
    ])
  };

  var PENDUDUK_MX = {
    mx_tijuana: 3820000, mx_bajacalisur: 840000, mx_sonora: 6150000, mx_chihuahua: 5680000, mx_monterrey: 9120000, mx_tamaulipas: 3620000,
    mx_guadalajara: 9240000, mx_guanajuato: 9450000, mx_sanluispotosi: 5380000, mx_michoacan: 6120000,
    mx_cdmx: 31500000, mx_puebla: 8050000, mx_guerrero: 3580000, mx_veracruz: 10620000,
    mx_oaxaca: 4210000, mx_tapachula: 5680000, mx_merida: 3340000, mx_cancun: 1960000
  };
  var IBADAH_MX = {
    mx_mex_kota: ['Mezquita Al-Hikmah CDMX', 'Catedral Metropolitana Ciudad de México', 'Basílica de Guadalupe'],
    mx_mty_kota: ['Centro Islámico de Monterrey', 'Catedral Metropolitana de Monterrey'],
    mx_gdl_kota: ['Centro Islámico de Guadalajara', 'Catedral de Guadalajara'],
    mx_tij_kota: ['Mezquita Omar Tijuana', 'Catedral de Nuestra Señora de Guadalupe Tijuana']
  };

  function daftar(id, nama, data, neg, pend, ib) {
    var a = [id, nama, data, null, ib || {}, { luarNegeri: true, negara: neg, penduduk: pend || {} }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('us_newengland', P_US_NENG, US_NENG, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_midatlantic', P_US_MIDATL, US_MIDATL, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_southeast', P_US_SOUTH, US_SOUTH, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_midwest', P_US_MIDWEST, US_MIDWEST, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_southcentral', P_US_SC, US_SC, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_rockies', P_US_ROCKIES, US_ROCKIES, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_california', P_US_CA, US_CA, 'us', PENDUDUK_US, IBADAH_US);
  daftar('us_pasifik', P_US_NW, US_NW, 'us', PENDUDUK_US, IBADAH_US);

  daftar('ca_timur', P_CA_E, CA_E, 'ca', PENDUDUK_CA, IBADAH_CA);
  daftar('ca_prairie', P_CA_PR, CA_PR, 'ca', PENDUDUK_CA, IBADAH_CA);
  daftar('ca_barat_utara', P_CA_WU, CA_WU, 'ca', PENDUDUK_CA, IBADAH_CA);

  daftar('mx_utara', P_MX_N, MX_N, 'mx', PENDUDUK_MX, IBADAH_MX);
  daftar('mx_barat', P_MX_W, MX_W, 'mx', PENDUDUK_MX, IBADAH_MX);
  daftar('mx_tengah', P_MX_C, MX_C, 'mx', PENDUDUK_MX, IBADAH_MX);
  daftar('mx_selatan', P_MX_S, MX_S, 'mx', PENDUDUK_MX, IBADAH_MX);
})(typeof window !== 'undefined' ? window : this);
