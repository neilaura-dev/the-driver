/* prancis.js — Peta Republik Prancis (France Métropolitaine) SUPER DETIL 100%:
   13/13 Region · 96/96 Departemen · 71 Kota/Pulau Hub Travel · 20/20 Arrondissement Paris · lengkap Korsika & pulau pesisir.
   Setiap koordinat (lat, lon) akurat dunia nyata agar jarak, waktu tempuh, tol péage & batas kecepatan Autoroute (130 km/j kering / 110 km/j hujan),
   Route Nationale (80–90 km/j), Alpen/Pirenia (70–80 km/j), Eurotunnel & Feri 100% realistis.
   Menghubungkan Belgia, Luksemburg, Jerman, Swiss, Italia, Monako, Andorra, Spanyol, Inggris & Irlandia. Zona waktu CET/CEST (UTC+1/+2). */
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

  /* =====================================================================
     1. PRANCIS UTARA, BARAT & PARIS (6 Region)
     ===================================================================== */
  var FU = 'Prancis Utara, Barat & Paris (6 Region)';
  var FR_UTARA = {
    /* 1. ÎLE-DE-FRANCE (8/8 Departemen · 4 Hub · 20/20 Arrondissement Paris) */
    fr_paris: bangun(FU, 'Paris (Ibu Kota · 20/20 Arrondissements Lengkap)', [
      ['fr_par_1', '1er Arr. Louvre & Palais-Royal', 48.8606, 2.3376, 'kota', 'Musée du Louvre|Palais-Royal|Jardin des Tuileries|Place Vendôme|Les Halles|Pont Neuf'],
      ['fr_par_2', '2e Arr. Bourse & Sentier', 48.8686, 2.3414, 'kota', 'Palais Brongniart|Sentier|Rue Montorgueil|Passage des Panoramas|Opéra-Comique'],
      ['fr_par_3', '3e Arr. Le Marais Utara', 48.8630, 2.3626, 'kota', 'Haut-Marais|Musée Picasso|Arts et Métiers|Place de la République (Nord)|Carreau du Temple'],
      ['fr_par_4', '4e Arr. Hôtel de Ville & Notre-Dame', 48.8546, 2.3574, 'kota', 'Notre-Dame de Paris|Île de la Cité|Île Saint-Louis|Centre Pompidou|Place des Vosges|Hôtel de Ville'],
      ['fr_par_5', '5e Arr. Quartier Latin & Panthéon', 48.8448, 2.3500, 'kota', 'Grande Mosquée de Paris|Sorbonne|Panthéon|Jardin des Plantes|Rue Mouffetard|Arènes de Lutèce'],
      ['fr_par_6', '6e Arr. Saint-Germain-des-Prés', 48.8495, 2.3324, 'kota', 'Jardin du Luxembourg|Saint-Germain-des-Prés|Odéon|Saint-Sulpice|Pont des Arts'],
      ['fr_par_7', '7e Arr. Tour Eiffel & Invalides', 48.8566, 2.3125, 'kota', 'Eiffel Tower|Champ de Mars|Les Invalides|Musée d\'Orsay|Musée Rodin|Assemblée Nationale'],
      ['fr_par_8', '8e Arr. Champs-Élysées & Arc de Triomphe', 48.8744, 2.3106, 'kota', 'Champs-Élysées|Arc de Triomphe|Place de la Concorde|Palais de l\'Élysée|Madeleine|Grand Palais'],
      ['fr_par_9', '9e Arr. Opéra Garnier & Pigalle', 48.8768, 2.3375, 'kota', 'Opéra Garnier|Galeries Lafayette|Printemps|South Pigalle|Square Montholon'],
      ['fr_par_10', '10e Arr. Gare du Nord & Canal Saint-Martin', 48.8761, 2.3596, 'kota', 'Gare du Nord|Gare de l\'Est|Canal Saint-Martin|Porte Saint-Martin|Hôpital Saint-Louis'],
      ['fr_par_11', '11e Arr. Bastille & Oberkampf', 48.8594, 2.3795, 'kota', 'Place de la Bastille|Oberkampf|Rue de la Roquette|Cirque d\'Hiver|Nation (Ouest)'],
      ['fr_par_12', '12e Arr. Bercy & Bois de Vincennes', 48.8400, 2.3885, 'kota', 'Gare de Lyon|Bercy Village|Accor Arena|Bois de Vincennes|Place de la Nation|Château de Vincennes'],
      ['fr_par_13', '13e Arr. Place d\'Italie & Bibliothèque', 48.8322, 2.3561, 'kota', 'Place d\'Italie|Quartier Asiatique|BnF François Mitterrand|Butte-aux-Cailles|Station F'],
      ['fr_par_14', '14e Arr. Montparnasse & Catacombes', 48.8331, 2.3264, 'kota', 'Tour Montparnasse|Catacombs of Paris|Denfert-Rochereau|Parc Montsouris|Alésia'],
      ['fr_par_15', '15e Arr. Vaugirard & Beaugrenelle', 48.8421, 2.2990, 'kota', 'Beaugrenelle|Porte de Versailles|Parc André Citroën|Rue du Commerce|Bir-Hakeim'],
      ['fr_par_16', '16e Arr. Trocadéro & Bois de Boulogne', 48.8637, 2.2769, 'kota', 'Trocadéro|Bois de Boulogne|Auteuil|Passy|Parc des Princes|Roland-Garros'],
      ['fr_par_17', '17e Arr. Batignolles & Monceau', 48.8872, 2.3095, 'kota', 'Batignolles|Parc Monceau|Ternes|Place de Clichy|Porte Maillot'],
      ['fr_par_18', '18e Arr. Montmartre & Sacré-Cœur', 48.8925, 2.3444, 'kota', 'Sacré-Cœur|Montmartre|Moulin Rouge|Barbès|Goutte d\'Or|Lamarck'],
      ['fr_par_19', '19e Arr. La Villette & Buttes-Chaumont', 48.8825, 2.3822, 'kota', 'Parc des Buttes-Chaumont|Parc de la Villette|Cité des Sciences|Philharmonie|Canal de l\'Ourcq'],
      ['fr_par_20', '20e Arr. Belleville & Père-Lachaise', 48.8646, 2.3987, 'kota', 'Père-Lachaise Cemetery|Belleville|Ménilmontant|Gambetta|Porte de Bagnolet']
    ]),
    fr_versailles: bangun(FU, 'Versailles, La Défense & Yvelines (78/92)', [
      ['fr_ver_kota', 'Versailles, Saint-Germain & Rambouillet (78)', 48.8049, 2.1204, 'kota', 'Palace of Versailles (UNESCO)|Saint-Germain-en-Laye|Poissy|Mantes-la-Jolie|Rambouillet|Conflans-Sainte-Honorine|Vélizy'],
      ['fr_ver_92', 'La Défense, Nanterre & Boulogne (92)', 48.8924, 2.2380, 'kota', 'La Défense|Nanterre|Boulogne-Billancourt|Neuilly-sur-Seine|Courbevoie|Issy-les-Moulineaux|Levallois-Perret|Asnières|Colombes|Rueil-Malmaison']
    ]),
    fr_roissy_cdg: bangun(FU, 'Roissy CDG, Saint-Denis & Val-d\'Oise (93/95)', [
      ['fr_cdg_93', 'Saint-Denis, Roissy CDG & Bobigny (93)', 48.9362, 2.3574, 'tol', 'Stade de France|Basilique Saint-Denis|Bobigny|Aubervilliers|Montreuil|Noisy-le-Grand|Le Bourget Airport|Aulnay-sous-Bois|Épinay-sur-Seine|Drancy'],
      ['fr_cdg_95', 'Airport CDG, Cergy & Pontoise (95)', 49.0097, 2.5479, 'tol', 'Paris Charles de Gaulle Airport (CDG)|Roissy-en-France|Cergy|Pontoise|Argenteuil|Sarcelles|Enghien-les-Bains|Auvers-sur-Oise']
    ]),
    fr_fontainebleau: bangun(FU, 'Marne-la-Vallée, Créteil & Fontainebleau (77/91/94)', [
      ['fr_ftb_77', 'Disneyland Paris, Meaux, Melun & Fontainebleau (77)', 48.4047, 2.7016, 'mulus', 'Château de Fontainebleau (UNESCO)|Melun|Meaux|Chelles|Disneyland Paris (Chessy)|Marne-la-Vallée|Provins (UNESCO)|Coulommiers|Nemours'],
      ['fr_ftb_94', 'Créteil, Orly Airport & Évry (91/94)', 48.7904, 2.4556, 'tol', 'Créteil|Paris Orly Airport (ORY)|Vitry-sur-Seine|Champigny-sur-Marne|Saint-Maur|Évry-Courcouronnes|Massy|Palaiseau|Étampes|Corbeil-Essonnes']
    ]),

    /* 2. HAUTS-DE-FRANCE (5/5 Departemen · 5 Hub) */
    fr_hautsdefrance: bangun(FU, 'Lille Métropole & Nord (59)', [
      ['fr_hdf_kota', 'Lille, Roubaix & Tourcoing (59)', 50.6292, 3.0573, 'kota', 'Lille Grand-Place|Vieux-Lille|Roubaix|Tourcoing|Villeneuve-d\'Ascq|Douai|Cambrai|Maubeuge|Dunkerque-Nord']
    ]),
    fr_calais: bangun(FU, 'Calais, Dunkirk & Côte d\'Opale (62/59)', [
      ['fr_cal_kota', 'Calais Eurotunnel, Dunkirk & Boulogne', 50.9513, 1.8587, 'pesisir', 'Calais Eurotunnel (↔ Folkestone UK)|Calais Ferry Port (↔ Dover UK)|Dunkirk (Dunkerque)|Boulogne-sur-Mer|Le Touquet-Paris-Plage|Saint-Omer|Wimereux']
    ]),
    fr_arras: bangun(FU, 'Arras, Lens, Béthune & Valenciennes (62/59)', [
      ['fr_arr_kota', 'Arras, Lens, Béthune & Valenciennes', 50.2910, 2.7775, 'tol', 'Arras Grand-Place|Louvre-Lens|Béthune|Valenciennes|Hénin-Beaumont|Liévin|Vimy Ridge']
    ]),
    fr_amiens: bangun(FU, 'Amiens & Baie de Somme (80)', [
      ['fr_ami_kota', 'Amiens, Abbeville & Somme (80)', 49.8941, 2.2958, 'mulus', 'Amiens Cathedral (UNESCO)|Abbeville|Baie de Somme|Saint-Valery-sur-Somme|Péronne|Albert|Montdidier']
    ]),
    fr_beauvais: bangun(FU, 'Beauvais, Compiègne & Aisne (60/02)', [
      ['fr_bea_kota', 'Beauvais, Compiègne, Saint-Quentin & Laon', 49.4295, 2.0807, 'mulus', 'Beauvais Cathedral|Château de Compiègne|Chantilly|Creil|Senlis|Laon (02)|Saint-Quentin|Soissons|Château-Thierry']
    ]),

    /* 3. NORMANDIE (5/5 Departemen · 5 Hub) */
    fr_normandie: bangun(FU, 'Rouen & Eure (Seine-Maritime 76 / Eure 27)', [
      ['fr_nor_kota', 'Rouen, Dieppe & Évreux (76/27)', 49.4432, 1.0999, 'kota', 'Rouen Cathedral|Gros-Horloge|Dieppe (↔ Newhaven UK)|Elbeuf|Évreux (27)|Giverny (Monet)|Vernon|Louviers|Bernay']
    ]),
    fr_lehavre: bangun(FU, 'Le Havre, Étretat & Honfleur (76/14)', [
      ['fr_leh_kota', 'Le Havre Port, Étretat, Fécamp & Honfleur', 49.4944, 0.1079, 'pesisir', 'Le Havre (UNESCO)|Étretat Cliffs|Fécamp|Yvetot|Pont de Normandie|Honfleur|Trouville-sur-Mer']
    ]),
    fr_caen: bangun(FU, 'Caen, Bayeux & Pantai D-Day (14/61)', [
      ['fr_cae_kota', 'Caen, Bayeux, Deauville & Orne (14/61)', 49.1829, -0.3707, 'pesisir', 'Caen Castle|Ouistreham Ferry (↔ Portsmouth UK)|Bayeux Tapestry|Omaha Beach|Arromanches|Deauville|Lisieux|Falaise|Alençon (61)|Argentan|Flers']
    ]),
    fr_cherbourg: bangun(FU, 'Cherbourg & Semenanjung Cotentin (50)', [
      ['fr_che_kota', 'Cherbourg-en-Cotentin & Saint-Lô (50)', 49.6337, -1.6221, 'pesisir', 'Cherbourg Port (↔ Portsmouth/Rosslare)|Barfleur|Saint-Vaast-la-Hougue|Carentan|Sainte-Mère-Église|Utah Beach|Saint-Lô|Coutances']
    ]),
    fr_montsaintmichel: bangun(FU, 'Mont-Saint-Michel & Granville (50)', [
      ['fr_msm_kota', 'Mont-Saint-Michel (UNESCO) & Avranches', 48.6361, -1.5115, 'pesisir', 'Mont-Saint-Michel Abbey|Avranches|Granville|Pontorson|Villedieu-les-Poêles|Vire|Mortain']
    ]),

    /* 4. BRETAGNE (4/4 Departemen · 6 Hub incl. Belle-Île) */
    fr_bretagne: bangun(FU, 'Rennes & Ille-et-Vilaine (35)', [
      ['fr_bre_kota', 'Rennes, Vitré & Fougères (35)', 48.1173, -1.6778, 'kota', 'Rennes Parlement de Bretagne|Cesson-Sévigné|Bruz|Fougères|Vitré|Redon|Brocéliande']
    ]),
    fr_saintmalo: bangun(FU, 'Saint-Malo, Dinan & Saint-Brieuc (35/22)', [
      ['fr_sml_kota', 'Saint-Malo, Dinard & Côtes-d\'Armor (22)', 48.6493, -2.0257, 'pesisir', 'Saint-Malo Walled City (↔ Portsmouth UK)|Dinard|Cancale|Dinan|Saint-Brieuc (22)|Lannion|Perros-Guirec (Côte de Granit Rose)|Guingamp']
    ]),
    fr_brest: bangun(FU, 'Brest, Roscoff & Finistère Utara (29)', [
      ['fr_brs_kota', 'Brest, Morlaix & Roscoff (29)', 48.3904, -4.4861, 'pesisir', 'Brest Naval Port|Océanopolis|Landerneau|Morlaix|Roscoff Ferry (↔ Plymouth/Cork)|Crozon Peninsula'],
      ['fr_brs_ouessant', 'Île d\'Ouessant & Molène (29)', 48.4581, -5.0956, 'pesisir', 'Île d\'Ouessant|Lampaul|Phare du Créac\'h|Île-Molène|Pointe de Pern', 1]
    ]),
    fr_quimper: bangun(FU, 'Quimper, Concarneau & Pointe du Raz (29)', [
      ['fr_qui_kota', 'Quimper, Concarneau & Douarnenez (29)', 47.9975, -4.0979, 'pesisir', 'Quimper Cathedral|Concarneau Ville Close|Douarnenez|Pointe du Raz|Bénodet|Pont-Aven|Quimperlé']
    ]),
    fr_vannes: bangun(FU, 'Vannes, Lorient & Carnac (Morbihan 56)', [
      ['fr_van_kota', 'Vannes, Lorient, Auray & Quiberon (56)', 47.6582, -2.7608, 'pesisir', 'Vannes Golfe du Morbihan|Lorient|Carnac Megaliths|Auray|Quiberon|Pontivy|Ploërmel|Sarzeau']
    ]),
    fr_belleile: bangun(FU, 'Belle-Île-en-Mer & Pulau Morbihan (56)', [
      ['fr_bil_pulau', 'Belle-Île-en-Mer (Le Palais & Sauzon)', 47.3455, -3.1538, 'pesisir', 'Le Palais|Sauzon|Bangor|Locmaria|Aiguilles de Port-Coton|Île de Groix|Île-aux-Moines', 1]
    ]),

    /* 5. PAYS DE LA LOIRE (5/5 Departemen · 4 Hub) */
    fr_paysdelaloire: bangun(FU, 'Nantes & Saint-Nazaire (Loire-Atlantique 44)', [
      ['fr_pdl_kota', 'Nantes, Saint-Nazaire & La Baule (44)', 47.2184, -1.5536, 'kota', 'Nantes Machines de l\'Île|Château des Ducs de Bretagne|Rezé|Saint-Herblain|Saint-Nazaire|La Baule|Guérande|Pornic|Clisson']
    ]),
    fr_angers: bangun(FU, 'Angers, Saumur & Cholet (Maine-et-Loire 49)', [
      ['fr_ang_kota', 'Angers, Saumur & Cholet (49)', 47.4784, -0.5632, 'tol', 'Angers Castle|Saumur|Cholet|Avrillé|Doué-la-Fontaine|Baugé|Segré']
    ]),
    fr_lemans: bangun(FU, 'Le Mans & Laval (Sarthe 72 / Mayenne 53)', [
      ['fr_lem_kota', 'Le Mans 24h & Laval (72/53)', 48.0061, 0.1996, 'tol', 'Le Mans Circuit 24 Heures|Cité Plantagenêt|La Flèche|Sablé-sur-Sarthe|Laval (53)|Mayenne|Château-Gontier']
    ]),
    fr_vendee: bangun(FU, 'Vendée: La Roche, Les Sables & Puy du Fou (85)', [
      ['fr_ven_kota', 'La Roche-sur-Yon, Les Sables & Puy du Fou (85)', 46.6705, -1.4264, 'pesisir', 'La Roche-sur-Yon|Les Sables-d\'Olonne|Puy du Fou|Fontenay-le-Comte|Challans|Saint-Gilles-Croix-de-Vie|Luçon'],
      ['fr_ven_pulau', 'Île de Noirmoutier & Île d\'Yeu (85)', 46.9990, -2.2480, 'pesisir', 'Noirmoutier-en-l\'Île|Passage du Gois|Île d\'Yeu|Port-Joinville|L\'Herbaudière', 1]
    ]),

    /* 6. CENTRE-VAL DE LOIRE (6/6 Departemen · 4 Hub) */
    fr_centreval: bangun(FU, 'Orléans & Chartres (Loiret 45 / Eure-et-Loir 28)', [
      ['fr_cvl_kota', 'Orléans, Chartres & Montargis (45/28)', 47.9029, 1.9093, 'tol', 'Orléans Place du Martroi|Chartres Cathedral (UNESCO, 28)|Dreux|Montargis|Gien|Pithiviers|Châteaudun']
    ]),
    fr_tours: bangun(FU, 'Tours & Lembah Loire Barat (Indre-et-Loire 37)', [
      ['fr_tou_kota', 'Tours, Amboise, Chinon & Azay-le-Rideau (37)', 47.3941, 0.6848, 'mulus', 'Tours Place Plumereau|Château d\'Amboise|Château de Chenonceau|Villandry|Azay-le-Rideau|Chinon|Loches|Langeais']
    ]),
    fr_blois: bangun(FU, 'Blois, Chambord & Sologne (Loir-et-Cher 41)', [
      ['fr_blo_kota', 'Blois, Chambord & Cheverny (41)', 47.5861, 1.3359, 'mulus', 'Château de Blois|Château de Chambord (UNESCO)|Château de Cheverny|Vendôme|Romorantin|Chaumont-sur-Loire']
    ]),
    fr_bourges: bangun(FU, 'Bourges & Châteauroux (Cher 18 / Indre 36)', [
      ['fr_bou_kota', 'Bourges, Vierzon & Châteauroux (18/36)', 47.0810, 2.3988, 'mulus', 'Bourges Cathedral (UNESCO)|Vierzon|Saint-Amand-Montrond|Châteauroux (36)|Issoudun|Le Blanc|La Châtre']
    ])
  };

  /* =====================================================================
     2. PRANCIS TIMUR, ALPEN & ATLANTIK (4 Region)
     ===================================================================== */
  var FT = 'Prancis Timur & Pegunungan Alpen–Rhône (4 Region)';
  var FR_TIMUR = {
    /* 7. GRAND EST (10/10 Departemen · 7 Hub) */
    fr_grandest: bangun(FT, 'Strasbourg & Bas-Rhin (Alsace Utara 67)', [
      ['fr_ges_kota', 'Strasbourg, Kehl Border & Haguenau (67)', 48.5734, 7.7521, 'kota', 'Strasbourg Petite France (UNESCO)|European Parliament|Kehl Bridge (↔ Jerman)|Haguenau|Obernai|Sélestat|Saverne|Molsheim']
    ]),
    fr_colmar: bangun(FT, 'Colmar & Mulhouse (Haut-Rhin 68)', [
      ['fr_col_kota', 'Colmar, Mulhouse & Route des Vins (68)', 48.0794, 7.3585, 'bukit', 'Colmar La Petite Venise|Mulhouse (Cité de l\'Automobile)|Riquewihr|Eguisheim|Kaysersberg|Saint-Louis (↔ Basel Swiss)|Thann']
    ]),
    fr_metz: bangun(FT, 'Metz & Thionville (Moselle 57 ↔ LU/DE)', [
      ['fr_met_kota', 'Metz, Thionville & Forbach (57)', 49.1193, 6.1757, 'tol', 'Metz Cathedral|Centre Pompidou-Metz|Thionville (↔ Luksemburg)|Forbach (↔ Saarbrücken DE)|Sarreguemines|Sarrebourg|Saint-Avold']
    ]),
    fr_nancy: bangun(FT, 'Nancy & Vosges (Meurthe-et-Moselle 54 / Vosges 88)', [
      ['fr_nan_kota', 'Nancy, Épinal & Gérardmer (54/88)', 48.6921, 6.1844, 'bukit', 'Nancy Place Stanislas (UNESCO)|Lunéville|Toul|Épinal (88)|Gérardmer|Saint-Dié-des-Vosges|Vittel|La Bresse']
    ]),
    fr_reims: bangun(FT, 'Reims & Épernay (Marne 51)', [
      ['fr_rei_kota', 'Reims, Épernay & Champagne (51)', 49.2583, 4.0317, 'tol', 'Reims Cathedral (UNESCO)|Épernay (Avenue de Champagne)|Ay-Champagne|Fismes|Vitry-le-François']
    ]),
    fr_troyes: bangun(FT, 'Troyes, Châlons & Haute-Marne (10/51/52)', [
      ['fr_tro_kota', 'Troyes, Châlons-en-Champagne & Chaumont', 48.2973, 4.0744, 'mulus', 'Troyes Historic Centre (10)|Bar-sur-Aube|Châlons-en-Champagne (51)|Saint-Dizier (52)|Chaumont|Langres']
    ]),
    fr_ardennes: bangun(FT, 'Ardennes & Meuse (Charleville/Verdun 08/55)', [
      ['fr_ard_kota', 'Charleville-Mézières, Sedan & Verdun (08/55)', 49.7621, 4.7261, 'bukit', 'Charleville-Mézières (08)|Sedan Castle|Rethel|Givet (↔ Belgia)|Verdun Memorial (55)|Bar-le-Duc|Commercy']
    ]),

    /* 8. BOURGOGNE-FRANCHE-COMTÉ (8/8 Departemen · 5 Hub) */
    fr_bourgogne: bangun(FT, 'Dijon & Beaune (Côte-d\'Or 21)', [
      ['fr_bfc_kota', 'Dijon, Beaune & Nuits-Saint-Georges (21)', 47.3220, 5.0415, 'tol', 'Dijon Palace of the Dukes|Beaune Hospices|Nuits-Saint-Georges|Semur-en-Auxois|Châtillon-sur-Seine|Montbard']
    ]),
    fr_auxerre: bangun(FT, 'Auxerre, Chablis & Nevers (Yonne 89 / Nièvre 58)', [
      ['fr_aux_kota', 'Auxerre, Vézelay, Sens & Nevers (89/58)', 47.7982, 3.5738, 'mulus', 'Auxerre|Chablis|Sens|Vézelay (UNESCO)|Avallon|Nevers (58)|Magny-Cours Circuit|Clamecy']
    ]),
    fr_macon: bangun(FT, 'Mâcon & Chalon-sur-Saône (Saône-et-Loire 71)', [
      ['fr_mac_kota', 'Mâcon, Chalon-sur-Saône & Autun (71)', 46.3069, 4.8287, 'tol', 'Mâcon|Chalon-sur-Saône|Cluny Abbey|Autun|Le Creusot|Paray-le-Monial|Tournus']
    ]),
    fr_besancon: bangun(FT, 'Besançon, Pontarlier & Jura (25/39)', [
      ['fr_bfc_besancon', 'Besançon, Dole & Lons-le-Saunier (25/39)', 47.2378, 6.0241, 'bukit', 'Besançon Citadel (UNESCO, 25)|Pontarlier (↔ Neuchâtel/Lausanne CH)|Dole (39)|Lons-le-Saunier|Saint-Claude|Arbois']
    ]),
    fr_belfort: bangun(FT, 'Belfort, Montbéliard & Haute-Saône (90/70)', [
      ['fr_bel_kota', 'Belfort, Montbéliard & Vesoul (90/70)', 47.6397, 6.8638, 'bukit', 'Lion of Belfort (90)|Montbéliard (Peugeot)|Vesoul (70)|Luxeuil-les-Bains|Lure|Gray']
    ]),

    /* 9. AUVERGNE-RHÔNE-ALPES (12/12 Departemen · 8 Hub) */
    fr_auvergne: bangun(FT, 'Lyon (9/9 Arrondissements) & Métropole de Lyon (69)', [
      ['fr_ara_kota', 'Lyon 1er–2e (Presqu\'île & Place Bellecour)', 45.7578, 4.8320, 'kota', 'Place Bellecour|Hôtel de Ville (Lyon)|Terreaux|Opéra de Lyon|Confluence|Perrache'],
      ['fr_lyo_3', 'Lyon 3e (Part-Dieu & Préfecture)', 45.7606, 4.8559, 'kota', 'Part-Dieu|Préfecture|Montchat|Cours Lafayette|La Villette (Lyon)'],
      ['fr_lyo_4', 'Lyon 4e (Croix-Rousse)', 45.7755, 4.8280, 'bukit', 'La Croix-Rousse|Mur des Canuts|Plateau|Gros Caillou|Serin'],
      ['fr_lyo_5', 'Lyon 5e (Vieux-Lyon & Fourvière)', 45.7623, 4.8226, 'bukit', 'Vieux-Lyon (UNESCO)|Basilique de Fourvière|Cathédrale Saint-Jean|Théâtre Gallo-Romain|Point du Jour'],
      ['fr_lyo_6', 'Lyon 6e (Parc de la Tête d\'Or & Brotteaux)', 45.7745, 4.8550, 'kota', 'Parc de la Tête d\'Or|Brotteaux|Foch|Masséna|Cité Internationale'],
      ['fr_lyo_7', 'Lyon 7e (Guillotière, Gerland & Jean-Macé)', 45.7368, 4.8350, 'kota', 'La Guillotière|Gerland|Jean-Macé|Musée des Confluences Sud|Debourg'],
      ['fr_lyo_8', 'Lyon 8e (Monplaisir & États-Unis)', 45.7347, 4.8712, 'kota', 'Monplaisir|Institut Lumière|Mermoz|Bachut|Grande Mosquée de Lyon'],
      ['fr_lyo_9', 'Lyon 9e (Vaise & Valmy)', 45.7768, 4.8053, 'kota', 'Vaise|Valmy|Gorge de Loup|La Duchère|Île Barbe'],
      ['fr_lyo_metro', 'Métropole de Lyon (Villeurbanne, Vénissieux & LYS)', 45.7667, 4.8800, 'tol', 'Villeurbanne|Vénissieux|Vaulx-en-Velin|Caluire|Bron|Lyon Saint-Exupéry (LYS)|Villefranche-sur-Saône|Vienne']
    ]),
    fr_saintetienne: bangun(FT, 'Saint-Étienne, Roanne & Le Puy (42/43)', [
      ['fr_ste_kota', 'Saint-Étienne, Roanne & Haute-Loire (42/43)', 45.4397, 4.3872, 'bukit', 'Saint-Étienne (42)|Roanne|Montbrison|Firminy|Le Puy-en-Velay (43)|Brioude|Yssingeaux']
    ]),
    fr_annecy: bangun(FT, 'Annecy, Annemasse & Léman (Haute-Savoie 74)', [
      ['fr_ann_kota', 'Annecy, Évian & Annemasse (74 ↔ Jenewa)', 45.8992, 6.1294, 'gunung', 'Lake Annecy|Annecy Vieille Ville|Annemasse (↔ Jenewa CH)|Évian-les-Bains|Thonon-les-Bains|Cluses|La Clusaz']
    ]),
    fr_chamonix: bangun(FT, 'Chamonix Mont-Blanc & Megève (74 ↔ Italia)', [
      ['fr_cha_kota', 'Chamonix Mont-Blanc, Sallanches & Megève', 45.9237, 6.8694, 'gunung', 'Chamonix-Mont-Blanc|Aiguille du Midi (3.842m)|Mont Blanc Tunnel (↔ Courmayeur IT)|Megève|Sallanches|Les Houches|Argentière|Morzine']
    ]),
    fr_chambery: bangun(FT, 'Chambéry, Albertville & Val d\'Isère (Savoie 73)', [
      ['fr_cmb_kota', 'Chambéry, Aix-les-Bains & Tarentaise (73)', 45.5646, 5.9178, 'gunung', 'Chambéry|Aix-les-Bains|Lac du Bourget|Albertville|Courchevel|Val Thorens|Val d\'Isère|Tignes|Modane (Fréjus Tunnel ↔ Torino IT)']
    ]),
    fr_grenoble: bangun(FT, 'Grenoble & Pegunungan Isère (38)', [
      ['fr_gre_kota', 'Grenoble, Alpe d\'Huez & Vercors (38)', 45.1885, 5.7245, 'gunung', 'Grenoble Bastille|Voiron|Bourgoin-Jallieu|Alpe d\'Huez|Les Deux Alpes|Villard-de-Lans|Vizille']
    ]),
    fr_valence: bangun(FT, 'Valence, Drôme, Ardèche & Ain (26/07/01)', [
      ['fr_val_kota', 'Valence, Montélimar, Privas & Bourg-en-Bresse', 44.9334, 4.8924, 'tol', 'Valence (26)|Montélimar|Romans-sur-Isère|Privas (07)|Aubenas|Vallon-Pont-d\'Arc|Bourg-en-Bresse (01)|Oyonnax']
    ]),
    fr_clermont: bangun(FT, 'Clermont-Ferrand, Vichy & Cantal (63/03/15)', [
      ['fr_ara_auvergne', 'Clermont-Ferrand, Vichy, Moulins & Aurillac', 45.7772, 3.0870, 'gunung', 'Clermont-Ferrand (63)|Puy de Dôme (UNESCO)|Issoire|Thiers|Vichy (03)|Moulins|Montluçon|Aurillac (15)|Saint-Flour']
    ]),

    /* 10. NOUVELLE-AQUITAINE (12/12 Departemen · 7 Hub) */
    fr_nouvelle: bangun(FT, 'Bordeaux, Arcachon & Gironde (33)', [
      ['fr_naq_kota', 'Bordeaux, Saint-Émilion & Bassin d\'Arcachon (33)', 44.8378, -0.5792, 'kota', 'Bordeaux Place de la Bourse|Cité du Vin|Mérignac (BOD)|Pessac|Saint-Émilion (UNESCO)|Arcachon|Dune du Pilat|Pauillac|Libourne']
    ]),
    fr_biarritz: bangun(FT, 'Biarritz, Bayonne & Pays Basque (64 ↔ Spanyol)', [
      ['fr_bia_kota', 'Biarritz, Bayonne, Saint-Jean-de-Luz & Hendaye', 43.4832, -1.5586, 'pesisir', 'Biarritz Grande Plage|Bayonne|Anglet|Saint-Jean-de-Luz|Hendaye (↔ Irún/San Sebastián ES)|Espelette|Saint-Jean-Pied-de-Port']
    ]),
    fr_pau: bangun(FT, 'Pau, Dax & Landes (64/40)', [
      ['fr_pau_kota', 'Pau, Dax, Mont-de-Marsan & Hossegor (64/40)', 43.2951, -0.3708, 'bukit', 'Pau Château|Oloron-Sainte-Marie (Col du Somport)|Dax (40)|Mont-de-Marsan|Hossegor|Capbreton|Biscarrosse']
    ]),
    fr_larochelle: bangun(FT, 'La Rochelle, Île de Ré & Oléron (17)', [
      ['fr_lro_kota', 'La Rochelle, Rochefort & Saintes (17)', 46.1603, -1.1511, 'pesisir', 'La Rochelle Vieux-Port|Rochefort|Royan|Saintes|Cognac (16)|Jonzac'],
      ['fr_lro_pulau', 'Île de Ré & Île d\'Oléron (17)', 46.1830, -1.3500, 'pesisir', 'Île de Ré|Saint-Martin-de-Ré|Île d\'Oléron|Saint-Pierre-d\'Oléron|Île d\'Aix', 1]
    ]),
    fr_poitiers: bangun(FT, 'Poitiers, Niort & Angoulême (86/79/16)', [
      ['fr_poi_kota', 'Poitiers, Futuroscope, Niort & Angoulême', 46.5802, 0.3404, 'tol', 'Poitiers (86)|Futuroscope|Châtellerault|Niort (79)|Marais Poitevin|Parthenay|Angoulême (16)']
    ]),
    fr_limoges: bangun(FT, 'Limoges, Brive & Creuse (87/19/23)', [
      ['fr_lim_kota', 'Limoges, Tulle, Brive & Guéret (87/19/23)', 45.8336, 1.2611, 'bukit', 'Limoges Porcelaine (87)|Saint-Junien|Brive-la-Gaillarde (19)|Tulle|Ussel|Guéret (23)|Aubusson']
    ]),
    fr_perigueux: bangun(FT, 'Périgueux, Sarlat, Bergerac & Agen (24/47)', [
      ['fr_per_kota', 'Périgueux, Dordogne/Lascaux & Agen (24/47)', 45.1848, 0.7218, 'bukit', 'Périgueux (24)|Sarlat-la-Canéda|Lascaux Caves|Bergerac|Rocamadour|Agen (47)|Villeneuve-sur-Lot|Marmande']
    ])
  };

  /* =====================================================================
     3. PRANCIS SELATAN: MEDITERANIA, PIRENIA & KORSIKA (3 Region)
     ===================================================================== */
  var FS = 'Prancis Selatan: Mediterania, Pirenia & Korsika (3 Region)';
  var FR_SELATAN = {
    /* 11. OCCITANIE (13/13 Departemen · 7 Hub) */
    fr_occitanie: bangun(FS, 'Toulouse & Haute-Garonne (31/82)', [
      ['fr_occ_kota', 'Toulouse, Blagnac Airbus & Montauban (31/82)', 43.6047, 1.4442, 'kota', 'Toulouse Capitole|Basilique Saint-Sernin|Blagnac Airbus (TLS)|Colomiers|Muret|Saint-Gaudens|Montauban (82)|Moissac']
    ]),
    fr_albi: bangun(FS, 'Albi, Rodez, Cahors & Auch (81/12/46/32)', [
      ['fr_alb_kota', 'Albi, Millau, Rodez, Cahors & Gers', 43.9277, 2.1480, 'bukit', 'Albi Episcopal City (UNESCO, 81)|Castres|Rodez (12)|Millau Viaduct|Cahors (46)|Figeac|Auch (32)|Condom']
    ]),
    fr_lourdes: bangun(FS, 'Lourdes, Tarbes & Pirenia Tengah (65)', [
      ['fr_lou_kota', 'Lourdes, Tarbes & Gavarnie (65 ↔ Spanyol)', 43.0915, -0.0457, 'gunung', 'Sanctuary of Lourdes|Tarbes|Bagnères-de-Bigorre|Pic du Midi|Cirque de Gavarnie (UNESCO)|Tunnel Bielsa (↔ Aragón ES)']
    ]),
    fr_foix: bangun(FS, 'Foix & Ariège (09 ↔ Andorra)', [
      ['fr_foi_kota', 'Foix, Pamiers & Pas de la Casa (09)', 42.9639, 1.6054, 'gunung', 'Foix Castle|Pamiers|Ax-les-Thermes|Saint-Girons|Pas de la Casa / L\'Hospitalet (↔ Andorra)']
    ]),
    fr_montpellier: bangun(FS, 'Montpellier, Sète & Lozère (34/48)', [
      ['fr_occ_montpellier', 'Montpellier, Sète, Béziers & Mende (34/48)', 43.6108, 3.8767, 'pesisir', 'Montpellier Place de la Comédie|Sète|Agde|Béziers|Pézenas|La Grande-Motte|Mende (48)|Gorges du Tarn']
    ]),
    fr_nimes: bangun(FS, 'Nîmes, Pont du Gard & Cévennes (Gard 30)', [
      ['fr_nim_kota', 'Nîmes, Pont du Gard & Alès (30)', 43.8367, 4.3601, 'mulus', 'Arènes de Nîmes|Maison Carrée (UNESCO)|Pont du Gard (UNESCO)|Uzès|Alès|Aigues-Mortes|Le Grau-du-Roi']
    ]),
    fr_perpignan: bangun(FS, 'Perpignan, Carcassonne & Narbonne (11/66 ↔ ES)', [
      ['fr_occ_perpignan', 'Perpignan, Carcassonne & Le Perthus (11/66)', 42.6887, 2.8948, 'pesisir', 'Perpignan (66)|Collioure|Argelès-sur-Mer|Font-Romeu|Le Perthus (↔ La Jonquera ES)|Carcassonne Citadel (UNESCO, 11)|Narbonne|Gruissan']
    ]),

    /* 12. PROVENCE-ALPES-CÔTE D'AZUR (6/6 Departemen · 6 Hub) */
    fr_marseille: bangun(FS, 'Marseille (16/16 Arrondissements) & Aix-en-Provence (13)', [
      ['fr_mrs_kota', 'Marseille 1er–2e (Vieux-Port & Le Panier)', 43.2965, 5.3698, 'pesisir', 'Vieux-Port Marseille|Le Panier|Mucem|La Canebière|Noailles|Joliette'],
      ['fr_mrs_3_6', 'Marseille 3e–6e (Belle-de-Mai, Castellane & Cours Julien)', 43.2896, 5.3834, 'kota', 'Belle-de-Mai|Saint-Charles|Cinq Avenues|Castellane|Cours Julien|Préfecture (Marseille)'],
      ['fr_mrs_7_9', 'Marseille 7e–9e (Notre-Dame, Prado & Calanques)', 43.2595, 5.3980, 'pesisir', 'Notre-Dame de la Garde|Vallon des Auffes|Corniche Kennedy|Prado|Vélodrome|Cassis Calanques|Mazargues'],
      ['fr_mrs_10_12', 'Marseille 10e–12e (La Valentine, Aubagne & La Ciotat)', 43.2908, 5.4420, 'mulus', 'La Capelette|La Valentine|Saint-Barnabé|Aubagne|La Ciotat|Allauch'],
      ['fr_mrs_13_16', 'Marseille 13e–16e (L\'Estaque, Martigues & Salon)', 43.3568, 5.3370, 'pesisir', 'L\'Estaque|Château-Gombert|Plan-de-Cuques|Martigues|Salon-de-Provence|Port-de-Bouc'],
      ['fr_mrs_aix', 'Aix-en-Provence & Sainte-Victoire (13)', 43.5297, 5.4474, 'bukit', 'Aix-en-Provence Cours Mirabeau|Montagne Sainte-Victoire|Marignane (MRS)|Istres|Pertuis']
    ]),
    fr_toulon: bangun(FS, 'Toulon, Hyères, Saint-Tropez & Porquerolles (Var 83)', [
      ['fr_tou_83', 'Toulon, Saint-Tropez & Draguignan (83)', 43.1242, 5.9280, 'pesisir', 'Toulon Rade|Hyères|Saint-Tropez|Sainte-Maxime|Draguignan|Brignoles|Bandol'],
      ['fr_tou_porquerolles', 'Île de Porquerolles & Îles d\'Hyères (83)', 43.0005, 6.2058, 'pesisir', 'Île de Porquerolles|Port-Cros National Park|Île du Levant|Plage Notre-Dame|Le Langoustier', 1]
    ]),
    fr_nice: bangun(FS, 'Nice, Villefranche & Menton (06 ↔ MC/IT)', [
      ['fr_mrs_nice', 'Nice, Èze & Menton (06)', 43.7102, 7.2620, 'pesisir', 'Nice Promenade des Anglais|Vieux-Nice|Nice Airport (NCE)|Villefranche-sur-Mer|Èze|Cap-Ferrat|Menton (↔ Monako/Ventimiglia IT)']
    ]),
    fr_cannes: bangun(FS, 'Cannes, Antibes, Grasse & Fréjus (06/83)', [
      ['fr_can_kota', 'Cannes, Antibes, Grasse & Fréjus', 43.5528, 7.0174, 'pesisir', 'Cannes La Croisette|Antibes|Juan-les-Pins|Cagnes-sur-Mer|Grasse (Parfum)|Fréjus|Saint-Raphaël|Mandelieu']
    ]),
    fr_avignon: bangun(FS, 'Avignon, Arles & Luberon (Vaucluse 84 / 13)', [
      ['fr_mrs_avignon', 'Avignon, Orange, Arles & Luberon (84)', 43.9493, 4.8055, 'bukit', 'Avignon Palais des Papes (UNESCO)|Pont d\'Avignon|Orange|Carpentras|Gordes (Luberon)|Roussillon|Arles (UNESCO, 13)|Saint-Rémy-de-Provence']
    ]),
    fr_gap: bangun(FS, 'Gap, Briançon & Digne (04/05)', [
      ['fr_gap_kota', 'Gap, Briançon & Haute-Provence (04/05)', 44.5596, 6.0798, 'gunung', 'Gap (05)|Briançon (UNESCO)|Serre Chevalier|Embrun|Digne-les-Bains (04)|Manosque|Gorges du Verdon|Sisteron']
    ]),

    /* 13. CORSE / KORSIKA (2/2 Departemen · 3 Hub Pulau) */
    fr_korsika: bangun(FS, 'Ajaccio & Corse-du-Sud Barat (2A)', [
      ['fr_cor_kota', 'Ajaccio, Propriano & Calanques de Piana (2A)', 41.9192, 8.7386, 'pesisir', 'Ajaccio (Port ↔ Marseille/Toulon)|Propriano|Sartène|Cargèse|Piana Calanques (UNESCO)|Porto|Porticcio', 1]
    ]),
    fr_bastia: bangun(FS, 'Bastia, Calvi & Corte (Haute-Corse 2B)', [
      ['fr_cor_bastia', 'Bastia, Cap Corse, Calvi & Corte (2B)', 42.6973, 9.4509, 'gunung', 'Bastia Port (↔ Marseille/Nice/Livorno/Savona)|Calvi|L\'Île-Rousse|Saint-Florent|Corte|Cap Corse|Aléria|Ghisonaccia', 1]
    ]),
    fr_bonifacio: bangun(FS, 'Bonifacio & Porto-Vecchio (Corse-du-Sud Selatan 2A)', [
      ['fr_cor_bonifacio', 'Bonifacio & Porto-Vecchio (↔ Sardinia IT)', 41.3874, 9.1594, 'pesisir', 'Bonifacio Cliffs & Port (↔ Santa Teresa Sardinia)|Porto-Vecchio|Palombaggia Beach|Santa Giulia|Figari Airport', 1]
    ])
  };

  /* Total populasi nyata Prancis Métropolitaine (INSEE 2024): ~66.210.000 jiwa (di luar wilayah seberang laut GP/MQ/GF/RE/YT/NC/PF) */
  var PENDUDUK_FR = {
    /* Île-de-France (12,42 jt) */
    fr_paris: 2110000, fr_versailles: 3140000, fr_roissy_cdg: 2990000, fr_fontainebleau: 4180000,
    /* Hauts-de-France (5,99 jt) */
    fr_hautsdefrance: 1850000, fr_calais: 940000, fr_arras: 1320000, fr_amiens: 570000, fr_beauvais: 1310000,
    /* Normandie (3,32 jt) */
    fr_normandie: 1090000, fr_lehavre: 580000, fr_caen: 970000, fr_cherbourg: 430000, fr_montsaintmichel: 250000,
    /* Bretagne (3,45 jt) */
    fr_bretagne: 930000, fr_saintmalo: 780000, fr_brest: 510000, fr_quimper: 435000, fr_vannes: 780000, fr_belleile: 15000,
    /* Pays de la Loire (3,92 jt) */
    fr_paysdelaloire: 1490000, fr_angers: 830000, fr_lemans: 880000, fr_vendee: 720000,
    /* Centre-Val de Loire (2,57 jt) */
    fr_centreval: 1120000, fr_tours: 620000, fr_blois: 330000, fr_bourges: 500000,
    /* Grand Est (5,56 jt) */
    fr_grandest: 1160000, fr_colmar: 770000, fr_metz: 1050000, fr_nancy: 1090000, fr_reims: 420000, fr_troyes: 620000, fr_ardennes: 450000,
    /* Bourgogne-Franche-Comté (2,79 jt) */
    fr_bourgogne: 540000, fr_auxerre: 530000, fr_macon: 550000, fr_besancon: 810000, fr_belfort: 360000,
    /* Auvergne-Rhône-Alpes (8,23 jt) */
    fr_auvergne: 1920000, fr_saintetienne: 1000000, fr_annecy: 680000, fr_chamonix: 185000, fr_chambery: 450000, fr_grenoble: 1300000, fr_valence: 1530000, fr_clermont: 1165000,
    /* Nouvelle-Aquitaine (6,15 jt) */
    fr_nouvelle: 1690000, fr_biarritz: 390000, fr_pau: 740000, fr_larochelle: 670000, fr_poitiers: 1180000, fr_limoges: 740000, fr_perigueux: 740000,
    /* Occitanie (6,15 jt) */
    fr_occitanie: 1730000, fr_albi: 1040000, fr_lourdes: 235000, fr_foix: 155000, fr_montpellier: 1310000, fr_nimes: 770000, fr_perpignan: 910000,
    /* PACA (5,21 jt) */
    fr_marseille: 2070000, fr_toulon: 1110000, fr_nice: 690000, fr_cannes: 440000, fr_avignon: 575000, fr_gap: 325000,
    /* Corse (355 rb) */
    fr_korsika: 125000, fr_bastia: 185000, fr_bonifacio: 45000
  };

  /* Tempat ibadah nyata (Masjid & Katedral/Basilika bersejarah) di seluruh 13 Region Prancis */
  var IBADAH_FR = {
    /* Île-de-France */
    fr_par_4: ['Notre-Dame de Paris', 'Sainte-Chapelle'],
    fr_par_5: ['Grande Mosquée de Paris', 'Saint-Étienne-du-Mont'],
    fr_par_18: ['Basilique du Sacré-Cœur', 'Mosquée Al-Fath Paris'],
    fr_ver_kota: ['Cathédrale Saint-Louis de Versailles', 'Mosquée de Versailles'],
    fr_ver_92: ['Mosquée de Nanterre', 'Cathédrale Sainte-Geneviève'],
    fr_cdg_93: ['Basilique Saint-Denis', 'Grande Mosquée de Saint-Denis'],
    fr_cdg_95: ['Grande Mosquée de Cergy', 'Cathédrale Saint-Maclou Pontoise'],
    fr_ftb_77: ['Cathédrale de Meaux', 'Mosquée de Melun'],
    fr_ftb_94: ['Grande Mosquée de Créteil', 'Cathédrale d\'Évry'],
    /* Hauts-de-France & Normandie */
    fr_hdf_kota: ['Grande Mosquée de Lille', 'Cathédrale Notre-Dame-de-la-Treille'],
    fr_cal_kota: ['Église Notre-Dame de Calais', 'Mosquée de Calais'],
    fr_arr_kota: ['Cathédrale d\'Arras', 'Mosquée de Lens'],
    fr_ami_kota: ['Cathédrale Notre-Dame d\'Amiens (UNESCO)', 'Mosquée Al-Fath Amiens'],
    fr_bea_kota: ['Cathédrale Saint-Pierre de Beauvais'],
    fr_nor_kota: ['Cathédrale Notre-Dame de Rouen', 'Mosquée Omar Ibn El-Khattab'],
    fr_leh_kota: ['Église Saint-Joseph du Havre', 'Mosquée Al-Imane Le Havre'],
    fr_cae_kota: ['Abbaye aux Hommes Caen', 'Cathédrale de Bayeux'],
    fr_che_kota: ['Basilique Sainte-Trinité Cherbourg'],
    fr_msm_kota: ['Abbaye du Mont-Saint-Michel (UNESCO)'],
    /* Bretagne, Pays de la Loire & Centre-Val */
    fr_bre_kota: ['Cathédrale Saint-Pierre de Rennes', 'Centre Culturel Islamique Avicenne'],
    fr_sml_kota: ['Cathédrale Saint-Vincent Saint-Malo'],
    fr_brs_kota: ['Mosquée Assalam Brest', 'Église Saint-Louis Brest'],
    fr_qui_kota: ['Cathédrale Saint-Corentin Quimper'],
    fr_van_kota: ['Cathédrale Saint-Pierre Vannes'],
    fr_bil_pulau: ['Église Saint-Gérand Le Palais'],
    fr_pdl_kota: ['Grande Mosquée de Nantes (Assalam)', 'Cathédrale Saint-Pierre Nantes'],
    fr_ang_kota: ['Cathédrale Saint-Maurice Angers'],
    fr_lem_kota: ['Cathédrale Saint-Julien du Mans'],
    fr_ven_kota: ['Cathédrale de Luçon'],
    fr_cvl_kota: ['Cathédrale d\'Orléans', 'Cathédrale de Chartres (UNESCO)'],
    fr_tou_kota: ['Cathédrale Saint-Gatien Tours', 'Grande Mosquée de Tours'],
    fr_blo_kota: ['Cathédrale Saint-Louis Blois'],
    fr_bou_kota: ['Cathédrale Saint-Étienne Bourges (UNESCO)'],
    /* Grand Est & Bourgogne-FC */
    fr_ges_kota: ['Grande Mosquée de Strasbourg', 'Cathédrale de Strasbourg'],
    fr_col_kota: ['Collégiale Saint-Martin Colmar', 'Grande Mosquée de Mulhouse'],
    fr_met_kota: ['Cathédrale Saint-Étienne Metz', 'Grande Mosquée de Metz'],
    fr_nan_kota: ['Cathédrale de Nancy', 'Mosquée de Nancy'],
    fr_rei_kota: ['Cathédrale Notre-Dame de Reims (UNESCO)', 'Grande Mosquée de Reims'],
    fr_tro_kota: ['Cathédrale Saint-Pierre-et-Paul Troyes'],
    fr_ard_kota: ['Basilique Notre-Dame d\'Espérance'],
    fr_bfc_kota: ['Cathédrale Saint-Bénigne Dijon', 'Mosquée Al-Imane Dijon'],
    fr_aux_kota: ['Basilique de Vézelay (UNESCO)', 'Cathédrale d\'Auxerre'],
    fr_mac_kota: ['Abbaye de Cluny', 'Cathédrale Saint-Vincent Mâcon'],
    fr_bfc_besancon: ['Cathédrale Saint-Jean Besançon', 'Mosquée Sunna Besançon'],
    fr_bel_kota: ['Cathédrale Saint-Christophe Belfort'],
    /* Auvergne-Rhône-Alpes & Nouvelle-Aquitaine */
    fr_ara_kota: ['Grande Mosquée de Lyon', 'Basilique Notre-Dame de Fourvière'],
    fr_ste_kota: ['Grande Mosquée de Saint-Étienne', 'Cathédrale Saint-Charles'],
    fr_ann_kota: ['Cathédrale Saint-Pierre Annecy'],
    fr_cha_kota: ['Église Saint-Michel Chamonix'],
    fr_cmb_kota: ['Cathédrale Saint-François-de-Sales Chambéry'],
    fr_gre_kota: ['Grande Mosquée de Grenoble', 'Cathédrale Notre-Dame Grenoble'],
    fr_val_kota: ['Cathédrale Saint-Apollinaire Valence'],
    fr_ara_auvergne: ['Cathédrale Notre-Dame-de-l\'Assomption Clermont-Ferrand', 'Grande Mosquée de Clermont'],
    fr_naq_kota: ['Cathédrale Saint-André Bordeaux', 'Mosquée Al-Houda Bordeaux'],
    fr_bia_kota: ['Cathédrale Sainte-Marie Bayonne'],
    fr_pau_kota: ['Église Saint-Martin Pau'],
    fr_lro_kota: ['Cathédrale Saint-Louis La Rochelle'],
    fr_poi_kota: ['Cathédrale Saint-Pierre Poitiers'],
    fr_lim_kota: ['Cathédrale Saint-Étienne Limoges'],
    fr_per_kota: ['Cathédrale Saint-Front Périgueux'],
    /* Occitanie, PACA & Corse */
    fr_occ_kota: ['Basilique Saint-Sernin Toulouse', 'Grande Mosquée de Toulouse'],
    fr_alb_kota: ['Cathédrale Sainte-Cécile Albi (UNESCO)'],
    fr_lou_kota: ['Sanctuaire Notre-Dame de Lourdes'],
    fr_foi_kota: ['Abbatiale Saint-Volusien Foix'],
    fr_occ_montpellier: ['Cathédrale Saint-Pierre Montpellier', 'Grande Mosquée Averroès'],
    fr_nim_kota: ['Cathédrale Notre-Dame-et-Saint-Castor Nîmes'],
    fr_occ_perpignan: ['Cathédrale Saint-Jean-Baptiste Perpignan', 'Basilique Saint-Nazaire Carcassonne'],
    fr_mrs_kota: ['Mosquée de Marseille', 'Notre-Dame de la Garde'],
    fr_mrs_aix: ['Cathédrale Saint-Sauveur Aix-en-Provence'],
    fr_tou_83: ['Cathédrale Notre-Dame-de-la-Seds Toulon'],
    fr_mrs_nice: ['Cathédrale Sainte-Réparate Nice', 'Mosquée En-Nour Nice'],
    fr_can_kota: ['Église Notre-Dame d\'Espérance Cannes'],
    fr_mrs_avignon: ['Cathédrale Notre-Dame-des-Doms Avignon'],
    fr_gap_kota: ['Cathédrale Notre-Dame-et-Saint-Arnoux Gap'],
    fr_cor_kota: ['Cathédrale Santa-Maria-Assunta Ajaccio'],
    fr_cor_bastia: ['Cathédrale Sainte-Marie Bastia'],
    fr_cor_bonifacio: ['Église Saint-Dominique Bonifacio'],
    fr_par_1: ['Église Saint-Eustache Paris', 'Église Saint-Roch Paris'],
    fr_par_2: ['Basilique Notre-Dame-des-Victoires Paris'],
    fr_par_3: ['Église Saint-Nicolas-des-Champs Paris'],
    fr_par_6: ['Abbaye de Saint-Germain-des-Prés', 'Église Saint-Sulpice Paris'],
    fr_par_7: ['Cathédrale Saint-Louis-des-Invalides', 'Chapelle Notre-Dame de la Médaille Miraculeuse'],
    fr_par_8: ['Église de la Madeleine Paris', 'Cathédrale Saint-Alexandre-Nevsky Paris'],
    fr_par_9: ['Église de la Sainte-Trinité Paris', 'Église Notre-Dame-de-Lorette Paris'],
    fr_par_10: ['Église Saint-Vincent-de-Paul Paris', 'Mosquée Omar Ibn al-Khattab Paris'],
    fr_par_11: ['Mosquée de la Rue Jean-Pierre-Timbaud', 'Église Saint-Ambroise Paris'],
    fr_par_12: ['Église du Saint-Esprit Paris', 'Grande Pagode de Vincennes'],
    fr_par_13: ['Église Sainte-Anne de la Butte-aux-Cailles', 'Mosquée Al-Fath Paris 13e'],
    fr_par_14: ['Église Notre-Dame-du-Travail Paris', 'Église Saint-Pierre-de-Montrouge'],
    fr_par_15: ['Église Saint-Lambert de Vaugirard', 'Mosquée El-Fath Paris 15e'],
    fr_par_16: ['Église Notre-Dame-de-Grâce de Passy', 'Église Saint-Honoré-d\'Eylau'],
    fr_par_17: ['Église Sainte-Marie des Batignolles', 'Église Saint-Michel des Batignolles'],
    fr_par_19: ['Mosquée de Stalingrad Paris', 'Église Saint-Jean-Baptiste de Belleville'],
    fr_par_20: ['Église Saint-Germain-de-Charonne', 'Mosquée Omar Paris 20e'],
    fr_brs_ouessant: ['Église Saint-Pol-Aurélien d\'Ouessant'],
    fr_ven_pulau: ['Église Saint-Philbert de Noirmoutier', 'Église Notre-Dame-du-Port Île d\'Yeu'],
    fr_lyo_3: ['Grande Mosquée de Lyon (8e/3e)', 'Église de l\'Immaculée-Conception Lyon'],
    fr_lyo_4: ['Église Saint-Augustin de la Croix-Rousse', 'Église Saint-Denis-de-la-Croix-Rousse'],
    fr_lyo_5: ['Basilique Notre-Dame de Fourvière', 'Cathédrale Saint-Jean-Baptiste Lyon'],
    fr_lyo_6: ['Église Saint-Pothin Lyon', 'Église de la Rédemption Lyon'],
    fr_lyo_7: ['Église Saint-Michel Lyon 7e', 'Mosquée El-Houda Lyon 7e'],
    fr_lyo_8: ['Grande Mosquée de Lyon'],
    fr_lyo_9: ['Église Saint-Pierre de Vaise', 'Église Notre-Dame-de-l\'Annonciation Lyon 9e'],
    fr_lyo_metro: ['Mosquée Othmane Villeurbanne', 'Église Sainte-Thérèse Villeurbanne'],
    fr_lro_pulau: ['Église Saint-Martin-de-Ré', 'Église Saint-Pierre-d\'Oléron'],
    fr_mrs_3_6: ['Mosquée Al-Kauthar Marseille', 'Église Notre-Dame-du-Mont Marseille'],
    fr_mrs_7_9: ['Basilique Notre-Dame-de-la-Garde Marseille', 'Abbaye Saint-Victor Marseille'],
    fr_mrs_10_12: ['Mosquée Essalam Marseille', 'Église Saint-Barnabé Marseille'],
    fr_mrs_13_16: ['Mosquée Ar-Rahma Marseille 15e', 'Église Saint-Henri de l\'Estaque'],
    fr_tou_porquerolles: ['Église Sainte-Anne de Porquerolles']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_FR, { luarNegeri: true, negara: 'fr', penduduk: PENDUDUK_FR }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('fr_utara', 'Prancis Utara, Barat & Paris (6 Region)', FR_UTARA);
  daftar('fr_timur', 'Prancis Timur, Alpen & Atlantik (4 Region)', FR_TIMUR);
  daftar('fr_selatan', 'Prancis Selatan, Pirenia & Korsika (3 Region)', FR_SELATAN);
})(typeof window !== 'undefined' ? window : this);