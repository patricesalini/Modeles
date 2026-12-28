const CFG={
 "title": "Guerres d’Italie",
 "subtitle": "Simulateur du modèle de croissance et de crise de l’Europe de la Renaissance, 1494-1600",
 "auto": true,
 "controls": [
  {
   "id": "Intensité_argent_américain",
   "key": "Principal.Intensité_argent_américain",
   "label": "Intensité de l’argent américain (multiplicateur)",
   "min": 0.0,
   "max": 2.0,
   "step": 0.1,
   "def": 1.0,
   "dig": 1,
   "note": "Multiplicateur du flux d'argent américain (Quinto Real) qui revient à la Couronne d'Espagne."
  },
  {
   "id": "Seuil_de_confiance",
   "key": "Principal.Seuil_de_confiance",
   "label": "Seuil de confiance des banquiers (dette flottante / recettes)",
   "min": 1.0,
   "max": 6.0,
   "step": 0.5,
   "def": 4.5,
   "dig": 1,
   "note": "HYPOTHÈSE DÉCISIVE (calage, sans source). Ratio dette flottante / recettes pour lequel les banquiers n'acceptent plus que la moitié du besoin.",
   "hyp": true
  },
  {
   "id": "Part_compensée",
   "key": "Principal.Part_compensée",
   "label": "Part des dettes compensées (clearing)",
   "min": 0.0,
   "max": 0.95,
   "step": 0.05,
   "def": 0.9,
   "dig": 2,
   "note": "Part des dettes annulées par le virement de parties (clearing) aux foires de Plaisance : plus de 90 % en pleine maturité. Levier génois = 1 / (1 - part x maturité)."
  },
  {
   "id": "Taux_de_base_marché",
   "key": "Principal.Taux_de_base_marché",
   "label": "Taux de base du crédit",
   "min": 0.04,
   "max": 0.2,
   "step": 0.01,
   "def": 0.1,
   "dig": 2,
   "note": "Taux d'intérêt de base du crédit aux souverains en l'absence de prime de risque."
  },
  {
   "id": "Prime_de_risque",
   "key": "Principal.Prime_de_risque",
   "label": "Prime de risque par point d’endettement",
   "min": 0.0,
   "max": 0.06,
   "step": 0.005,
   "def": 0.025,
   "dig": 3,
   "note": "Prime de risque : hausse du taux par point de ratio dette flottante / recettes. Calée sur France 12-16 % à Lyon, Espagne plus de 20 % (asientos)."
  },
  {
   "id": "Délai_de_consolidation",
   "key": "Principal.Délai_de_consolidation",
   "label": "Délai de consolidation en juros",
   "min": 0.25,
   "max": 6.0,
   "step": 0.25,
   "def": 2.0,
   "dig": 1,
   "note": "Délai moyen (années) de conversion de la dette flottante en juros tant que la marge du situado le permet : vente progressive des juros, juros de resguardo remis aux asentistas."
  },
  {
   "id": "Choc_de_crise",
   "key": "Principal.Choc_de_crise",
   "label": "Intensité du gel du crédit en crise",
   "min": 0.0,
   "max": 0.8,
   "step": 0.05,
   "def": 0.35,
   "dig": 2,
   "note": "Intensité du gel du crédit en climat de crise : réduit à la fois l'acceptation des prêts et le commerce potentiel (Lyon asphyxiée, krach de 1557)."
  },
  {
   "id": "Part_captée_argent",
   "key": "Principal.Part_captée_argent",
   "label": "Part de l’argent américain captée par Gênes",
   "min": 0.0,
   "max": 0.7,
   "step": 0.05,
   "def": 0.35,
   "dig": 2,
   "note": "Part de l'argent américain captée par les Génois quand ils en ont le contrôle complet (Medio General, 1577)."
  },
  {
   "id": "Vitesse_contrôle_argent",
   "key": "Principal.Vitesse_contrôle_argent",
   "label": "Vitesse de contrôle de l’argent par Gênes",
   "min": 0.0,
   "max": 1.0,
   "step": 0.05,
   "def": 0.4,
   "dig": 2,
   "note": "Vitesse à laquelle les Génois obtiennent le contrôle de l'argent d'Amérique pendant un blocus."
  },
  {
   "id": "Taux_de_fuite",
   "key": "Principal.Taux_de_fuite",
   "label": "Fuite annuelle des fonds propres vers Amsterdam",
   "min": 0.0,
   "max": 0.4,
   "step": 0.05,
   "def": 0.073,
   "dig": 2,
   "note": "Part des fonds propres de l'axe Lyon-Anvers qui migre chaque année vers Amsterdam en période de crise."
  },
  {
   "id": "Profits_du_commerce",
   "key": "Principal.Profits_du_commerce",
   "label": "Profits annuels du commerce",
   "min": 0.0,
   "max": 1.0,
   "step": 0.05,
   "def": 0.35,
   "dig": 2,
   "note": "Masse annuelle des profits du commerce et du change (draps contre blé) quand le commerce est à l'indice 100 ; elle est partagée entre pôles bancaires au prorata de leurs fonds propres."
  },
  {
   "id": "Sensibilité_commerce",
   "key": "Principal.Sensibilité_commerce",
   "label": "Sensibilité du commerce au crédit",
   "min": 0.0,
   "max": 2.0,
   "step": 0.1,
   "def": 1.0,
   "dig": 1,
   "note": "Réaction du commerce potentiel au crédit disponible pour les marchands."
  },
  {
   "id": "Switch_blocus_génois",
   "key": "Principal.Switch_blocus_génois",
   "label": "Blocus génois (grève du crédit à l’Espagne)",
   "min": 0.0,
   "max": 1.0,
   "step": 1.0,
   "def": 1.0,
   "dig": 0,
   "note": "0 = les Génois ne font pas de grève du crédit ; 1 = ils bloquent le crédit à l'Espagne en suspension de paiements (1575-77).",
   "type": "toggle"
  },
  {
   "id": "Dette_initiale_Espagne",
   "key": "Principal.Dette_initiale_Espagne",
   "label": "Dette flottante de l’Espagne en 1494",
   "min": 0.0,
   "max": 3.0,
   "step": 0.05,
   "def": 0.8,
   "dig": 2,
   "note": "Dette flottante de la Couronne en 1494.",
   "unit": "M"
  },
  {
   "id": "Dette_initiale_France",
   "key": "Principal.Dette_initiale_France",
   "label": "Dette flottante de la France en 1494",
   "min": 0.0,
   "max": 3.0,
   "step": 0.05,
   "def": 0.5,
   "dig": 2,
   "note": "Dette flottante de la Couronne en 1494.",
   "unit": "M"
  },
  {
   "id": "Capital_initial_Lyon_Anvers",
   "key": "Principal.Capital_initial_Lyon_Anvers",
   "label": "Fonds propres de Lyon-Anvers en 1494",
   "min": 2.0,
   "max": 16.0,
   "step": 0.5,
   "def": 8.0,
   "dig": 1,
   "note": "Fonds propres de l'axe Lyon-Anvers (Fugger, Welser, Strozzi) en 1494.",
   "unit": "M"
  },
  {
   "id": "Capital_initial_Gênes",
   "key": "Principal.Capital_initial_Gênes",
   "label": "Fonds propres de Gênes en 1494",
   "min": 0.5,
   "max": 5.0,
   "step": 0.1,
   "def": 1.5,
   "dig": 1,
   "note": "Fonds propres des banquiers génois en 1494.",
   "unit": "M"
  },
  {
   "id": "Capital_initial_Amsterdam",
   "key": "Principal.Capital_initial_Amsterdam",
   "label": "Fonds propres d’Amsterdam en 1494",
   "min": 0.0,
   "max": 2.0,
   "step": 0.05,
   "def": 0.3,
   "dig": 2,
   "note": "Fonds propres du pôle nord (Amsterdam) en 1494.",
   "unit": "M"
  },
  {
   "id": "Init_Commerce",
   "key": "Principal.Init_Commerce",
   "label": "Indice du commerce en 1494",
   "min": 80.0,
   "max": 200.0,
   "step": 1.0,
   "def": 147.58,
   "dig": 0,
   "note": "Indice du commerce européen en 1494 (valeur initiale du stock Commerce)."
  },
  {
   "id": "Pression_fiscale_Espagne",
   "key": "Principal.Pression_fiscale_Espagne",
   "label": "Pression fiscale de l’Espagne",
   "min": 0.5,
   "max": 1.5,
   "step": 0.05,
   "def": 1.0,
   "dig": 2,
   "note": "Multiplicateur de la pression fiscale (1 = base). Le plafond fiscal limite l'effet."
  },
  {
   "id": "Plafond_dépense_militaire_Espagne",
   "key": "Principal.Plafond_dépense_militaire_Espagne",
   "label": "Plafond de dépense militaire de l’Espagne",
   "min": 0.0,
   "max": 15.0,
   "step": 0.5,
   "def": 15.0,
   "dig": 1,
   "note": "Plafond annuel de dépense militaire décidé par le souverain, millions (ducats pour l'Espagne, écus pour la France).",
   "unit": "M"
  },
  {
   "id": "Pression_fiscale_France",
   "key": "Principal.Pression_fiscale_France",
   "label": "Pression fiscale de la France",
   "min": 0.5,
   "max": 1.5,
   "step": 0.05,
   "def": 1.0,
   "dig": 2,
   "note": "Multiplicateur de la pression fiscale (1 = base). Le plafond fiscal limite l'effet."
  },
  {
   "id": "Plafond_dépense_militaire_France",
   "key": "Principal.Plafond_dépense_militaire_France",
   "label": "Plafond de dépense militaire de la France",
   "min": 0.0,
   "max": 15.0,
   "step": 0.5,
   "def": 15.0,
   "dig": 1,
   "note": "Plafond annuel de dépense militaire décidé par le souverain, millions (ducats pour l'Espagne, écus pour la France).",
   "unit": "M"
  },
  {
   "id": "Décote_créanciers",
   "key": "Principal.Décote_créanciers",
   "label": "Décote subie par les créanciers",
   "min": 0.0,
   "max": 0.8,
   "step": 0.01,
   "def": 0.333,
   "dig": 2,
   "note": "Part de la créance convertie perdue lors d'une suspension. Fugger après 1557 : 984 361 ducats de pertes sur environ 3 M de créances espagnoles, soit environ un tiers (Ehrenberg, cité de seco…"
  },
  {
   "id": "Année_début_rachat_Venise",
   "key": "Principal.Année_début_rachat_Venise",
   "label": "Année de début du rachat de la dette de Venise",
   "min": 1494.0,
   "max": 1600.0,
   "step": 1.0,
   "def": 1577.0,
   "dig": 0,
   "note": "Année où le Sénat décide d'éteindre la dette (proposition de Zuan Francesco Priuli, 1577). Levier politique : un rachat plus précoce peut être testé."
  }
 ],
 "tabs": [
  {
   "id": "leviers",
   "label": "Leviers",
   "lead": "Les leviers du modèle : crédit, commerce, argent américain et blocus génois.",
   "card": "Argent américain, crédit, commerce et blocus : les paramètres qui commandent les crises.",
   "charts": [
    {
     "title": "Dette totale (flottante + rentes)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_totale",
       "name": "Dette totale"
      }
     ]
    },
    {
     "title": "Part de marché des banquiers",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Part_Lyon_Anvers",
       "name": "Part Lyon Anvers"
      },
      {
       "k": "Principal.Part_Gênes",
       "name": "Part Gênes"
      },
      {
       "k": "Principal.Part_Amsterdam",
       "name": "Part Amsterdam"
      }
     ]
    }
   ],
   "groups": [
    {
     "title": "Marché du crédit et argent américain",
     "ids": [
      "Intensité_argent_américain",
      "Seuil_de_confiance",
      "Part_compensée",
      "Taux_de_base_marché",
      "Prime_de_risque",
      "Délai_de_consolidation",
      "Choc_de_crise",
      "Part_captée_argent",
      "Vitesse_contrôle_argent",
      "Taux_de_fuite",
      "Profits_du_commerce",
      "Sensibilité_commerce"
     ]
    },
    {
     "title": "Blocus",
     "ids": [
      "Switch_blocus_génois"
     ]
    }
   ]
  },
  {
   "id": "dettes",
   "label": "Dettes et défauts",
   "lead": "Dettes flottantes et consolidées, taux d’intérêt, couverture de la guerre et suspensions de paiements.",
   "card": "Dettes, taux, couverture de la guerre et suspensions de paiements.",
   "charts": [
    {
     "title": "Espagne : dette",
     "unit": "millions de ducats",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_flottante_Espagne",
       "name": "Dette flottante Espagne"
      },
      {
       "k": "Principal.Dette_consolidée_Espagne",
       "name": "Dette consolidée Espagne"
      }
     ]
    },
    {
     "title": "France : dette",
     "unit": "millions de ducats",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_flottante_France",
       "name": "Dette flottante France"
      },
      {
       "k": "Principal.Dette_consolidée_France",
       "name": "Dette consolidée France"
      }
     ]
    },
    {
     "title": "Taux d'intérêt souverains",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Taux_Espagne",
       "name": "Taux Espagne"
      },
      {
       "k": "Principal.Taux_France",
       "name": "Taux France"
      }
     ]
    },
    {
     "title": "Armées payées (couverture de la guerre) et suspensions",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Couverture_guerre_Espagne",
       "name": "Couverture guerre Espagne"
      },
      {
       "k": "Principal.Couverture_guerre_France",
       "name": "Couverture guerre France"
      },
      {
       "k": "Principal.Suspension_Espagne",
       "name": "Suspension Espagne"
      },
      {
       "k": "Principal.Suspension_France",
       "name": "Suspension France"
      }
     ],
     "min": 0
    }
   ],
   "events": [
    0,
    1,
    2,
    3,
    4
   ]
  },
  {
   "id": "finance",
   "label": "Finance et pouvoir",
   "lead": "Fonds propres des banquiers, commerce, climat de crise, mutineries, Venise et Gênes.",
   "card": "Banquiers, commerce, mutineries, Venise et Gênes.",
   "charts": [
    {
     "title": "Fonds propres des banquiers",
     "unit": "millions de ducats",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Capital_Lyon_Anvers",
       "name": "Capital Lyon Anvers"
      },
      {
       "k": "Principal.Capital_Gênes",
       "name": "Capital Gênes"
      },
      {
       "k": "Principal.Capital_Amsterdam",
       "name": "Capital Amsterdam"
      }
     ]
    },
    {
     "title": "Commerce européen",
     "unit": "indice",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Commerce",
       "name": "Commerce"
      }
     ]
    },
    {
     "title": "Part de marché du crédit",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Part_Lyon_Anvers",
       "name": "Part Lyon Anvers"
      },
      {
       "k": "Principal.Part_Gênes",
       "name": "Part Gênes"
      },
      {
       "k": "Principal.Part_Amsterdam",
       "name": "Part Amsterdam"
      }
     ]
    },
    {
     "title": "Blocus, climat de crise et contrôle de l'argent d'Amérique",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Blocus_génois",
       "name": "Blocus génois"
      },
      {
       "k": "Principal.Climat_de_crise",
       "name": "Climat de crise"
      },
      {
       "k": "Principal.Contrôle_argent",
       "name": "Contrôle argent"
      }
     ],
     "min": 0
    },
    {
     "title": "Rapport de la Dette au revenu annuel des Etats",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Ratio_dette_Espagne",
       "name": "Ratio dette Espagne"
      },
      {
       "k": "Principal.Ratio_dette_France",
       "name": "Ratio dette France"
      }
     ]
    },
    {
     "title": "Levier effectif des banquiers (actifs souverains / fonds propres)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Levier_effectif__Lyon_Anvers",
       "name": "Levier effectif (Lyon Anvers)"
      },
      {
       "k": "Principal.Levier_effectif__Gênes",
       "name": "Levier effectif (Gênes)"
      },
      {
       "k": "Principal.Levier_effectif__Amsterdam",
       "name": "Levier effectif (Amsterdam)"
      }
     ]
    },
    {
     "title": "Retards de paiement et argent des Indes",
     "unit": "millions",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Retards_de_paiement_Espagne",
       "name": "Retards de paiement Espagne"
      },
      {
       "k": "Principal.Retards_de_paiement_France",
       "name": "Retards de paiement France"
      },
      {
       "k": "Principal.Argent_américain",
       "name": "Argent américain"
      },
      {
       "k": "Principal.Argent_attendu",
       "name": "Argent attendu"
      }
     ]
    },
    {
     "title": "Arriérés de solde (mois) et part des troupes en mutinerie",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Mois_arriérés_Espagne",
       "name": "Mois arriérés Espagne"
      },
      {
       "k": "Principal.Mois_arriérés_France",
       "name": "Mois arriérés France"
      },
      {
       "k": "Principal.Part_en_mutinerie_Espagne",
       "name": "Part en mutinerie Espagne"
      },
      {
       "k": "Principal.Part_en_mutinerie_France",
       "name": "Part en mutinerie France"
      }
     ],
     "min": 0
    },
    {
     "title": "Venise : dette et recettes",
     "unit": "millions de ducats",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_Venise",
       "name": "Dette Venise"
      },
      {
       "k": "Principal.Recettes_Venise",
       "name": "Recettes Venise"
      },
      {
       "k": "Principal.Emprunts_Venise",
       "name": "Emprunts Venise"
      }
     ]
    },
    {
     "title": "Venise : prix des titres, couverture de la guerre",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Prix_des_titres_Venise",
       "name": "Prix des titres Venise"
      },
      {
       "k": "Principal.Couverture_guerre_Venise",
       "name": "Couverture guerre Venise"
      }
     ]
    },
    {
     "title": "Gênes : valeur d'une lire de paghe, simulée et observée",
     "unit": "sous",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Valeur_lire_de_paga",
       "name": "Valeur lire de paga"
      },
      {
       "k": "Principal.Valeur_observée_lire_de_paga",
       "name": "Valeur observée lire de paga"
      }
     ]
    },
    {
     "title": "Gênes : capital des luoghi et paghe distribuées",
     "unit": "millions de lires",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Capital_des_luoghi",
       "name": "Capital des luoghi"
      },
      {
       "k": "Principal.Paghe_distribuées",
       "name": "Paghe distribuées"
      }
     ]
    }
   ],
   "events": [
    5,
    6,
    7,
    8
   ]
  },
  {
   "id": "initiales",
   "label": "Valeurs initiales",
   "lead": "Valeurs de 1494 (millions de ducats ; indice pour le commerce) : changez-les pour tester une autre situation de départ.",
   "card": "Valeurs de départ en 1494.",
   "charts": [
    {
     "title": "Dette totale (flottante + rentes)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_totale",
       "name": "Dette totale"
      }
     ]
    },
    {
     "title": "Fonds propres des banquiers",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Capital_Lyon_Anvers",
       "name": "Capital Lyon Anvers"
      },
      {
       "k": "Principal.Capital_Gênes",
       "name": "Capital Gênes"
      },
      {
       "k": "Principal.Capital_Amsterdam",
       "name": "Capital Amsterdam"
      }
     ]
    }
   ],
   "groups": [
    {
     "title": "Situation en 1494",
     "ids": [
      "Dette_initiale_Espagne",
      "Dette_initiale_France",
      "Capital_initial_Lyon_Anvers",
      "Capital_initial_Gênes",
      "Capital_initial_Amsterdam",
      "Init_Commerce"
     ]
    }
   ]
  },
  {
   "id": "decisions",
   "label": "Décisions",
   "lead": "Décisions des souverains : pression fiscale, plafond de dépense militaire, décote des créanciers, rachat de la dette vénitienne.",
   "card": "Pression fiscale, plafond militaire, décote, rachat vénitien.",
   "charts": [
    {
     "title": "Mutineries et suspensions de paiements",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Part_en_mutinerie_Espagne",
       "name": "Part en mutinerie Espagne"
      },
      {
       "k": "Principal.Part_en_mutinerie_France",
       "name": "Part en mutinerie France"
      },
      {
       "k": "Principal.Suspension_Espagne",
       "name": "Suspension Espagne"
      },
      {
       "k": "Principal.Suspension_France",
       "name": "Suspension France"
      }
     ],
     "min": 0
    },
    {
     "title": "Dette flottante",
     "unit": "millions de ducats",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Dette_flottante_Espagne",
       "name": "Dette flottante Espagne"
      },
      {
       "k": "Principal.Dette_flottante_France",
       "name": "Dette flottante France"
      }
     ]
    },
    {
     "title": "Venise : prix des titres et couverture de la guerre",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Prix_des_titres_Venise",
       "name": "Prix des titres Venise"
      },
      {
       "k": "Principal.Couverture_guerre_Venise",
       "name": "Couverture guerre Venise"
      }
     ]
    },
    {
     "title": "Gênes : valeur d'une lire de paghe, simulée et observée",
     "unit": "sous",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Valeur_lire_de_paga",
       "name": "Valeur lire de paga"
      },
      {
       "k": "Principal.Valeur_observée_lire_de_paga",
       "name": "Valeur observée lire de paga"
      }
     ]
    }
   ],
   "groups": [
    {
     "title": "Espagne",
     "ids": [
      "Pression_fiscale_Espagne",
      "Plafond_dépense_militaire_Espagne"
     ]
    },
    {
     "title": "France",
     "ids": [
      "Pression_fiscale_France",
      "Plafond_dépense_militaire_France"
     ]
    },
    {
     "title": "Créanciers et Venise",
     "ids": [
      "Décote_créanciers",
      "Année_début_rachat_Venise"
     ]
    }
   ]
  }
 ],
 "events": [
  {
   "label": "Première suspension de paiements de l’Espagne",
   "k": "Principal.Suspension_Espagne",
   "mode": "first",
   "thr": 0.5,
   "year": true,
   "none": "aucune"
  },
  {
   "label": "Première suspension de paiements de la France",
   "k": "Principal.Suspension_France",
   "mode": "first",
   "thr": 0.5,
   "year": true,
   "none": "aucune"
  },
  {
   "label": "Mutinerie de plus d’un quart de l’armée espagnole",
   "k": "Principal.Part_en_mutinerie_Espagne",
   "mode": "first",
   "thr": 0.25,
   "year": true,
   "none": "aucune"
  },
  {
   "label": "Mutinerie de plus d’un quart de l’armée française",
   "k": "Principal.Part_en_mutinerie_France",
   "mode": "first",
   "thr": 0.25,
   "year": true,
   "none": "aucune"
  },
  {
   "label": "Dette totale maximale",
   "k": "Principal.Dette_totale",
   "mode": "max",
   "dig": 1,
   "unit": "M de ducats"
  },
  {
   "label": "Fonds propres de Lyon-Anvers en 1600",
   "k": "Principal.Capital_Lyon_Anvers",
   "mode": "last",
   "dig": 1,
   "unit": "M de ducats"
  },
  {
   "label": "Fonds propres de Gênes en 1600",
   "k": "Principal.Capital_Gênes",
   "mode": "last",
   "dig": 1,
   "unit": "M de ducats"
  },
  {
   "label": "Fonds propres d’Amsterdam en 1600",
   "k": "Principal.Capital_Amsterdam",
   "mode": "last",
   "dig": 1,
   "unit": "M de ducats"
  },
  {
   "label": "Indice du commerce européen en 1600",
   "k": "Principal.Commerce",
   "mode": "last",
   "dig": 0
  }
 ],
 "home": {
  "title": "Guerres d'Italie (1494-1559) : richesse, géographie et finance",
  "paras": [
   "Modèle de croissance et de crise de l'Europe de la Renaissance. Deux souverains territoriaux (Espagne, France) entretiennent des armées qui coûtent 100 000 à 120 000 ducats par mois. Leurs recettes fiscales butent sur le plafond physique de l'impôt direct : l'écart est financé par des banquiers (axe Lyon-Anvers, Gênes, Amsterdam) à des taux qui montent avec l'endettement. Quand les intérêts absorbent trop de recettes, le souverain suspend ses paiements (1557) : la dette flottante est convertie en rentes avec décote, les créanciers perdent, le crédit se gèle. Les Génois, dont le crédit repose sur la compensation (clearing) et non sur l'or, sortent gagnants : c'est « Le siècle des Génois »."
  ],
  "hint": "(1) baisser la part compensée (clearing) et regarder Gênes ; (2) couper le blocus génois ; (3) augmenter les armées de l’Espagne ; (4) donner plus d’argent américain ; (5) augmenter la décote.",
  "source": "Sources : « The Renaissance Wealth Paradox » et « Gold, Blood and Credit ». Calibrage approximatif : la note de chaque levier reprend le commentaire de la variable dans le modèle. Simulation de 1494 à 1600, pas de 3 mois."
 },
 "limits": [
  "Le modèle est un modèle de maquette : plusieurs paramètres sont des hypothèses sans source (marquées « hypothèse » à côté du levier).",
  "Les dates de suspension de paiements et de mutinerie sont des résultats du modèle, pas des données : à confronter à l’historiographie avant toute citation.",
  "Ce simulateur reproduit le calcul du modèle Stella (version 47, cohérence) ; sa fidélité est vérifiée contre un second calcul indépendant, pas contre l’exécution dans Stella."
 ]
};
