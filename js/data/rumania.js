/* rumania.js — Peta Wilayah Rumania LENGKAP 42/42 Wilayah Administratif Tingkat-1 hingga level kota & komune.
   Menghubungkan Bulgaria (Giurgiu–Ruse & Calafat–Vidin), Serbia (Porțile de Fier), Hungaria (Nădlac/Borș), Ukraina (Siret/Isaccea), dan Moldova (Albița/Sculeni). Zona waktu EET (UTC+2). */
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

  var RS = 'Rumania Selatan (Bukares–Muntenia–Oltenia · 16 Wilayah)';
  var RO_SELATAN = {
    ro_bukares: bangun(RS, 'Bucharest / București [Ibu Kota] (Sector 1–6)', [
      ['ro_buh_kota', 'Bucharest Sector 1–6 (Lipscani, Floreasca, Cotroceni & Berceni)', 44.4268, 26.1025, 'kota', 'Old Town Lipscani|Palace of Parliament|Herăstrău|Floreasca|Titan|Berceni|Militari|Drumul Taberei|Cotroceni']
    ]),
    ro_ilfov: bangun(RS, 'Ilfov (Otopeni, Voluntari, Buftea, Snagov & Chitila)', [
      ['ro_ilf_kota', 'Otopeni, Voluntari, Popești-Leordeni & Snagov', 44.5356, 26.0772, 'tol', 'Otopeni Airport|Voluntari|Pantelimon|Popești-Leordeni|Bragadiru|Chitila|Buftea|Mogoșoaia|Snagov']
    ]),
    ro_giurgiu: bangun(RS, 'Giurgiu (Giurgiu, Bolintin-Vale, Comana & Friendship Bridge)', [
      ['ro_grg_kota', 'Giurgiu, Comana, Mihăilești & Bolintin-Vale', 43.9037, 25.9699, 'mulus', 'Giurgiu Port|Danube Bridge (↔ Ruse Bulgaria)|Comana Park|Călugăreni|Mihăilești|Bolintin-Vale']
    ]),
    ro_prahova: bangun(RS, 'Prahova (Ploiești, Câmpina, Sinaia, Bușteni & Azuga)', [
      ['ro_prh_kota', 'Ploiești, Câmpina, Sinaia, Bușteni & Vălenii de Munte', 44.9462, 26.0254, 'gunung', 'Ploiești|Băicoi|Câmpina|Breaza|Sinaia Peleș Castle|Bușteni|Azuga|Slănic Prahova|Vălenii de Munte|Mizil']
    ]),
    ro_dambovita: bangun(RS, 'Dâmbovița (Târgoviște, Moreni, Pucioasa & Găești)', [
      ['ro_dmb_kota', 'Târgoviște, Moreni, Pucioasa, Titu & Găești', 44.9254, 25.4567, 'mulus', 'Târgoviște Chindia|Moreni|Pucioasa|Fieni|Găești|Titu|Răcari']
    ]),
    ro_arges: bangun(RS, 'Argeș (Pitești, Câmpulung, Curtea de Argeș & Mioveni)', [
      ['ro_arg_kota', 'Pitești, Mioveni, Curtea de Argeș & Câmpulung', 44.8565, 24.8692, 'gunung', 'Pitești|Mioveni Dacia|Ștefănești|Topoloveni|Costești|Curtea de Argeș|Poenari|Vidraru Dam|Câmpulung Muscel']
    ]),
    ro_buzau: bangun(RS, 'Buzău (Buzău, Râmnicu Sărat, Berca & Nehoiu)', [
      ['ro_buz_kota', 'Buzău, Râmnicu Sărat, Berca & Nehoiu', 45.1500, 26.8333, 'mulus', 'Buzău|Berca Mud Volcanoes|Sărata-Monteoru|Pătârlagele|Nehoiu|Pogoanele|Râmnicu Sărat']
    ]),
    ro_ialomita: bangun(RS, 'Ialomița (Slobozia, Fetești, Urziceni & Țăndărei)', [
      ['ro_ial_kota', 'Slobozia, Amara, Fetești, Urziceni & Țăndărei', 44.5642, 27.3661, 'tol', 'Slobozia|Amara Spa|Fetești Bridge|Țăndărei|Urziceni|Fierbinți-Târg|Căzănești']
    ]),
    ro_calarasi: bangun(RS, 'Călărași (Călărași, Oltenița, Lehliu Gară & Chiciu)', [
      ['ro_cal_kota', 'Călărași, Oltenița, Budești & Lehliu Gară', 44.2050, 27.3336, 'mulus', 'Călărași|Chiciu–Ostrov Ferry (↔ Silistra Bulgaria)|Oltenița|Budești|Fundulea|Lehliu Gară']
    ]),
    ro_teleorman: bangun(RS, 'Teleorman (Alexandria, Roșiorii de Vede, Turnu Măgurele & Zimnicea)', [
      ['ro_tel_kota', 'Alexandria, Roșiorii de Vede, Turnu Măgurele & Zimnicea', 43.9686, 25.3333, 'mulus', 'Alexandria|Roșiorii de Vede|Turnu Măgurele|Zimnicea Danube|Videle']
    ]),
    ro_dolj: bangun(RS, 'Dolj (Craiova, Băilești, Calafat, Filiași & Bechet)', [
      ['ro_dlj_kota', 'Craiova, Băilești, Calafat, Filiași & Bechet', 44.3302, 23.7949, 'kota', 'Craiova|Filiași|Segarcea|Băilești|Calafat–Vidin Bridge (↔ Bulgaria)|Bechet Ferry|Dăbuleni']
    ]),
    ro_olt: bangun(RS, 'Olt (Slatina, Caracal, Balș, Corabia & Scornicești)', [
      ['ro_olt_kota', 'Slatina, Caracal, Balș, Corabia & Drăgănești-Olt', 44.4304, 24.3642, 'mulus', 'Slatina|Balș|Scornicești|Piatra-Olt|Caracal|Drăgănești-Olt|Corabia Danube|Potcoava']
    ]),
    ro_valcea: bangun(RS, 'Vâlcea (Râmnicu Vâlcea, Drăgășani, Călimănești & Horezu)', [
      ['ro_vlc_kota', 'Râmnicu Vâlcea, Horezu, Călimănești & Drăgășani', 45.0997, 24.3693, 'gunung', 'Râmnicu Vâlcea|Călimănești Cozia|Băile Olănești|Băile Govora|Horezu (UNESCO)|Brezoi|Drăgășani|Băbeni']
    ]),
    ro_gorj: bangun(RS, 'Gorj (Târgu Jiu, Motru, Rovinari, Bumbești-Jiu & Novaci)', [
      ['ro_gor_kota', 'Târgu Jiu, Motru, Tismana, Novaci & Rânca', 45.0378, 23.2747, 'gunung', 'Târgu Jiu Brâncuși|Bumbești-Jiu|Novaci|Rânca Transalpina|Târgu Cărbunești|Rovinari|Motru|Tismana']
    ]),
    ro_mehedinti: bangun(RS, 'Mehedinți (Drobeta-Turnu Severin, Orșova, Strehaia & Iron Gates)', [
      ['ro_mhd_kota', 'Drobeta-Turnu Severin, Orșova, Baia de Aramă & Strehaia', 44.6369, 22.6597, 'bukit', 'Drobeta-Turnu Severin|Iron Gates Dam (↔ Serbia)|Orșova|Decebalus Rock|Baia de Aramă|Strehaia|Vânju Mare']
    ]),
    ro_braila: bangun(RS, 'Brăila (Brăila, Ianca, Însurăței & Făurei)', [
      ['ro_brl_kota', 'Brăila, Lacu Sărat, Ianca & Însurăței', 45.2692, 27.9575, 'mulus', 'Brăila|Brăila Suspension Bridge|Lacu Sărat|Ianca|Însurăței|Făurei']
    ])
  };

  var RT = 'Rumania Timur (Dobrogea Laut Hitam & Moldavia · 10 Județe)';
  var RO_TIMUR = {
    ro_constanta: bangun(RT, 'Constanța (Constanța, Mangalia, Medgidia, Mamaia & Năvodari)', [
      ['ro_cnt_kota', 'Constanța, Mamaia, Năvodari, Eforie, Mangalia & Medgidia', 44.1598, 28.6348, 'pesisir', 'Constanța Port|Carol I Mosque|Mamaia|Năvodari|Eforie Nord|Costinești|Mangalia|Vama Veche (↔ Bulgaria)|Medgidia|Cernavodă|Hârșova']
    ]),
    ro_tulcea: bangun(RT, 'Tulcea (Tulcea, Delta Danube, Sulina, Măcin & Babadag)', [
      ['ro_tlc_kota', 'Tulcea, Sulina, Babadag, Măcin & Isaccea', 45.1667, 28.8000, 'pesisir', 'Tulcea|Danube Delta (UNESCO)|Sulina|Sfântu Gheorghe Delta|Babadag Mosque|Isaccea Ferry (↔ Ukraina)|Măcin']
    ]),
    ro_galati: bangun(RT, 'Galați (Galați, Tecuci, Târgu Bujor & Berești)', [
      ['ro_gal_kota', 'Galați, Tecuci, Târgu Bujor & Giurgiulești', 45.4353, 28.0080, 'kota', 'Galați Port|Giurgiulești (↔ Moldova/Ukraina)|Tecuci|Târgu Bujor|Berești|Pechea']
    ]),
    ro_vrancea: bangun(RT, 'Vrancea (Focșani, Adjud, Mărășești, Odobești & Panciu)', [
      ['ro_vra_kota', 'Focșani, Adjud, Panciu, Odobești & Lepșa', 45.6967, 27.1833, 'bukit', 'Focșani|Odobești|Panciu|Mărășești|Adjud|Lepșa Cheile Tișiței']
    ]),
    ro_bacau: bangun(RT, 'Bacău (Bacău, Onești, Moinești, Comănești & Slănic-Moldova)', [
      ['ro_bac_kota', 'Bacău, Onești, Moinești, Târgu Ocna & Slănic-Moldova', 46.5670, 26.9146, 'mulus', 'Bacău|Buhuși|Onești|Târgu Ocna|Slănic-Moldova|Moinești|Comănești|Dărmănești']
    ]),
    ro_vaslui: bangun(RT, 'Vaslui (Vaslui, Bârlad, Huși, Negrești & Albița)', [
      ['ro_vas_kota', 'Vaslui, Bârlad, Huși, Murgeni & Albița', 46.6407, 27.7276, 'mulus', 'Vaslui|Negrești|Bârlad|Huși|Albița Border (↔ Moldova)|Murgeni']
    ]),
    ro_neamt: bangun(RT, 'Neamț (Piatra Neamț, Roman, Târgu Neamț & Bicaz)', [
      ['ro_nmt_kota', 'Piatra Neamț, Roman, Târgu Neamț & Bicaz', 46.9275, 26.3708, 'gunung', 'Piatra Neamț|Roznov|Roman|Târgu Neamț Citadel|Agapia|Văratec|Bicaz Gorge|Durău Ceahlău']
    ]),
    ro_iasi: bangun(RT, 'Iași (Iași, Pașcani, Târgu Frumos, Hârlău & Sculeni)', [
      ['ro_ias_kota', 'Iași, Pașcani, Târgu Frumos, Hârlău & Sculeni', 47.1585, 27.6014, 'kota', 'Iași Palace of Culture|Copou|Sculeni Border (↔ Moldova)|Podu Iloaiei|Târgu Frumos|Hârlău|Pașcani']
    ]),
    ro_botosani: bangun(RT, 'Botoșani (Botoșani, Dorohoi, Darabani, Săveni & Flămânzi)', [
      ['ro_bot_kota', 'Botoșani, Dorohoi, Darabani & Stânca-Costești', 47.7487, 26.6695, 'mulus', 'Botoșani|Ipotești|Vorona|Flămânzi|Dorohoi|Darabani|Săveni|Ștefănești Stânca-Costești (↔ Moldova)']
    ]),
    ro_suceava: bangun(RT, 'Suceava (Suceava, Rădăuți, Fălticeni, Gura Humorului & Vatra Dornei)', [
      ['ro_suc_kota', 'Suceava, Fălticeni, Rădăuți, Gura Humorului & Vatra Dornei', 47.6514, 26.2556, 'gunung', 'Suceava Fortress|Fălticeni|Gura Humorului|Voroneț (UNESCO)|Câmpulung Moldovenesc|Vatra Dornei|Rădăuți|Putna|Siret (↔ Ukraina)']
    ])
  };

  var TR = 'Transylvania (Brașov–Sibiu–Cluj-Napoca–Sighișoara · 10 Județe)';
  var RO_TRANSYLVANIA = {
    ro_brasov: bangun(TR, 'Brașov (Brașov, Făgăraș, Săcele, Râșnov, Bran & Predeal)', [
      ['ro_brs_kota', 'Brașov, Poiana Brașov, Bran, Râșnov & Făgăraș', 45.6580, 25.6012, 'gunung', 'Brașov Black Church|Poiana Brașov|Săcele|Predeal|Râșnov|Bran Castle|Zărnești|Codlea|Făgăraș|Rupea']
    ]),
    ro_covasna: bangun(TR, 'Covasna (Sfântu Gheorghe, Târgu Secuiesc, Covasna & Baraolt)', [
      ['ro_cov_kota', 'Sfântu Gheorghe, Târgu Secuiesc, Covasna & Balvanyos', 45.8636, 25.7875, 'gunung', 'Sfântu Gheorghe|Târgu Secuiesc|Covasna|Întorsura Buzăului|Baraolt|Balvanyos Saint Anne']
    ]),
    ro_harghita: bangun(TR, 'Harghita (Miercurea Ciuc, Odorheiu Secuiesc, Gheorgheni & Toplița)', [
      ['ro_har_kota', 'Miercurea Ciuc, Odorheiu Secuiesc, Gheorgheni & Praid', 46.3595, 25.8016, 'gunung', 'Miercurea Ciuc|Băile Tușnad|Odorheiu Secuiesc|Cristuru Secuiesc|Praid Salt Mine|Gheorgheni|Lacu Roșu|Toplița']
    ]),
    ro_mures: bangun(TR, 'Mureș (Târgu Mureș, Sighișoara, Reghin, Târnăveni & Sovata)', [
      ['ro_mur_kota', 'Târgu Mureș, Sighișoara, Reghin, Sovata & Luduș', 46.5386, 24.5514, 'bukit', 'Târgu Mureș|Sighișoara (UNESCO)|Sovata Bear Lake|Reghin|Târnăveni|Luduș|Iernut|Sângeorgiu de Pădure']
    ]),
    ro_sibiu: bangun(TR, 'Sibiu (Sibiu, Mediaș, Cisnădie, Avrig & Agnita)', [
      ['ro_sib_kota', 'Sibiu, Mediaș, Cisnădie, Păltiniș & Bâlea', 45.7983, 24.1256, 'gunung', 'Sibiu Piața Mare|Cisnădie|Păltiniș|Avrig|Cârțișoara Bâlea Lake|Mediaș|Biertan (UNESCO)|Dumbrăveni|Agnita']
    ]),
    ro_alba: bangun(TR, 'Alba (Alba Iulia, Sebeș, Aiud, Blaj, Cugir & Câmpeni)', [
      ['ro_alb_kota', 'Alba Iulia, Sebeș, Aiud, Blaj & Munții Apuseni', 46.0733, 23.5805, 'bukit', 'Alba Iulia Citadel|Sebeș|Cugir|Aiud|Ocna Mureș|Blaj|Abrud|Roșia Montană|Câmpeni|Scărișoara']
    ]),
    ro_hunedoara: bangun(TR, 'Hunedoara (Deva, Hunedoara, Petroșani, Lupeni & Hațeg)', [
      ['ro_hun_kota', 'Deva, Hunedoara, Orăștie, Hațeg & Petroșani', 45.7697, 22.9056, 'gunung', 'Deva|Hunedoara Corvin Castle|Simeria|Orăștie|Sarmizegetusa Regia|Hațeg|Brad|Petroșani|Lupeni|Vulcan']
    ]),
    ro_cluj: bangun(TR, 'Cluj (Cluj-Napoca, Turda, Dej, Câmpia Turzii, Gherla & Huedin)', [
      ['ro_clj_kota', 'Cluj-Napoca, Turda, Dej, Gherla & Huedin', 46.7712, 23.6236, 'kota', 'Cluj-Napoca|Florești|Turda Salina|Câmpia Turzii|Gherla|Dej|Huedin|Beliș Apuseni']
    ]),
    ro_bistrita: bangun(TR, 'Bistrița-Năsăud (Bistrița, Beclean, Năsăud & Sângeorz-Băi)', [
      ['ro_bis_kota', 'Bistrița, Beclean, Năsăud, Colibița & Sângeorz-Băi', 47.1332, 24.5001, 'gunung', 'Bistrița|Colibița Lake|Tihuța Pass|Beclean|Năsăud|Sângeorz-Băi|Rodna']
    ]),
    ro_salaj: bangun(TR, 'Sălaj (Zalău, Șimleu Silvaniei, Jibou & Cehu Silvaniei)', [
      ['ro_sal_kota', 'Zalău, Jibou, Șimleu Silvaniei & Cehu Silvaniei', 47.1833, 23.0500, 'bukit', 'Zalău|Porolissum|Jibou|Șimleu Silvaniei|Cehu Silvaniei|Crasna']
    ])
  };

  var RB = 'Rumania Barat (Timișoara–Oradea–Maramureș · 6 Județe)';
  var RO_BARAT = {
    ro_timis: bangun(RB, 'Timiș (Timișoara, Lugoj, Sânnicolau Mare, Jimbolia & Moravița)', [
      ['ro_tim_kota', 'Timișoara, Lugoj, Sânnicolau Mare, Buziaș & Moravița', 45.7489, 21.2087, 'kota', 'Timișoara|Giroc|Dumbrăvița|Lugoj|Făget|Buziaș|Sânnicolau Mare|Jimbolia|Deta|Moravița (↔ Serbia)']
    ]),
    ro_caras: bangun(RB, 'Caraș-Severin (Reșița, Caransebeș, Oravița, Moldova Nouă & Herculane)', [
      ['ro_car_kota', 'Reșița, Caransebeș, Băile Herculane & Oravița', 45.3000, 21.8833, 'gunung', 'Reșița|Bocșa|Caransebeș|Oțelu Roșu|Oravița|Anina|Moldova Nouă|Băile Herculane|Cheile Nerei']
    ]),
    ro_arad: bangun(RB, 'Arad (Arad, Pecica, Lipova, Ineu, Chișineu-Criș & Nădlac)', [
      ['ro_ard_kota', 'Arad, Pecica, Lipova, Ineu & Nădlac A1', 46.1866, 21.3123, 'tol', 'Arad Fortress|Pecica|Nădlac A1 (↔ Szeged Hungaria)|Curtici|Sântana|Lipova|Ineu|Sebiș|Chișineu-Criș']
    ]),
    ro_bihor: bangun(RB, 'Bihor (Oradea, Salonta, Marghita, Beiuș, Băile Felix & Borș)', [
      ['ro_bih_kota', 'Oradea, Băile Felix, Salonta, Beiuș & Borș', 47.0465, 21.9189, 'kota', 'Oradea|Băile Felix|Borș A3 (↔ Debrecen Hungaria)|Salonta|Marghita|Săcueni|Aleșd|Beiuș|Ștei Apuseni']
    ]),
    ro_satumare: bangun(RB, 'Satu Mare (Satu Mare, Carei, Negrești-Oaș, Tășnad & Petea)', [
      ['ro_sat_kota', 'Satu Mare, Carei, Negrești-Oaș, Tășnad & Petea', 47.8017, 22.8576, 'mulus', 'Satu Mare|Petea (↔ Hungaria)|Carei Castle|Tășnad|Ardud|Livada|Halmeu (↔ Ukraina)|Negrești-Oaș']
    ]),
    ro_maramures: bangun(RB, 'Maramureș (Baia Mare, Sighetu Marmației, Borșa, Vișeu & Săpânța)', [
      ['ro_mar_kota', 'Baia Mare, Sighetu Marmației, Borșa, Vișeu & Târgu Lăpuș', 47.6567, 23.5850, 'gunung', 'Baia Mare|Baia Sprie|Cavnic|Târgu Lăpuș|Sighetu Marmației (↔ Ukraina)|Săpânța Merry Cemetery|Bârsana (UNESCO)|Vișeu de Sus|Borșa']
    ])
  };

  var PENDUDUK_RO = {
    ro_bukares: 1716000, ro_iasi: 760000, ro_cluj: 679000, ro_prahova: 695000, ro_timis: 650000,
    ro_constanta: 655000, ro_suceava: 642000, ro_dolj: 599000, ro_bacau: 601000, ro_brasov: 546000,
    ro_arges: 569000, ro_bihor: 551000, ro_ilfov: 542000, ro_mures: 518000, ro_galati: 496000,
    ro_dambovita: 479000, ro_maramures: 452000, ro_neamt: 454000, ro_buzau: 404000, ro_arad: 410000,
    ro_sibiu: 388000, ro_olt: 383000, ro_botosani: 392000, ro_vaslui: 374000, ro_valcea: 341000,
    ro_vrancea: 335000, ro_satumare: 330000, ro_hunedoara: 361000, ro_alba: 325000, ro_teleorman: 323000,
    ro_gorj: 314000, ro_braila: 281000, ro_harghita: 291000, ro_calarasi: 283000, ro_bistrita: 295000,
    ro_giurgiu: 262000, ro_ialomita: 250000, ro_caras: 246000, ro_mehedinti: 234000, ro_salaj: 212000,
    ro_covasna: 200000, ro_tulcea: 193000
  };
  var IBADAH_RO = {
    ro_buh_kota: ['People\'s Salvation Cathedral Bucharest', 'Stavropoleos Monastery', 'Bucharest Mosque'],
    ro_ilf_kota: ['Snagov Monastery', 'Cernica Monastery'],
    ro_grg_kota: ['Assumption of the Virgin Cathedral Giurgiu'],
    ro_prh_kota: ['Sinaia Monastery', 'St. John Cathedral Ploiești'],
    ro_dmb_kota: ['Dealu Monastery Târgoviște'],
    ro_arg_kota: ['Curtea de Argeș Cathedral'],
    ro_buz_kota: ['Assumption Cathedral Buzău'],
    ro_ial_kota: ['Ascension Cathedral Slobozia'],
    ro_cal_kota: ['St. Nicholas Cathedral Călărași'],
    ro_tel_kota: ['St. Alexander Cathedral Alexandria'],
    ro_dlj_kota: ['St. Demetrius Cathedral Craiova'],
    ro_olt_kota: ['Ionașcu Church Slatina'],
    ro_vlc_kota: ['Cozia Monastery', 'Horezu Monastery (UNESCO)'],
    ro_gor_kota: ['Tismana Monastery', 'Sts. Voivodes Church Târgu Jiu'],
    ro_mhd_kota: ['Nativity of the Mother of God Cathedral Drobeta-Turnu Severin'],
    ro_brl_kota: ['Greek Church Brăila'],
    ro_cnt_kota: ['Carol I Mosque Constanța', 'Esmahan Sultan Mosque Mangalia'],
    ro_tlc_kota: ['Gazi Ali Pasha Mosque Babadag', 'St. Nicholas Cathedral Tulcea'],
    ro_gal_kota: ['Precista Church Galați'],
    ro_vra_kota: ['St. Paraskeva Church Focșani'],
    ro_bac_kota: ['Precista Church Bacău'],
    ro_vas_kota: ['St. John the Baptist Church Vaslui'],
    ro_nmt_kota: ['Neamț Monastery', 'Agapia Monastery'],
    ro_ias_kota: ['Metropolitan Cathedral Iași', 'Three Hierarchs Monastery'],
    ro_bot_kota: ['St. Nicholas Church Botoșani'],
    ro_suc_kota: ['Voroneț Monastery (UNESCO)', 'Sucevița Monastery'],
    ro_brs_kota: ['Black Church Brașov'],
    ro_cov_kota: ['Reformed Fortified Church Sfântu Gheorghe'],
    ro_har_kota: ['Șumuleu Ciuc Sanctuary'],
    ro_mur_kota: ['Ascension Cathedral Târgu Mureș', 'Sighișoara Church on the Hill'],
    ro_sib_kota: ['Evangelical Cathedral Sibiu', 'Biertan Fortified Church (UNESCO)'],
    ro_alb_kota: ['Coronation Cathedral Alba Iulia'],
    ro_hun_kota: ['Prislop Monastery', 'St. Nicholas Church Densuș'],
    ro_clj_kota: ['St. Michael\'s Church Cluj-Napoca', 'Dormition Cathedral Cluj'],
    ro_bis_kota: ['Evangelical Church Bistrița'],
    ro_sal_kota: ['Assumption Cathedral Zalău'],
    ro_tim_kota: ['Timișoara Orthodox Cathedral'],
    ro_car_kota: ['Adormirea Maicii Domnului Church Reșița'],
    ro_ard_kota: ['Holy Trinity Cathedral Arad'],
    ro_bih_kota: ['Moon Church Oradea', 'St. Mary Cathedral Oradea'],
    ro_sat_kota: ['Roman Catholic Cathedral Satu Mare'],
    ro_mar_kota: ['Bârsana Monastery (UNESCO)', 'Wooden Church Săpânța']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_RO, { luarNegeri: true, negara: 'ro', penduduk: PENDUDUK_RO }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ro_selatan', 'Rumania Selatan: Bukares, Muntenia & Oltenia (16 Wilayah)', RO_SELATAN);
  daftar('ro_timur', 'Rumania Timur: Dobrogea & Moldavia (10 Județe)', RO_TIMUR);
  daftar('ro_transylvania', 'Rumania Tengah: Transylvania (10 Județe)', RO_TRANSYLVANIA);
  daftar('ro_barat', 'Rumania Barat: Banat, Crișana & Maramureș (6 Județe)', RO_BARAT);
})(typeof window !== 'undefined' ? window : this);
