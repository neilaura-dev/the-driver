/* inggris.js — Peta Wilayah Britania Raya (United Kingdom) LENGKAP 12/12 Wilayah Tingkat-1 hingga level borough/county & kota/desa.
   Terhubung via Eurotunnel Calais ↔ Dover & Feri Rotterdam/Hoek van Holland ↔ Harwich/Hull, serta Feri Laut Irlandia Holyhead/Cairnryan ↔ Dublin/Belfast. Zona waktu GMT (UTC+0). */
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

  var UK_S = 'Inggris Selatan & London (4 Region)';
  var GB_SELATAN = {
    gb_london: bangun(UK_S, 'Greater London (32 Boroughs & City of London)', [
      ['gb_lon_kota', 'Central London (Westminster, City & Camden)', 51.5072, -0.1276, 'kota', 'Westminster Big Ben|City of London|Tower Bridge|Soho|Covent Garden|Camden Town|Regent\'s Park Mosque|Kensington|Chelsea'],
      ['gb_lon_east', 'East London (Tower Hamlets, Canary Wharf & Stratford)', 51.5150, -0.0450, 'kota', 'Whitechapel|East London Mosque|Canary Wharf|Stratford Olympic Park|Hackney|Shoreditch|Barking|Ilford|Romford'],
      ['gb_lon_west', 'West London (Heathrow, Ealing, Hammersmith & Wembley)', 51.5000, -0.3200, 'kota', 'Heathrow Airport|Hammersmith|Fulham|Ealing|Wembley|Harrow|Hounslow|Uxbridge|Richmond'],
      ['gb_lon_south', 'South London (Greenwich, Southwark, Croydon & Wimbledon)', 51.4550, -0.0750, 'kota', 'Greenwich Observatory|Southwark|Brixton|Clapham|Wimbledon|Croydon|Kingston upon Thames|Bromley|Lewisham']
    ]),
    gb_southeast: bangun(UK_S, 'South East England (Kent, Sussex, Surrey, Hampshire & Oxfordshire)', [
      ['gb_se_kota', 'Kent & Dover Eurotunnel', 51.1279, 1.3134, 'pesisir', 'Dover Eurotunnel (↔ Calais)|Folkestone|Canterbury Cathedral|Maidstone|Margate|Ramsgate|Rochester|Tunbridge Wells|Ashford'],
      ['gb_se_sussex', 'Brighton & Sussex', 50.8225, -0.1372, 'pesisir', 'Brighton Pier|Hove|Eastbourne|Hastings|Chichester|Crawley Gatwick|Worthing|Lewes|Rye'],
      ['gb_se_hampshire', 'Southampton, Portsmouth & New Forest', 50.9097, -1.4044, 'pesisir', 'Southampton Port|Portsmouth (↔ Santander/Caen)|Winchester|Basingstoke|New Forest|Gosport|Fareham'],
      ['gb_se_iow', 'Isle of Wight (Newport, Ryde, Cowes & Shanklin)', 50.6938, -1.3047, 'pesisir', 'Newport (Isle of Wight)|Ryde|Cowes|Shanklin|Ventnor|Yarmouth (Isle of Wight)', 1],
      ['gb_se_oxford', 'Oxford, Reading, Milton Keynes & Surrey', 51.7520, -1.2577, 'tol', 'Oxford University|Banbury|Reading|Windsor Castle|Slough|Guildford|Woking|Milton Keynes|High Wycombe']
    ]),
    gb_southwest: bangun(UK_S, 'South West England (Bristol, Bath, Devon, Cornwall & Dorset)', [
      ['gb_sw_kota', 'Bristol, Bath & Somerset', 51.4545, -2.5879, 'kota', 'Bristol Clifton Bridge|Bath Roman Baths (UNESCO)|Weston-super-Mare|Taunton|Wells|Glastonbury|Yeovil'],
      ['gb_sw_wiltshire', 'Wiltshire, Dorset & Gloucestershire', 51.1789, -1.8262, 'mulus', 'Salisbury|Stonehenge (UNESCO)|Swindon|Bournemouth|Poole|Weymouth|Dorchester|Gloucester|Cheltenham|Cotswolds'],
      ['gb_sw_devon', 'Devon & Cornwall (Plymouth, Exeter & Land\'s End)', 50.3755, -4.1427, 'pesisir', 'Plymouth Port|Exeter|Torquay|Barnstaple|Dartmoor|Truro|St Ives|Penzance|Land\'s End|Newquay|Falmouth']
    ]),
    gb_east: bangun(UK_S, 'East of England (Cambridge, Norfolk, Suffolk, Essex & Bedford)', [
      ['gb_ea_kota', 'Cambridgeshire & Peterborough', 52.2053, 0.1218, 'mulus', 'Cambridge King\'s College|Ely Cathedral|Peterborough|Huntingdon|St Neots|Wisbech'],
      ['gb_ea_norfolk', 'Norfolk & Suffolk (Norwich, Ipswich & Harwich)', 52.6309, 1.2974, 'pesisir', 'Norwich|Great Yarmouth|King\'s Lynn|Cromer|Ipswich|Bury St Edmunds|Felixstowe Port|Lowestoft'],
      ['gb_ea_essex', 'Essex, Hertfordshire & Bedfordshire', 51.7356, 0.4685, 'tol', 'Harwich International Port (↔ Hoek van Holland)|Colchester|Chelmsford|Southend-on-Sea|Stansted Airport|St Albans|Watford|Luton|Bedford']
    ])
  };

  var UK_U = 'Inggris Tengah & Utara (5 Region)';
  var GB_UTARA = {
    gb_westmidlands: bangun(UK_U, 'West Midlands (Birmingham, Coventry, Warwickshire & Shropshire)', [
      ['gb_wm_kota', 'Birmingham & Black Country', 52.4862, -1.8904, 'kota', 'Birmingham Bullring|Birmingham Central Mosque|Edgbaston|Solihull|Wolverhampton|Walsall|Dudley|West Bromwich'],
      ['gb_wm_coventry', 'Coventry, Stratford & Worcestershire', 52.4068, -1.5197, 'tol', 'Coventry|Stratford-upon-Avon|Warwick Castle|Leamington Spa|Worcester|Malvern|Hereford'],
      ['gb_wm_stafford', 'Stoke-on-Trent, Stafford & Shropshire', 53.0027, -2.1794, 'mulus', 'Stoke-on-Trent|Stafford|Lichfield|Burton upon Trent|Shrewsbury|Telford|Ironbridge (UNESCO)|Ludlow']
    ]),
    gb_eastmidlands: bangun(UK_U, 'East Midlands (Nottingham, Leicester, Derby, Lincoln & Peak District)', [
      ['gb_em_kota', 'Nottingham & Derbyshire', 52.9548, -1.1581, 'kota', 'Nottingham Castle|Sherwood Forest|Mansfield|Newark|Derby|Chesterfield|Buxton|Bakewell Peak District|Matlock'],
      ['gb_em_leicester', 'Leicester, Northampton & Lincolnshire', 52.6369, -1.1398, 'tol', 'Leicester|Loughborough|Hinckley|Northampton|Kettering|Corby|Lincoln Cathedral|Boston|Skegness|Grantham']
    ]),
    gb_northwest: bangun(UK_U, 'North West England (Manchester, Liverpool, Cheshire & Lake District)', [
      ['gb_nw_kota', 'Greater Manchester', 53.4808, -2.2426, 'kota', 'Manchester City Centre|Old Trafford|Salford Quays|Stockport|Bolton|Wigan|Rochdale|Oldham|Bury|Altrincham'],
      ['gb_nw_liverpool', 'Liverpool, Merseyside & Cheshire', 53.4084, -2.9916, 'pesisir', 'Liverpool Albert Dock (↔ Dublin)|Birkenhead|Southport|St Helens|Chester|Warrington|Crewe|Macclesfield'],
      ['gb_nw_cumbria', 'Lancashire & Cumbria (Lake District)', 54.3797, -2.9065, 'gunung', 'Preston|Blackpool|Lancaster|Blackburn|Burnley|Windermere|Keswick|Ambleside|Kendal|Carlisle|Barrow-in-Furness']
    ]),
    gb_yorkshire: bangun(UK_U, 'Yorkshire and the Humber (York, Leeds, Sheffield & Hull Port)', [
      ['gb_yh_kota', 'North Yorkshire (York, Harrogate & Scarborough)', 53.9591, -1.0815, 'mulus', 'York Minster & Shambles|Harrogate|Scarborough|Whitby|Skipton|Ripon|Northallerton|Yorkshire Dales'],
      ['gb_yh_west', 'West Yorkshire (Leeds, Bradford & Wakefield)', 53.8008, -1.5491, 'kota', 'Leeds|Bradford|Wakefield|Huddersfield|Halifax|Keighley|Dewsbury|Saltaire (UNESCO)'],
      ['gb_yh_south', 'South Yorkshire & Humber (Sheffield & Hull Port)', 53.3811, -1.4701, 'pesisir', 'Sheffield|Doncaster|Rotherham|Barnsley|Kingston upon Hull Port (↔ Rotterdam)|Beverley|Grimsby|Bridlington']
    ]),
    gb_northeast: bangun(UK_U, 'North East England (Newcastle, Durham, Sunderland & Northumberland)', [
      ['gb_ne_kota', 'Tyne & Wear (Newcastle & Sunderland)', 54.9783, -1.6178, 'kota', 'Newcastle Tyne Bridge|Gateshead|Sunderland|Tynemouth|South Shields|Whitley Bay|Washington'],
      ['gb_ne_durham', 'County Durham, Teesside & Northumberland', 54.7753, -1.5849, 'pesisir', 'Durham Cathedral (UNESCO)|Darlington|Middlesbrough|Hartlepool|Alnwick Castle|Bamburgh|Berwick-upon-Tweed|Hexham|Hadrian\'s Wall']
    ])
  };

  var UK_N = 'Skotlandia, Wales & Irlandia Utara (3 Negara Konstituen)';
  var GB_NEGARA = {
    gb_wales: bangun(UK_N, 'Wales / Cymru (Cardiff, Swansea, Snowdonia & Holyhead)', [
      ['gb_wal_kota', 'South Wales (Cardiff, Swansea & Newport)', 51.4816, -3.1791, 'kota', 'Cardiff Castle|Cardiff Bay|Swansea|Mumbles|Newport|Barry|Merthyr Tydfil|Pontypridd|Brecon Beacons'],
      ['gb_wal_west', 'West & Mid Wales (Pembrokeshire & Aberystwyth)', 52.4153, -4.0829, 'pesisir', 'Aberystwyth|Carmarthen|Tenby|St Davids|Haverfordwest|Fishguard (↔ Rosslare)|Milford Haven|Newtown'],
      ['gb_wal_north', 'North Wales (Snowdonia, Conwy & Holyhead Port)', 53.2800, -3.8290, 'gunung', 'Llandudno|Conwy Castle (UNESCO)|Caernarfon|Bangor (Wales)|Snowdonia Eryri|Wrexham|Holyhead Port (↔ Dublin Irlandia)|Anglesey']
    ]),
    gb_edinburgh: bangun(UK_N, 'Scotland / Alba (Edinburgh, Glasgow, Highlands & Islands)', [
      ['gb_edi_kota', 'Edinburgh & Lothians', 55.9533, -3.1883, 'kota', 'Edinburgh Castle|Royal Mile|Edinburgh Central Mosque|Leith|Portobello|Linlithgow|North Berwick|Livingston|Dunfermline'],
      ['gb_edi_glasgow', 'Glasgow, Ayrshire & Cairnryan Ferry', 55.8642, -4.2518, 'kota', 'Glasgow George Square|Paisley|East Kilbride|Stirling Castle|Loch Lomond|Ayr|Cairnryan Port (↔ Belfast)|Dumfries'],
      ['gb_edi_aberdeen', 'Aberdeen, Dundee & Perthshire', 57.1497, -2.0943, 'pesisir', 'Aberdeen|Dundee|St Andrews|Perth|Pitlochry|Balmoral|Peterhead|Stonehaven|Arbroath'],
      ['gb_edi_highlands', 'Highlands, Inverness, Loch Ness & Fort William', 57.4778, -4.2247, 'gunung', 'Inverness|Loch Ness|Fort William Ben Nevis|Oban|Aviemore|Thurso|John o\' Groats|Ullapool'],
      ['gb_edi_islands', 'Kepulauan Skotlandia (Isle of Skye, Hebrides, Orkney & Shetland)', 58.9809, -2.9605, 'pesisir', 'Portree (Isle of Skye)|Stornoway (Outer Hebrides)|Kirkwall (Orkney)|Stromness (Orkney)|Lerwick (Shetland)|Scalloway (Shetland)', 1]
    ]),
    gb_northernireland: bangun(UK_N, 'Northern Ireland (Belfast, Derry, Giant\'s Causeway & Fermanagh)', [
      ['gb_ni_kota', 'Belfast & County Down/Antrim', 54.5973, -5.9301, 'kota', 'Belfast City Hall|Titanic Belfast|Belfast Port (↔ Cairnryan/Liverpool)|Lisburn|Bangor (Co. Down NI)|Newry|Carrickfergus|Larne', 1],
      ['gb_ni_derry', 'Derry/Londonderry, Causeway Coast & Fermanagh', 54.9966, -7.3086, 'pesisir', 'Derry Walled City (↔ Irlandia)|Giant\'s Causeway (UNESCO)|Portrush|Coleraine|Ballymena|Armagh|Omagh|Enniskillen', 1]
    ])
  };

  var PENDUDUK_GB = {
    gb_southeast: 9420000, gb_london: 8950000, gb_northwest: 7520000, gb_east: 6410000,
    gb_westmidlands: 6050000, gb_southwest: 5780000, gb_yorkshire: 5560000, gb_edinburgh: 5490000,
    gb_eastmidlands: 4950000, gb_wales: 3160000, gb_northeast: 2680000, gb_northernireland: 1920000
  };
  var IBADAH_GB = {
    gb_lon_kota: ['London Central Mosque (Regent\'s Park)', 'Westminster Abbey', 'St Paul\'s Cathedral'],
    gb_lon_east: ['East London Mosque', 'Brick Lane Jamme Masjid'],
    gb_lon_west: ['Al-Manaar Mosque (Westbourne)', 'Wembley Central Mosque'],
    gb_lon_south: ['Southwark Cathedral', 'Baitul Futuh Mosque (Morden)'],
    gb_se_kota: ['Canterbury Cathedral', 'Dover Mosque'],
    gb_se_sussex: ['Al-Medinah Mosque Brighton', 'Chichester Cathedral'],
    gb_se_hampshire: ['Winchester Cathedral', 'Portsmouth Central Mosque'],
    gb_se_iow: ['St Thomas\' Minster Newport (Isle of Wight)'],
    gb_se_oxford: ['Oxford Central Mosque', 'Christ Church Cathedral Oxford'],
    gb_sw_kota: ['Bristol Cathedral', 'Easton Jamia Mosque Bristol'],
    gb_sw_wiltshire: ['Salisbury Cathedral', 'Gloucester Cathedral'],
    gb_sw_devon: ['Exeter Cathedral', 'Plymouth Islamic Centre'],
    gb_ea_kota: ['Cambridge Central Mosque', 'Ely Cathedral'],
    gb_ea_norfolk: ['Norwich Cathedral', 'Ihsan Mosque Norwich'],
    gb_ea_essex: ['Chelmsford Cathedral', 'Colchester Mosque'],
    gb_wm_kota: ['Birmingham Central Mosque', 'Green Lane Masjid'],
    gb_wm_coventry: ['Coventry Cathedral', 'Al-Madinah Mosque Coventry'],
    gb_wm_stafford: ['Lichfield Cathedral', 'Stoke-on-Trent Central Mosque'],
    gb_em_kota: ['Derby Cathedral', 'Nottingham Central Mosque'],
    gb_em_leicester: ['Leicester Central Mosque', 'Lincoln Cathedral'],
    gb_nw_kota: ['Manchester Central Mosque', 'Manchester Cathedral'],
    gb_nw_liverpool: ['Liverpool Cathedral', 'Al-Rahma Mosque Liverpool'],
    gb_nw_cumbria: ['Carlisle Cathedral', 'Lancaster Grand Mosque'],
    gb_yh_kota: ['York Minster', 'York Mosque'],
    gb_yh_west: ['Al-Jamia Suffa-Tul-Islam Bradford', 'Leeds Grand Mosque'],
    gb_yh_south: ['Sheffield Cathedral', 'Hull Central Mosque'],
    gb_ne_kota: ['Newcastle Central Mosque', 'St Nicholas Cathedral Newcastle'],
    gb_ne_durham: ['Durham Cathedral', 'Middlesbrough Central Mosque'],
    gb_wal_kota: ['Cardiff Central Mosque', 'Llandaff Cathedral Cardiff'],
    gb_wal_west: ['St Davids Cathedral', 'Aberystwyth Islamic Centre'],
    gb_wal_north: ['Bangor Cathedral (Wales)', 'St Asaph Cathedral'],
    gb_edi_kota: ['Edinburgh Central Mosque', 'St Giles\' Cathedral Edinburgh'],
    gb_edi_glasgow: ['Glasgow Central Mosque', 'Glasgow Cathedral'],
    gb_edi_aberdeen: ['Aberdeen Mosque', 'St Machar\'s Cathedral Aberdeen'],
    gb_edi_highlands: ['Inverness Cathedral', 'Inverness Islamic Centre'],
    gb_edi_islands: ['St Magnus Cathedral (Kirkwall Orkney)', 'St Columba\'s Lerwick (Shetland)'],
    gb_ni_kota: ['Belfast Islamic Centre', 'St Anne\'s Cathedral Belfast'],
    gb_ni_derry: ['St Columb\'s Cathedral Derry', 'North West Islamic Association']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_GB, { luarNegeri: true, negara: 'gb', penduduk: PENDUDUK_GB }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('gb_selatan', 'Inggris Selatan & London (4 Region)', GB_SELATAN);
  daftar('gb_utara', 'Inggris Tengah & Utara (5 Region)', GB_UTARA);
  daftar('gb_negara', 'Skotlandia, Wales & Irlandia Utara (3 Wilayah)', GB_NEGARA);
})(typeof window !== 'undefined' ? window : this);
