/*
  CONTENU DU PORTFOLIO : PROJETS
  ------------------------------
   Chaque projet est un bloc entre { }.

  Les champs d'un projet :
    titre, categorie  -> le titre et le filtre dans lequel il apparaît
    impact            -> la phrase-clé affichée en orange sur la carte
    resume, besoin, donnees, demarche, resultats, limites -> les textes de la fenêtre de détail
    outils            -> les petites pastilles d'outils
    images            -> fichier (dans le dossier images/) + legende
    vignette          -> (facultatif) quelle image montrer sur la carte et comment la cadrer
    lien              -> (facultatif) un bouton vers GitHub
 
*/

const PROJETS = [
  {
    "titre": "Stage : le bilan de deux ans de ventes d'une boutique en ligne (Côté Cuisine)",
    "categorie": "Stage data analyst",
    "impact": "838 000 € de chiffre d'affaires net, +66 % à période égale, et 3 actions pour réduire les retours.",
    "resume": "Pendant mon stage, j'ai analysé deux ans de ventes (2024-2025) d'une boutique d'articles de cuisine : qualité des données, ventes, produits, clients, retours, puis recommandations.",
    "besoin": "Dans le cadre de mon stage de data analyst, encadré par un consultant SI, la boutique en ligne Côté Cuisine voulait faire le bilan de ses deux ans de ventes : comment évoluent les ventes, quels produits et quels clients comptent le plus, pourquoi des commandes sont retournées, et que faire ensuite.",
    "donnees": "4 fichiers (clients, produits, commandes, lignes de commandes) : 8 960 commandes et 72 produits. Les données ne sont pas réelles : elles ont été créées pour le stage. Corrections : comptes de test et lignes en double supprimés, délais de livraison négatifs corrigés, 14 prix d'achat manquants estimés à partir de leur catégorie. Chaque correction est écrite dans un journal de nettoyage.",
    "demarche": "Python (pandas, matplotlib) dans un notebook relancé du début à la fin sans erreur. Étapes : vérification et nettoyage des données, évolution des ventes (chiffre d'affaires et marge nets des retours, comparaison de périodes équivalentes), produits et catégories, clients, retours (délai de livraison, mode de livraison, catégorie) et fidélité par cohorte d'inscription. Restitution dans une présentation de 15 slides, avec un README pour relancer le travail.",
    "resultats": "Chiffre d'affaires brut de 1 018 500 € sur deux ans, 838 000 € une fois les retours déduits (18 % perdus à cause des retours), marge nette de 399 000 €. À période égale (T4 2024 → T4 2025), le chiffre d'affaires net progresse de 66 %. 12 % des commandes sont retournées, surtout quand la livraison est longue et pour le petit électroménager. Environ 4 clients sur 10 reviennent commander dans leurs 6 premiers mois. Trois actions proposées : réduire les délais de livraison, limiter les retours du petit électroménager, préparer la fin d'année et fidéliser.",
    "limites": "Données créées pour le stage, donc non réelles. Hypothèse : une commande retournée est considérée comme remboursée en entier. L'âge des clients est calculé en 2025. Piste : relancer le recrutement de nouveaux clients, en baisse en 2025.",
    "outils": [
      "Python",
      "pandas",
      "matplotlib",
      "Jupyter",
      "PowerPoint"
    ],
    "images": [
      {
        "fichier": "stage_palier.jpg",
        "legende": "Chiffre d'affaires net : +66 % à période égale"
      },
      {
        "fichier": "stage_retours.jpg",
        "legende": "Retours selon la durée de livraison"
      },
      {
        "fichier": "stage_categories.jpg",
        "legende": "Chiffre d'affaires net par catégorie"
      }
    ],
    "vignette": {
      "image": 0,
      "ajuste": "contain"
    }
  },
  {
    "titre": "Améliorer un notebook avec l'IA : repérer les prix anormaux (Bottleneck)",
    "categorie": "Python & machine learning",
    "impact": "61 produits à vérifier au lieu de 800, dont 7 à corriger en premier.",
    "resume": "Un caviste en ligne perd de l'argent sur certains produits. J'ai comparé deux méthodes pour les repérer et ajouté une raison à chaque alerte.",
    "besoin": "Une cave en ligne vend environ 800 produits (825 articles dans le fichier). Avant, je ne regardais que le prix avec l'IQR. Problème : un vin très cher n'est pas forcément une erreur. Exemple : un vin acheté 99 € et vendu 92 €, le magasin perd de l'argent, mais son prix reste « normal ».",
    "donnees": "Catalogue produits : prix, prix d'achat, stock, ventes, type. Fichiers du magasin et du site reliés par une table de liaison. Aucune donnée personnelle, et aucun fichier envoyé à l'IA (seulement les noms de colonnes). Limite : pas de liste de vraies erreurs, donc pas de calcul de précision et de rappel.",
    "demarche": "J'ai gardé l'IQR (Q1 = 14,50 €, Q3 = 42,00 €, borne haute 83,25 €) et ajouté Isolation Forest, une méthode de machine learning qui regarde plusieurs colonnes à la fois, avec 3 réglages (2 %, 5 %, 8 %). J'ai créé la marge, le taux de marge et une colonne « raison ». random_state = 42 pour avoir le même résultat à chaque lancement. J'ai utilisé ChatGPT et Claude : je compare et je relis chaque code avant de le garder.",
    "resultats": "L'IQR trouve 36 prix bizarres (4,4 %) ; Isolation Forest en trouve 17, 42 ou 66 selon le réglage, et retrouve la marge négative que l'IQR ne voit pas. Au final : 61 produits à vérifier, chacun avec sa raison, dont 7 à corriger en premier (4 marges négatives, 3 ventes négatives).",
    "limites": "Le nombre signalé dépend de mon réglage. Un produit signalé n'est pas une erreur sûre. Un même vin apparaît sous 5 numéros (doublon possible). Pistes : faire valider les 61 produits par le caviste, IQR par type de produit.",
    "outils": [
      "Python 3.13",
      "pandas",
      "scikit-learn",
      "Isolation Forest",
      "Jupyter",
      "GitHub"
    ],
    "images": [
      {
        "fichier": "p6_comparaison.png",
        "legende": "Tableau de comparaison IQR / Isolation Forest"
      },
      {
        "fichier": "p6_raison.png",
        "legende": "Produits à vérifier avec leur raison"
      }
    ],
    "lien": {
      "txt": "Voir le projet sur GitHub",
      "url": "https://github.com/christine-ben/-Projet-6-am-lior-avec-l-IA-Bottleneck"
    },
    "vignette": {
      "image": 1,
      "ajuste": "cover",
      "position": "50% 12%"
    }
  },
  {
    "titre": "Librairie Lapage : analyser deux ans de ventes et de clients",
    "categorie": "Python & machine learning",
    "impact": "Les clients professionnels font 52,6 % du chiffre d'affaires avec 41,8 % des clients.",
    "resume": "Indicateurs de ventes, comportements des clients et tests statistiques pour une librairie en ligne, avec 5 recommandations d'action.",
    "besoin": "La librairie en ligne Lapage veut comprendre ses ventes et ses clients. Deux demandes : suivre les indicateurs de ventes, puis savoir si l'âge ou le genre d'un client change ce qu'il achète. Période : mars 2021 à février 2023.",
    "donnees": "Trois jeux de données : clients, produits, transactions (345 556 commandes, 8 600 clients différents). Les chiffres sont expliqués en mots simples dans chaque diapositive.",
    "demarche": "Analyse en Python (pandas, matplotlib, seaborn, scipy). Partie 1 : chiffre d'affaires par mois avec moyenne mobile, catégories de livres, top et flop des références, clients professionnels (BtoB) et particuliers (BtoC), courbe de Lorenz et indice de Gini. Partie 2 : tests Chi-2, Spearman et Kruskal-Wallis, choisis selon le type de variables.",
    "resultats": "12 027 663 € de chiffre d'affaires sur 2 ans, 687 534 livres vendus. Les clients professionnels sont 41,8 % des clients mais font 52,6 % du chiffre d'affaires. Indice de Gini : 0,442, et 20 % des clients font 50 % du chiffre d'affaires. Le genre ne change presque rien (1 % d'écart), l'âge compte davantage : les jeunes dépensent plus par achat (Spearman −0,33).",
    "limites": "Avec autant de données, un test peut dire « lien significatif » pour un écart sans impact réel : je regarde donc aussi la force du lien. Les liens trouvés avec l'âge sont faibles. Piste : tester des offres ciblées par âge.",
    "outils": [
      "Python",
      "pandas",
      "matplotlib",
      "seaborn",
      "scipy",
      "Chi-2 / Spearman / Kruskal-Wallis"
    ],
    "images": [
      {
        "fichier": "lapage_kpi.jpg",
        "legende": "Chiffres clés sur 2 ans"
      },
      {
        "fichier": "lapage_lorenz.jpg",
        "legende": "Courbe de Lorenz et indice de Gini"
      },
      {
        "fichier": "lapage_reco.jpg",
        "legende": "5 recommandations d'action"
      }
    ]
  },
  {
    "titre": "Étude de marché : quels pays cibler pour exporter ?",
    "categorie": "Python & machine learning",
    "impact": "Groupe de pays cible identifié : Japon, Allemagne, Hong-Kong, Royaume-Uni, Émirats arabes unis.",
    "resume": "Regrouper 172 pays qui se ressemblent (ACP, CAH, K-Means) pour recommander les marchés à étudier en priorité.",
    "besoin": "L'entreprise « La Poule qui Chante » veut développer ses ventes de poulet bio à l'international. Question : lesquels des pays achètent déjà de la volaille à l'étranger, ont les moyens de payer un produit bio et sont assez stables pour y faire des affaires ?",
    "donnees": "Données FAO 2017 (volaille, nutrition), population, puis des données ajoutées avec la méthode PESTEL : PIB par habitant, stabilité politique (Banque mondiale) et sous-nutrition. Après fusion : 172 pays, 15 variables, aucune valeur manquante, 97,4 % de la population mondiale couverte (objectif : 60 % au minimum).",
    "demarche": "Deux notebooks. Notebook 1 : préparation, 3 indicateurs créés (dépendance aux importations, autosuffisance, score de vulnérabilité), exploration. Notebook 2 : standardisation, ACP (2 axes = 64,42 % de l'information), CAH en 3 groupes (94, 74 et 4 pays), puis K-Means pour confirmer, avec comparaison des deux méthodes.",
    "resultats": "3 grands profils de pays. Le Groupe 2 est la cible prioritaire : pays plus riches, plus stables, qui importent déjà de la volaille. Marchés à examiner en premier : Japon, Allemagne, Hong-Kong, Royaume-Uni, Émirats arabes unis.",
    "limites": "C'est une première liste, pas une décision. Il faut encore vérifier les règles d'import, les taxes, la concurrence et le coût du transport avant de choisir un pays. Les données sont de 2017.",
    "outils": [
      "Python",
      "pandas",
      "ACP",
      "CAH",
      "K-Means",
      "scikit-learn",
      "Jupyter"
    ],
    "images": [
      {
        "fichier": "p4_resultats.jpg",
        "legende": "Principaux résultats de l'analyse"
      },
      {
        "fichier": "p4_groupes.jpg",
        "legende": "Comparer les groupes de pays"
      }
    ]
  },
  {
    "titre": "Détecter les faux billets avec le machine learning",
    "categorie": "Python & machine learning",
    "impact": "98 faux billets détectés sur 100, 99 % de bonnes réponses.",
    "resume": "Un modèle qui dit « vrai » ou « faux » à partir de 6 mesures d'un billet, avec une petite application en ligne de commande.",
    "besoin": "L'ONCFM veut une application qui détecte un maximum de faux billets à partir des mesures données par sa machine. Quatre algorithmes sont demandés : régression logistique, KNN, K-means et random forest.",
    "donnees": "1 500 billets déjà mesurés (1 000 vrais, 500 faux), 6 mesures en mm. 37 cases vides, toutes dans margin_low, et aucun doublon. J'ai gardé les valeurs extrêmes : elles sont peut-être de vrais faux billets.",
    "demarche": "J'ai rempli les 37 cases vides avec une régression linéaire (R² = 0,48), sans utiliser la réponse vrai / faux. Séparation 1 200 billets pour apprendre et 300 pour tester, mesures mises à la même échelle (StandardScaler). Comparaison des 4 méthodes par matrice de confusion et courbe ROC. Sauvegarde du modèle et script detecter_billets.py : un fichier CSV ou 6 mesures en entrée, « VRAI billet » ou « FAUX billet » et une probabilité en sortie.",
    "resultats": "Modèle retenu : la régression logistique. Elle détecte 98 faux billets sur 100, avec 99 % de bonnes réponses sur 300 billets jamais vus. Elle est simple, rapide, facile à expliquer et donne une probabilité pour repérer les billets douteux à vérifier à la main. Le KNN (k = 9) atteint 98,7 % et le K-means retrouve presque parfaitement les 2 groupes sans voir la réponse.",
    "limites": "Seulement 1 500 billets, et 2 faux billets sur 100 passent encore. Pistes : réentraîner avec de nouveaux billets, faire vérifier à la main les billets dont la probabilité est entre 30 % et 70 %, tester d'autres modèles.",
    "outils": [
      "Python",
      "scikit-learn",
      "régression logistique",
      "KNN",
      "K-means",
      "random forest",
      "joblib"
    ],
    "images": [
      {
        "fichier": "billets_comparer.jpg",
        "legende": "Comparaison des 4 méthodes"
      },
      {
        "fichier": "billets_conclusion.jpg",
        "legende": "Conclusion : 98 faux billets sur 100"
      }
    ]
  },
  {
    "titre": "Tableau de bord Power BI sur l'accès à l'eau potable",
    "categorie": "Dataviz & pilotage",
    "impact": "Un outil pour choisir où créer, moderniser ou conseiller, sur 3 vues.",
    "resume": "Un tableau de bord interactif à 4 pages pour aider une ONG à choisir où agir : vue mondiale, continentale et nationale.",
    "besoin": "L'ONG DWFA (Drinking Water For All) cherche un financement. Avant d'investir, il faut savoir quels pays ont le plus de difficultés d'accès à l'eau potable, lesquels doivent moderniser leurs services et lesquels se prêtent à une mission de conseil auprès du gouvernement.",
    "donnees": "5 fichiers Excel de l'OMS et de la FAO : accès à l'eau potable, population, mortalité liée à l'eau, stabilité politique, pays et régions. Période : 2000 à 2017. Nettoyage dans Power Query, relations entre les 5 tables, mesures DAX (pourcentage d'accès, taux de mortalité moyen, stabilité politique...).",
    "demarche": "J'ai d'abord dessiné un blueprint (le plan du tableau de bord) : besoins, indicateurs, graphiques, filtres. Puis 4 pages : accueil, vue mondiale, vue continentale, vue nationale. Les filtres (continent, pays, année) se propagent sur tous les graphiques.",
    "resultats": "Le tableau de bord répond aux 3 domaines de l'ONG. Créer de nouveaux services : plusieurs pays d'Afrique subsaharienne, surtout en zones rurales. Moderniser : les pays qui ont des services mais de qualité insuffisante. Conseiller les gouvernements : les pays stables avec une bonne gouvernance.",
    "limites": "Les données s'arrêtent en 2017. Un score ne remplace pas une visite sur le terrain. Piste : ajouter des données récentes et le coût des projets.",
    "outils": [
      "Power BI",
      "Power Query",
      "DAX",
      "Excel",
      "Blueprint"
    ],
    "images": [
      {
        "fichier": "eau_mondiale.jpg",
        "legende": "Vue mondiale"
      },
      {
        "fichier": "eau_nationale.jpg",
        "legende": "Vue nationale"
      }
    ]
  },
  {
    "titre": "Analyser l'évolution de profils sociodémographiques avec dbt",
    "categorie": "SQL & bases de données",
    "impact": "Baisse des inscriptions repérée (1 696 en 2022) et déséquilibres de genre et de région.",
    "resume": "Un pipeline dbt sur Snowflake pour comprendre qui sont les étudiants des parcours Data et comment leur profil change entre 2022 et 2025.",
    "besoin": "Une entreprise veut mieux connaître ses étudiants (âge, genre, région) pour améliorer ses formations et favoriser l'égalité des chances.",
    "donnees": "Données internes sur les étudiants et données publiques de l'INSEE sur la population française. Variables : âge, genre, région, année. Données anonymisées : un identifiant technique (USER_ID), ni nom ni email.",
    "demarche": "Pipeline en 4 couches : RAW → STAGING → INTERMEDIATE → MART. Nettoyage (valeurs manquantes remplacées par « INCONNU », filtre 2022–2025, clé unique USER_ID + YEAR), tests automatiques (NOT NULL, UNIQUE) et tests personnalisés (années valides, valeurs cohérentes), puis indicateurs par année, genre, âge et région comparés à l'INSEE.",
    "resultats": "Le nombre d'étudiants baisse : 1 696 en 2022, puis moins de 1 000. Hommes : 50,44 %, femmes : 22,75 %, non renseigné : 26,81 %. Les étudiants ont surtout entre 25 et 40 ans. Certaines régions, comme l'Île-de-France, sont très représentées, d'autres peu.",
    "limites": "26,81 % du genre n'est pas renseigné, ce qui limite l'analyse. Les résultats sont regroupés, jamais individuels. Piste : améliorer la qualité des données et cibler les régions sous-représentées.",
    "outils": [
      "dbt",
      "Snowflake",
      "SQL",
      "tests dbt",
      "RGPD"
    ],
    "images": [
      {
        "fichier": "dbt_pipeline.jpg",
        "legende": "Architecture du pipeline"
      },
      {
        "fichier": "dbt_evolution.jpg",
        "legende": "Évolution du nombre d'étudiants"
      }
    ]
  },
  {
    "titre": "Créer et utiliser une base de données immobilière",
    "categorie": "SQL & bases de données",
    "impact": "31 378 appartements vendus au 1er semestre 2020 calculés par une requête SQL.",
    "resume": "À partir de données publiques de ventes immobilières, j'ai construit une base relationnelle (4 tables) et écrit 12 requêtes SQL pour analyser le marché.",
    "besoin": "Preuve de concept (POC) pour tester la fiabilité d'une base immobilière avant d'y ajouter d'autres années : nettoyer, organiser et structurer les données pour analyser le marché sur une période donnée.",
    "donnees": "Données publiques françaises (data.gouv) : valeurs foncières, communes, référentiel géographique. Aucune donnée personnelle conservée (RGPD). Sauvegarde des fichiers sources et de la base exportée dans un espace cloud sécurisé.",
    "demarche": "Nettoyage et création de 4 fichiers de travail (bien, vente, commune, region), dictionnaire des données, schéma relationnel normalisé (3e forme normale), création des tables et chargement dans MySQL (phpMyAdmin), puis 12 requêtes avec jointures, regroupements, classements et calculs de pourcentage.",
    "resultats": "La base répond à des questions concrètes : 31 378 appartements vendus au 1er semestre 2020 ; prix moyen du mètre carré d'une maison en Île-de-France : 3 745 € ; classement des départements par prix au m², des régions et des communes.",
    "limites": "Un seul semestre de données pour la majorité des requêtes, et une base de test. Piste : ajouter d'autres années et vérifier les valeurs extrêmes de surface et de prix.",
    "outils": [
      "SQL",
      "MySQL",
      "phpMyAdmin",
      "modélisation 3NF",
      "Excel",
      "open data"
    ],
    "images": [
      {
        "fichier": "immo_schema.jpg",
        "legende": "Schéma relationnel et base chargée"
      },
      {
        "fichier": "immo_req1.jpg",
        "legende": "Requête 1 et son résultat"
      },
      {
        "fichier": "immo_req5.jpg",
        "legende": "Requête 5 et son résultat"
      }
    ]
  },
  {
    "titre": "Requêter une base de données avec SQL (contrats clients)",
    "categorie": "SQL & bases de données",
    "impact": "12 requêtes SQL construites pas à pas sur une base de contrats.",
    "resume": "Une méthode reproductible : explorer les données, faire un dictionnaire, dessiner le schéma, créer la base, puis écrire les requêtes pas à pas.",
    "besoin": "Une société veut interroger ses contrats clients (surface, type de contrat, formule, cotisation mensuelle) et connaître leur répartition par commune, département et région.",
    "donnees": "Deux fichiers CSV : les contrats clients et les régions françaises. Colonne commune qui les relie : Code_dep_code_commune. J'ai exploré les fichiers dans Excel, colonne par colonne.",
    "demarche": "Dictionnaire des données (types, tailles, contraintes), schéma à 2 tables liées (Contrat ↔ Region) dessiné dans SQL Power Architect avec génération du code SQL, création des tables et import dans MySQL avec contrôle du nombre de lignes avant et après. Puis 12 requêtes construites étape par étape : JOIN, WHERE, GROUP BY, AVG, COUNT, ORDER BY, LIMIT.",
    "resultats": "Toutes les questions du brief sont couvertes, par exemple le nombre de contrats par catégorie de valeur déclarée et les 589 formules « intégral » en Pays de la Loire. J'ai aussi corrigé mes requêtes dans une présentation de correction.",
    "limites": "Les données sont de petite taille et sans index. Piste : mesurer la vitesse des requêtes et ajouter des index sur les colonnes de jointure.",
    "outils": [
      "SQL",
      "MySQL",
      "SQL Power Architect",
      "Excel"
    ],
    "images": [
      {
        "fichier": "sql_schema.jpg",
        "legende": "Schéma des 2 tables et code SQL généré"
      },
      {
        "fichier": "sql_requetes.jpg",
        "legende": "Requêtes 6 et 7 avec leurs résultats"
      }
    ]
  },
  {
    "titre": "Rapport marketing : comprendre la baisse du chiffre d'affaires d'un e-commerce",
    "categorie": "Dataviz & pilotage",
    "impact": "3 causes de la baisse du chiffre d'affaires identifiées.",
    "resume": "Un rapport mensuel qui explique pourquoi le chiffre d'affaires baisse et propose des actions concrètes pour les mois suivants.",
    "besoin": "Comprendre la baisse du chiffre d'affaires du mois dernier d'un site e-commerce et voir comment améliorer les résultats.",
    "donnees": "Ventes par catégorie (high-tech, biens de consommation, nourriture), visites, achats, montant du panier et temps passé sur le site. [[à compléter : source et période des données]]",
    "demarche": "5 graphiques, chacun avec des observations et des suggestions : proportion des ventes par catégorie et évolution du chiffre d'affaires, panier et temps passé, achats et visites avec prévision du chiffre d'affaires, taux de conversion, variabilité du temps passé.",
    "resultats": "3 raisons à la baisse : la transition vers la nourriture et les biens de consommation n'est pas terminée, le panier moyen est plus petit, il y a moins de visiteurs. Le taux de conversion baisse mois après mois : le trafic monte mais les ventes ne suivent pas.",
    "limites": "Les prévisions dépendent de l'effort fait sur la conversion. Il faut vérifier la qualité des sources de trafic. Piste : un plan d'actions suivi chaque semaine.",
    "outils": [
      "Python",
      "graphiques",
      "prévision",
      "PowerPoint"
    ],
    "images": [
      {
        "fichier": "ecom_1.jpg",
        "legende": "Introduction du rapport"
      },
      {
        "fichier": "ecom_2.jpg",
        "legende": "Ventes par catégorie"
      }
    ]
  },
  {
    "titre": "Dashboard de pilotage de projets IT et marketing (Power BI)",
    "categorie": "Dataviz & pilotage",
    "impact": "41 projets en alerte repérés, avec les écarts de coûts, de délais et de livrables par pays et par phase.",
    "resume": "Un tableau de bord pour que des directeurs suivent coûts, délais et livrables de leurs projets, avec alerte à plus de 15 % d'écart.",
    "besoin": "Pour la société Sanitoral, les directeurs veulent suivre la performance des projets IT et marketing. J'ai écrit les besoins sous forme de user stories : le directeur général veut une vue globale, être alerté quand un projet dépasse 15 % d'écart sur les coûts, les délais ou les livrables, et connaître le nombre de projets en alerte ; le directeur régional veut filtrer par région.",
    "donnees": "Suivi de projets par pays, type de projet (IT, marketing) et phase, avec les écarts de coûts, de délais et de livrables en pourcentage. [[à compléter : source des données]]",
    "demarche": "Product Strategy Canvas pour cadrer l'objectif, les utilisateurs et leurs user stories, puis création du tableau de bord dans Power BI : carte du monde colorée selon le niveau de retard, comparaison du prévu et du réel, analyse des écarts de coûts et de délais.",
    "resultats": "Le tableau de bord affiche 41 projets en alerte, un coût réel total de 60 M, un retard maximum de 108 par phase et 7 819 livrables réalisés. Un tableau colore en rouge les écarts importants, et deux graphiques montrent les projets en alerte par pays (la Turquie en tête) et par phase. Axes stratégiques proposés : renforcer le suivi dans les pays et les phases où retards et dépassements de budget sont les plus forts, et suivre plus souvent les projets en alerte pour intervenir plus tôt.",
    "limites": "Les chiffres de la capture dépendent des filtres choisis (pays, type de projet, phase). Piste : ajouter une alerte automatique envoyée aux directeurs.",
    "outils": [
      "Power BI",
      "user stories",
      "Product Strategy Canvas",
      "indicateurs de pilotage"
    ],
    "images": [
      {
        "fichier": "sanitoral_dashboard.jpg",
        "legende": "Tableau de bord Power BI : projets en alerte par pays et par phase"
      }
    ]
  }
];

const CERTIFICATS = [
  {
    "fichier": "cert_dev_titre_integrateur.jpg",
    "titre": "Développeur intégrateur web",
    "detail": "Titre professionnel (RNCP niveau 5) · OpenClassrooms · 7 juin 2024",
    "groupe": "Diplôme"
  },
  {
    "fichier": "cert_dev_doranco.jpg",
    "titre": "Technicien(ne) Support de Proximité Informatique",
    "detail": "Attestation Doranco · 18 oct. – 24 déc. 2021 · 476 h",
    "groupe": "Diplôme"
  },
  {
    "fichier": "cert_analyse_exploratoire.jpg",
    "titre": "Réalisez une analyse exploratoire de données",
    "detail": "OpenClassrooms × ENSAE-ENSAI Formation continue · 17 août 2026",
    "groupe": "Data"
  },
  {
    "fichier": "cert_dbt.jpg",
    "titre": "Initiez-vous à dbt Cloud pour la transformation de données",
    "detail": "OpenClassrooms · 7 avril 2026",
    "groupe": "Data"
  },
  {
    "fichier": "cert_excel.jpg",
    "titre": "Maîtrisez les fondamentaux d'Excel",
    "detail": "OpenClassrooms · 11 août 2025",
    "groupe": "Data"
  },
  {
    "fichier": "cert_marketing.jpg",
    "titre": "Analysez des données marketing",
    "detail": "OpenClassrooms · 13 août 2025",
    "groupe": "Data"
  },
  {
    "fichier": "cert_python.jpg",
    "titre": "Apprenez les bases du langage Python",
    "detail": "OpenClassrooms · 24 novembre 2022",
    "groupe": "Data"
  },
  {
    "fichier": "cert_dev_html_css.jpg",
    "titre": "Créez votre site web avec HTML5 et CSS3",
    "detail": "OpenClassrooms · 13 novembre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_sass.jpg",
    "titre": "Simplifiez-vous le CSS avec Sass",
    "detail": "OpenClassrooms · 22 octobre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_javascript.jpg",
    "titre": "Apprenez à programmer avec JavaScript",
    "detail": "OpenClassrooms · 26 octobre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_js_dynamique.jpg",
    "titre": "Créez des pages web dynamiques avec JavaScript",
    "detail": "OpenClassrooms · 7 décembre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_react.jpg",
    "titre": "Créez une application React complète",
    "detail": "OpenClassrooms · 3 janvier 2024",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_redux.jpg",
    "titre": "Utilisez le state manager Redux pour gérer l'état de vos applications",
    "detail": "OpenClassrooms · 11 avril 2024",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_git.jpg",
    "titre": "Gérez du code avec Git et GitHub",
    "detail": "OpenClassrooms · 6 novembre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_terminal.jpg",
    "titre": "Apprenez à utiliser la ligne de commande dans un terminal",
    "detail": "OpenClassrooms · 13 novembre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_algorithmes.jpg",
    "titre": "Découvrez le fonctionnement des algorithmes",
    "detail": "OpenClassrooms · 25 octobre 2023",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_api_rest.jpg",
    "titre": "Adoptez les API REST pour vos projets web",
    "detail": "OpenClassrooms · 5 octobre 2021",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_test_interface.jpg",
    "titre": "Testez l'interface de votre site",
    "detail": "OpenClassrooms · 3 juin 2021",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_debogage.jpg",
    "titre": "Déboguez l'interface de votre site internet",
    "detail": "OpenClassrooms · 11 avril 2024",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_mise_en_ligne.jpg",
    "titre": "Mettez en ligne votre site web",
    "detail": "OpenClassrooms · 9 février 2024",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_seo_trafic.jpg",
    "titre": "Augmentez votre trafic grâce au référencement naturel (SEO)",
    "detail": "OpenClassrooms · 8 février 2024",
    "groupe": "Développement web"
  },
  {
    "fichier": "cert_dev_seo_optimiser.jpg",
    "titre": "Optimisez le référencement de votre site (SEO) en améliorant ses performances techniques",
    "detail": "OpenClassrooms · 11 avril 2024",
    "groupe": "Développement web"
  }
];

const COMPETENCES = [
  {
    "famille": "Data",
    "couleur": "violet",
    "items": [
      {
        "nom": "Python",
        "desc": "pandas, matplotlib, statistiques"
      },
      {
        "nom": "SQL / MySQL",
        "desc": "modélisation, jointures, requêtes"
      },
      {
        "nom": "Power BI",
        "desc": "tableaux de bord et alertes"
      },
      {
        "nom": "dbt / Snowflake",
        "desc": "pipelines de transformation"
      },
      {
        "nom": "Excel",
        "desc": "tableaux de suivi et analyses"
      },
      {
        "nom": "Restitution",
        "desc": "rapports et présentations claires"
      }
    ]
  },
  {
    "famille": "Développement web",
    "couleur": "coral",
    "items": [
      {
        "nom": "HTML / CSS / Sass",
        "desc": "pages et animations"
      },
      {
        "nom": "JavaScript",
        "desc": "pages dynamiques"
      },
      {
        "nom": "React",
        "desc": "applications web"
      },
      {
        "nom": "Node.js",
        "desc": "bases du back-end"
      },
      {
        "nom": "Git / GitHub",
        "desc": "versions et suivi de projet"
      },
      {
        "nom": "Figma",
        "desc": "maquettes et design"
      }
    ]
  },
  {
    "famille": "IA",
    "couleur": "mint",
    "items": [
      {
        "nom": "Machine learning",
        "desc": "classification, régression"
      },
      {
        "nom": "Clustering",
        "desc": "ACP, K-Means, CAH"
      },
      {
        "nom": "Détection d'anomalies",
        "desc": "Isolation Forest, IQR"
      },
      {
        "nom": "IA assistante",
        "desc": "bien cadrer, comparer, relire"
      },
      {
        "nom": "Données responsables",
        "desc": "RGPD, rien d'envoyé à l'IA"
      },
      {
        "nom": "Prochain objectif",
        "desc": "me spécialiser en IA"
      }
    ]
  }
];
