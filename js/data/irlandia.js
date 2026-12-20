/* irlandia.js — Peta Wilayah Republik Irlandia (Éire) LENGKAP 26/26 County di 4 Provinsi Historis hingga level distrik & kota/desa.
   Terhubung dari Britania Raya via Feri Laut Irlandia (Dublin Port ↔ Holyhead/Liverpool) dan Jalan Tol M1 dari Belfast. Zona waktu GMT (UTC+0). */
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

  var IL = 'Leinster: Dublin & Irlandia Timur (12 County)';
  var IE_LEINSTER = {
    ie_dublin: bangun(IL, 'Dublin (Dublin City, Fingal, Dún Laoghaire & South Dublin)', [
      ['ie_dub_kota', 'Dublin City, Temple Bar & Clonskeagh', 53.3498, -6.2603, 'kota', 'Temple Bar|Trinity College|O\'Connell Street|Dublin Port (↔ Holyhead)|Clonskeagh Mosque|Rathmines|Ballsbridge|Phoenix Park', 1],
      ['ie_dub_county', 'Fingal (Swords/Howth), Dún Laoghaire & Tallaght', 53.4597, -6.2181, 'pesisir', 'Swords|Dublin Airport|Malahide|Howth|Dún Laoghaire|Dalkey|Bray North|Tallaght|Blanchardstown|Lucan', 1]
    ]),
    ie_wicklow: bangun(IL, 'Wicklow (Bray, Greystones, Arklow & Glendalough)', [
      ['ie_wic_kota', 'Bray, Wicklow Town, Arklow & Glendalough', 53.0117, -6.3275, 'gunung', 'Bray|Greystones|Enniskerry Powerscourt|Wicklow Town|Glendalough|Arklow|Blessington|Baltinglass', 1]
    ]),
    ie_wexford: bangun(IL, 'Wexford (Wexford, Rosslare Europort, Enniscorthy & Gorey)', [
      ['ie_wex_kota', 'Wexford, Rosslare, Enniscorthy & New Ross', 52.3369, -6.4633, 'pesisir', 'Wexford Town|Rosslare Europort (↔ Wales/Prancis)|Enniscorthy|Gorey|New Ross|Hook Lighthouse|Courtown|Curracloe', 1]
    ]),
    ie_kilkenny: bangun(IL, 'Kilkenny (Kilkenny City, Thomastown & Callan)', [
      ['ie_kil_kota', 'Kilkenny, Thomastown, Graiguenamanagh & Callan', 52.6541, -7.2448, 'mulus', 'Kilkenny Castle|Medieval Mile|Thomastown|Jerpoint Abbey|Callan|Castlecomer|Graiguenamanagh|Urlingford', 1]
    ]),
    ie_carlow: bangun(IL, 'Carlow (Carlow Town, Tullow & Bagenalstown)', [
      ['ie_car_kota', 'Carlow, Tullow & Muine Bheag', 52.8408, -6.9261, 'mulus', 'Carlow Town|Brownshill Dolmen|Tullow|Muine Bheag (Bagenalstown)|Leighlinbridge|Borris|Rathvilly', 1]
    ]),
    ie_kildare: bangun(IL, 'Kildare (Naas, Newbridge, Maynooth & Kildare)', [
      ['ie_kid_kota', 'Naas, Newbridge, Maynooth & Athy', 53.1589, -6.9096, 'tol', 'Naas|Newbridge|Kildare Village|Curragh|Maynooth|Celbridge|Leixlip|Athy|Clane', 1]
    ]),
    ie_laois: bangun(IL, 'Laois (Portlaoise, Portarlington & Abbeyleix)', [
      ['ie_lao_kota', 'Portlaoise, Mountmellick & Abbeyleix', 53.0344, -7.2998, 'tol', 'Portlaoise|Rock of Dunamase|Portarlington|Mountmellick|Abbeyleix|Mountrath|Stradbally|Rathdowney', 1]
    ]),
    ie_offaly: bangun(IL, 'Offaly (Tullamore, Birr, Edenderry & Clonmacnoise)', [
      ['ie_off_kota', 'Tullamore, Birr & Clonmacnoise', 53.2740, -7.4930, 'mulus', 'Tullamore|Birr Castle|Edenderry|Clara|Banagher|Ferbane|Clonmacnoise|Kilcormac', 1]
    ]),
    ie_westmeath: bangun(IL, 'Westmeath (Mullingar, Athlone & Moate)', [
      ['ie_wme_kota', 'Athlone, Mullingar & Castlepollard', 53.4239, -7.9407, 'tol', 'Athlone Castle|Mullingar|Moate|Kinnegad|Kilbeggan|Castlepollard|Rochfortbridge', 1]
    ]),
    ie_longford: bangun(IL, 'Longford (Longford Town, Ballymahon & Granard)', [
      ['ie_lng_kota', 'Longford, Ballymahon & Lanesborough', 53.7276, -7.7933, 'mulus', 'Longford Town|Ballymahon|Edgeworthstown|Granard|Lanesborough|Drumlish|Ardagh', 1]
    ]),
    ie_meath: bangun(IL, 'Meath (Navan, Trim, Ashbourne & Newgrange UNESCO)', [
      ['ie_mea_kota', 'Navan, Trim, Kells & Newgrange', 53.6528, -6.6814, 'tol', 'Navan|Trim Castle|Newgrange (UNESCO)|Hill of Tara|Ashbourne|Dunboyne|Kells|Ratoath|Laytown', 1]
    ]),
    ie_louth: bangun(IL, 'Louth (Drogheda, Dundalk & Carlingford M1 ↔ Belfast)', [
      ['ie_lou_kota', 'Dundalk, Drogheda & Ardee', 53.9979, -6.4059, 'tol', 'Dundalk M1 (↔ Belfast)|Drogheda Boyne|Ardee|Carlingford|Dunleer|Clogherhead|Blackrock', 1]
    ])
  };

  var IM = 'Munster: Cork, Kerry, Limerick & Clare (6 County)';
  var IE_MUNSTER = {
    ie_cork: bangun(IM, 'Cork (Cork City, Cobh, Kinsale, Bantry & Mallow)', [
      ['ie_cor_kota', 'Cork City, Blarney, Cobh & Kinsale', 51.8985, -8.4756, 'pesisir', 'Cork English Market|Blarney Castle|Midleton|Cobh Port|Kinsale|Carrigaline|Ballincollig|Youghal', 1],
      ['ie_cor_west', 'West & North Cork (Bantry, Clonakilty & Mallow)', 51.6805, -9.4526, 'pesisir', 'Mallow|Fermoy|Macroom|Bandon|Clonakilty|Skibbereen|Bantry|Glengarriff|Castletownbere', 1]
    ]),
    ie_kerry: bangun(IM, 'Kerry (Killarney, Tralee, Dingle & Ring of Kerry)', [
      ['ie_ker_kota', 'Killarney, Tralee, Dingle & Kenmare', 52.0599, -9.5044, 'pesisir', 'Killarney Lakes|Tralee|Dingle Peninsula|Kenmare|Cahersiveen|Waterville|Skellig Michael (UNESCO)|Listowel|Ballybunion', 1]
    ]),
    ie_limerick: bangun(IM, 'Limerick (Limerick City, Adare & Newcastle West)', [
      ['ie_lim_kota', 'Limerick, Adare, Abbeyfeale & Kilmallock', 52.6638, -8.6267, 'kota', 'Limerick King John\'s Castle|Castletroy|Adare Village|Newcastle West|Abbeyfeale|Kilmallock|Rathkeale|Foynes', 1]
    ]),
    ie_clare: bangun(IM, 'Clare (Ennis, Shannon, Cliffs of Moher & Kilrush)', [
      ['ie_cla_kota', 'Ennis, Shannon, Doolin & Kilrush', 52.8468, -8.9807, 'pesisir', 'Ennis|Shannon Airport|Bunratty Castle|Cliffs of Moher|Doolin|Lahinch|Ennistymon|The Burren|Kilrush|Killaloe', 1]
    ]),
    ie_tipperary: bangun(IM, 'Tipperary (Clonmel, Cashel, Nenagh & Thurles)', [
      ['ie_tip_kota', 'Clonmel, Cashel, Thurles & Nenagh', 52.5200, -7.8906, 'mulus', 'Clonmel|Rock of Cashel|Cahir Castle|Tipperary Town|Thurles|Nenagh|Roscrea|Carrick-on-Suir|Templemore', 1]
    ]),
    ie_waterford: bangun(IM, 'Waterford (Waterford City, Dungarvan, Tramore & Lismore)', [
      ['ie_wat_kota', 'Waterford, Tramore, Dungarvan & Lismore', 52.2593, -7.1101, 'pesisir', 'Waterford Viking Triangle|Tramore|Dunmore East|Dungarvan|Copper Coast|Lismore Castle|Ardmore|Cappoquin', 1]
    ])
  };

  var IC = 'Connacht & Ulster Republik (8 County)';
  var IE_BARAT = {
    ie_galway: bangun(IC, 'Galway (Galway City, Connemara, Tuam & Aran Islands)', [
      ['ie_gal_kota', 'Galway, Clifden Connemara, Tuam & Aran Islands', 53.2707, -9.0568, 'pesisir', 'Galway Eyre Square|Salthill|Oranmore|Athenry|Tuam|Ballinasloe|Loughrea|Clifden|Kylemore Abbey|Inis Mór Aran Islands', 1]
    ]),
    ie_mayo: bangun(IC, 'Mayo (Castlebar, Westport, Ballina & Achill Island)', [
      ['ie_may_kota', 'Westport, Castlebar, Ballina & Achill', 53.8000, -9.5167, 'pesisir', 'Westport|Croagh Patrick|Castlebar|Ballina|Claremorris|Knock|Ballinrobe|Belmullet|Achill Island', 1]
    ]),
    ie_roscommon: bangun(IC, 'Roscommon (Roscommon, Boyle & Castlerea)', [
      ['ie_ros_kota', 'Roscommon, Boyle, Castlerea & Ballaghaderreen', 53.6333, -8.1833, 'mulus', 'Roscommon Castle|Boyle|Lough Key|Castlerea|Ballaghaderreen|Strokestown|Elphin|Rathcroghan', 1]
    ]),
    ie_sligo: bangun(IC, 'Sligo (Sligo Town, Strandhill, Benbulben & Tubbercurry)', [
      ['ie_sli_kota', 'Sligo, Strandhill, Enniscrone & Ballymote', 54.2766, -8.4761, 'pesisir', 'Sligo Town|Strandhill|Rosses Point|Benbulben|Carrowmore|Enniscrone|Tubbercurry|Ballymote|Collooney', 1]
    ]),
    ie_leitrim: bangun(IC, 'Leitrim (Carrick-on-Shannon, Manorhamilton & Glencar)', [
      ['ie_lei_kota', 'Carrick-on-Shannon, Manorhamilton & Ballinamore', 53.9469, -8.0900, 'bukit', 'Carrick-on-Shannon|Manorhamilton|Glencar Waterfall|Ballinamore|Drumshanbo|Mohill|Kinlough|Dromahair', 1]
    ]),
    ie_donegal: bangun(IC, 'Donegal (Letterkenny, Donegal Town, Bundoran & Malin Head)', [
      ['ie_don_kota', 'Letterkenny, Donegal Town, Buncrana & Slieve League', 54.9538, -7.7342, 'pesisir', 'Letterkenny|Buncrana|Malin Head|Donegal Town|Ballyshannon|Bundoran|Killybegs|Slieve League|Dungloe|Glenveagh (↔ Derry NI)', 1]
    ]),
    ie_cavan: bangun(IC, 'Cavan (Cavan Town, Virginia, Bailieborough & Belturbet)', [
      ['ie_cav_kota', 'Cavan, Virginia, Cootehill & Belturbet', 53.9908, -7.3606, 'mulus', 'Cavan Town|Virginia|Bailieborough|Kingscourt|Cootehill|Belturbet|Ballyconnell|Blacklion Cuilcagh', 1]
    ]),
    ie_monaghan: bangun(IC, 'Monaghan (Monaghan, Carrickmacross, Castleblayney & Clones)', [
      ['ie_mon_kota', 'Monaghan, Carrickmacross, Castleblayney & Clones', 54.2492, -6.9683, 'mulus', 'Monaghan Town|Carrickmacross|Castleblayney|Clones|Ballybay|Emyvale|Inniskeen', 1]
    ])
  };

  var PENDUDUK_IE = {
    ie_dublin: 1528000, ie_cork: 604000, ie_galway: 286000, ie_kildare: 256000, ie_meath: 229000,
    ie_limerick: 215000, ie_tipperary: 173000, ie_donegal: 172000, ie_wexford: 169000, ie_wicklow: 161000,
    ie_kerry: 161000, ie_louth: 145000, ie_mayo: 141000, ie_clare: 132000, ie_waterford: 131000,
    ie_kilkenny: 108000, ie_westmeath: 99000, ie_laois: 95000, ie_offaly: 86000, ie_cavan: 84000,
    ie_sligo: 72000, ie_roscommon: 72000, ie_monaghan: 67000, ie_carlow: 63000, ie_longford: 48000, ie_leitrim: 36000
  };
  var IBADAH_IE = {
    ie_dub_kota: ['Islamic Cultural Centre of Ireland (Clonskeagh)', 'Dublin Mosque (South Circular Road)', 'St. Patrick\'s Cathedral Dublin'],
    ie_dub_county: ['St. Michael\'s Church Dún Laoghaire', 'Blanchardstown Mosque'],
    ie_wic_kota: ['Glendalough Monastic Site', 'St. Patrick\'s Church Wicklow'],
    ie_wex_kota: ['St. Aidan\'s Cathedral Enniscorthy', 'Wexford Mosque'],
    ie_kil_kota: ['St. Canice\'s Cathedral Kilkenny'],
    ie_car_kota: ['Carlow Cathedral (Assumption)'],
    ie_kid_kota: ['St. Brigid\'s Cathedral Kildare'],
    ie_lao_kota: ['St. Peter & Paul Church Portlaoise'],
    ie_off_kota: ['Clonmacnoise Monastery', 'Tullamore Mosque'],
    ie_wme_kota: ['Cathedral of Christ the King Mullingar'],
    ie_lng_kota: ['St. Mel\'s Cathedral Longford'],
    ie_mea_kota: ['St. Patrick\'s Cathedral Trim'],
    ie_lou_kota: ['St. Patrick\'s Cathedral Dundalk', 'Drogheda Mosque'],
    ie_cor_kota: ['Cork Mosque', 'St. Fin Barre\'s Cathedral Cork'],
    ie_cor_west: ['St. Colman\'s Cathedral Cobh', 'Bantry Bay Church'],
    ie_ker_kota: ['St. Mary\'s Cathedral Killarney', 'Tralee Mosque'],
    ie_lim_kota: ['St. John\'s Cathedral Limerick', 'Limerick Mosque'],
    ie_cla_kota: ['Cathedral of Saints Peter & Paul Ennis'],
    ie_tip_kota: ['Rock of Cashel Cathedral'],
    ie_wat_kota: ['Holy Trinity Cathedral Waterford', 'Waterford Mosque'],
    ie_gal_kota: ['Galway Cathedral', 'Galway Mosque (Maryam)'],
    ie_may_kota: ['Knock Shrine Basilica', 'Castlebar Mosque'],
    ie_ros_kota: ['Sacred Heart Church Roscommon'],
    ie_sli_kota: ['Cathedral of the Immaculate Conception Sligo'],
    ie_lei_kota: ['St. Mary\'s Church Carrick-on-Shannon'],
    ie_don_kota: ['St. Eunan\'s Cathedral Letterkenny', 'Letterkenny Mosque'],
    ie_cav_kota: ['Cathedral of Saints Patrick & Felim Cavan'],
    ie_mon_kota: ['St. Macartan\'s Cathedral Monaghan']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IE, { luarNegeri: true, negara: 'ie', penduduk: PENDUDUK_IE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ie_leinster', 'Irlandia Timur: Leinster & Dublin (12 County)', IE_LEINSTER);
  daftar('ie_munster', 'Irlandia Selatan: Munster & Cork (6 County)', IE_MUNSTER);
  daftar('ie_barat', 'Irlandia Barat & Utara: Connacht–Ulster (8 County)', IE_BARAT);
})(typeof window !== 'undefined' ? window : this);
