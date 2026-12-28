const CFG={
 "title": "SimPacTrans 2006-2027",
 "subtitle": "Simulateur du modèle agriculture, biocarburants, élevage et CO2",
 "auto": false,
 "si": true,
 "maxabs": 10000000000000.0,
 "controls": [
  {
   "id": "Prime_Protéagineux_ha",
   "key": "Principal.Prime_Protéagineux_ha",
   "label": "Prime complémentaire pour les protéagineux",
   "min": 0.0,
   "max": 100.0,
   "step": 1.0,
   "dig": 0,
   "def": 55.0,
   "unit": "par ha",
   "note": "Prime complémentaire pour les protéagineux."
  },
  {
   "id": "Prix_d'intervention_T_Céréales",
   "key": "Principal.Prix_d'intervention_T_Céréales",
   "label": "Prix d’intervention des céréales",
   "min": 0.0,
   "max": 200.0,
   "step": 1.0,
   "dig": 0,
   "def": 102.0,
   "unit": "par tonne",
   "note": "Prix que paye l’Europe aux organismes stockeurs lorsqu’ils ne trouvent pas mieux sur le marché."
  },
  {
   "id": "Quota_Sucre",
   "key": "Principal.Quota_Sucre",
   "label": "Quota de sucre",
   "min": 0.0,
   "max": 5000000.0,
   "step": 10000.0,
   "dig": 0,
   "def": 3136000.0,
   "unit": "tonnes",
   "note": "Quota de 2006 (tonnes)."
  },
  {
   "id": "Taux_jachère_min",
   "key": "Principal.Taux_jachère_min",
   "label": "Taux de jachère minimal",
   "min": 0.0,
   "max": 0.12,
   "step": 0.01,
   "dig": 2,
   "def": 0.09,
   "note": "Part minimale de la surface de grandes cultures laissée en jachère."
  },
  {
   "id": "SAU_Max",
   "key": "Principal.SAU_Max",
   "label": "Surface agricole utile (SAU) maximale",
   "min": 30.0,
   "max": 50.0,
   "step": 0.1,
   "dig": 1,
   "def": 34.5,
   "unit": "millions d’ha",
   "note": "La SAU est la surface agricole utile. Valeur par défaut : 34,5 millions d’hectares."
  },
  {
   "id": "Charges_fixes_jachère",
   "key": "Principal.Charges_fixes_jachère",
   "label": "Charges fixes des jachères",
   "min": 0.0,
   "max": 300.0,
   "step": 1.0,
   "dig": 0,
   "def": 200.0,
   "unit": "par ha",
   "note": "Charges en EUR à l'ha des terres en jachères. On suppose ici que les charges fixes sont généralement prises en compte dans les calculs analytiques."
  },
  {
   "id": "Culture_sans_labours",
   "key": "Principal.Culture_sans_labours",
   "label": "Culture sans labours",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "type": "toggle",
   "def": 0.0,
   "note": "Si elle est prise en compte (valeur 1), le temps de traction diminue."
  },
  {
   "id": "Prix_Semances_Betteraves",
   "key": "Principal.Prix_Semances_Betteraves",
   "label": "Prix des semences de betteraves",
   "min": 0.0,
   "max": 500.0,
   "step": 10.0,
   "dig": 0,
   "def": 281.6,
   "unit": "par ha",
   "note": "Prix des semences, par hectare (le modèle l’exprime en dollars)."
  },
  {
   "id": "Prix_Semances_cop",
   "key": "Principal.Prix_Semances_cop",
   "label": "Prix des semences de céréales et protéagineux",
   "min": 0.0,
   "max": 100.0,
   "step": 10.0,
   "dig": 0,
   "def": 43.7,
   "unit": "par ha",
   "note": "Prix des semences des céréales, oléagineux et protéagineux, par hectare."
  },
  {
   "id": "Coef_Infl_Terres_arables",
   "key": "Principal.Coef_Infl_Terres_arables",
   "label": "Influence du revenu prévu sur la part de terres arables",
   "min": 0.0,
   "max": 2.0,
   "step": 0.1,
   "dig": 1,
   "def": 0.0,
   "note": "Coefficient pour prendre en compte (ou non) l’influence du revenu net prévu sur la part de la SAU en terres arables. Le modèle y est très sensible."
  },
  {
   "id": "Durée_adaptation",
   "key": "Principal.Durée_adaptation",
   "label": "Durée d’adaptation (comportements agricoles)",
   "min": 0.0,
   "max": 10.0,
   "step": 0.1,
   "dig": 1,
   "def": 4.0,
   "unit": "ans",
   "note": "Durée d’adaptation des comportements : paramètre de la page « tables graphiques » du modèle."
  },
  {
   "id": "Prix_initial_Betteravevs",
   "key": "Principal.Prix_initial_Betteravevs",
   "label": "Prix initial de la betterave",
   "min": 0.0,
   "max": 100.0,
   "step": 1.0,
   "dig": 0,
   "def": 20.0,
   "unit": "€ par tonne",
   "note": "Euros à la tonne"
  },
  {
   "id": "Prix_initial_Céréales",
   "key": "Principal.Prix_initial_Céréales",
   "label": "Prix initial des céréales",
   "min": 0.0,
   "max": 300.0,
   "step": 1.0,
   "dig": 0,
   "def": 122.0,
   "unit": "€ par tonne",
   "note": "Euros à la tonne"
  },
  {
   "id": "Prix_initial_Oléo",
   "key": "Principal.Prix_initial_Oléo",
   "label": "Prix initial des oléagineux",
   "min": 0.0,
   "max": 500.0,
   "step": 1.0,
   "dig": 0,
   "def": 250.0,
   "unit": "€ par tonne",
   "note": "Euros à la tonne"
  },
  {
   "id": "Option_influence_des_coûts_sur_les_prix_des_GC",
   "key": "Principal.Option_influence_des_coûts_sur_les_prix_des_GC",
   "label": "Influence des coûts sur les prix des grandes cultures",
   "min": 0.0,
   "max": 1.0,
   "step": 0.01,
   "dig": 2,
   "def": 0.5,
   "note": "Entre 0 et 1 : poids des coûts dans la formation des prix des produits des grandes cultures (nombre sans dimension)."
  },
  {
   "id": "Prix_relatif_des_intrants_indus_vs_produits_fourragers",
   "key": "Principal.Prix_relatif_des_intrants_indus_vs_produits_fourragers",
   "label": "Prix relatif des intrants industriels",
   "min": 0.5,
   "max": 1.5,
   "step": 0.01,
   "dig": 2,
   "def": 0.98,
   "note": "Rapport entre le coût des intrants industriels et celui des intrants naturels (nombre sans dimension)."
  },
  {
   "id": "Influence_prix_baril",
   "key": "Principal.Influence_prix_baril",
   "label": "Sensibilité des prix agricoles au prix du baril",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "type": "toggle",
   "def": 1.0,
   "note": "Teste l’hypothèse d’une sensibilité directe du prix des matières premières agricoles à la variation du prix du baril de pétrole."
  },
  {
   "id": "Prise_en_compte_élasticité_prix_carburants",
   "key": "Principal.Prise_en_compte_élasticité_prix_carburants",
   "label": "Élasticité de la demande de carburants au prix",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "type": "toggle",
   "def": 1.0,
   "note": "Interrupteur du modèle : prise en compte (1) ou non (0) de l’élasticité-prix de la demande de carburants."
  },
  {
   "id": "Utilisation_Ester_Agricole",
   "key": "Principal.Utilisation_Ester_Agricole",
   "label": "Ester agricole à la place du gazole normal",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "type": "toggle",
   "def": 0.0,
   "note": "0 : gazole normal ; 1 : ester."
  },
  {
   "id": "Agro_carbu_:_pression_od_sur_prix_globaux",
   "key": "Principal.Agro_carbu_:_pression_od_sur_prix_globaux",
   "label": "Pression de la demande énergétique sur les prix agricoles",
   "min": 0.0,
   "max": 3.0,
   "step": 0.1,
   "dig": 1,
   "def": 1.0,
   "note": "Coefficient pour tester l’influence de la pression de la demande de produits énergétiques sur les prix agricoles."
  },
  {
   "id": "Multiplicateur_Elevage",
   "key": "Principal.Multiplicateur_Elevage",
   "label": "Sensibilité des éleveurs à la variation des revenus",
   "min": 0.0,
   "max": 2.0,
   "step": 0.01,
   "dig": 2,
   "def": 0.2,
   "note": "Coefficient qui règle l’influence de la variation relative des revenus nets sur la répartition entre activités (nombre sans dimension)."
  },
  {
   "id": "Durée_adaptation_2",
   "key": "Principal.Durée_adaptation_2",
   "label": "Durée d’adaptation (élevage)",
   "min": 0.0,
   "max": 10.0,
   "step": 0.1,
   "dig": 1,
   "def": 4.0,
   "unit": "ans",
   "note": "Durée d’adaptation des comportements : paramètre de la page « tables graphiques » du modèle."
  },
  {
   "id": "prix_initial_de_la_viande_Ovine",
   "key": "Principal.prix_initial_de_la_viande_Ovine",
   "label": "Prix initial de la viande ovine",
   "min": 0.0,
   "max": 20.0,
   "step": 0.1,
   "dig": 1,
   "def": 5.0,
   "unit": "€ par kg de carcasse",
   "note": "Prix moyen du kg de carcasse d'agneau EUR"
  },
  {
   "id": "Tendance_marché_OC",
   "key": "Principal.Tendance_marché_OC",
   "label": "Tendance de la consommation ovine et caprine",
   "min": 0.0,
   "max": 0.1,
   "step": 0.005,
   "dig": 3,
   "def": 0.01,
   "unit": "par an",
   "note": "Taux de croissance de la consommation (tendance globale)."
  },
  {
   "id": "Prix_initial_du_porc_au_kg",
   "key": "Principal.Prix_initial_du_porc_au_kg",
   "label": "Prix initial du porc",
   "min": 0.0,
   "max": 3.0,
   "step": 0.01,
   "dig": 2,
   "def": 1.13,
   "unit": "€ par kg",
   "note": "EUR au kg"
  },
  {
   "id": "Tendance_marché_porc",
   "key": "Principal.Tendance_marché_porc",
   "label": "Tendance de la consommation de porc",
   "min": 0.0,
   "max": 0.1,
   "step": 0.001,
   "dig": 3,
   "def": 0.01,
   "unit": "par an",
   "note": "Taux de croissance de la consommation (tendance globale)."
  },
  {
   "id": "Effet_coût_sur_prix_du_porc",
   "key": "Principal.Effet_coût_sur_prix_du_porc",
   "label": "Effet des coûts sur le prix du porc",
   "min": 0.0,
   "max": 1.0,
   "step": 0.1,
   "dig": 1,
   "def": 1.0,
   "note": "Coefficient pour prendre en compte, ou non, en tout ou en partie, l’incidence des coûts sur les prix du porc."
  },
  {
   "id": "Probabilité_des_aléas",
   "key": "Principal.Probabilité_des_aléas",
   "label": "Probabilité d’un aléa climatique",
   "min": 0.0,
   "max": 100.0,
   "step": 1.0,
   "dig": 0,
   "def": 0.0,
   "unit": "% par an",
   "note": "Probabilité en % d’un aléa par an. À 0 (valeur par défaut), le modèle fonctionne sans aléa. Au-delà, les tirages viennent d’une suite pseudo-aléatoire fixe, identique à chaque calcul, et non de celle de Stella."
  },
  {
   "id": "Forme_aléa",
   "key": "Principal.Forme_aléa",
   "label": "Forme des aléas : tirage de Monte-Carlo (sinon loi de Poisson)",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "type": "toggle",
   "def": 0.0,
   "note": "1 : tirage de Monte-Carlo d’une amplitude normale d’écart-type donné ; 0 : loi de Poisson."
  },
  {
   "id": "Ecart_type_amplitude",
   "key": "Principal.Ecart_type_amplitude",
   "label": "Écart-type de l’amplitude (aléa normal)",
   "min": 0.0,
   "max": 0.3,
   "step": 0.01,
   "dig": 2,
   "def": 0.3,
   "note": "Écart-type de l’amplitude des aléas climatiques."
  },
  {
   "id": "Aléa_%",
   "key": "Principal.Aléa_%",
   "label": "Facteur de variance climatique (loi de Poisson)",
   "min": 0.0,
   "max": 5.0,
   "step": 1.0,
   "dig": 0,
   "def": 2.0,
   "note": "Facteur de variance climatique."
  }
 ],
 "tabs": [
  {
   "id": "sols",
   "label": "Sols et grandes cultures",
   "lead": "Surface agricole, terres arables, jachères et cultures : les superficies répondent aux revenus à l’hectare, aux prix et à la politique agricole.",
   "card": "Surface agricole, jachères, revenus à l’hectare.",
   "groups": [
    {
     "title": "Politique agricole",
     "ids": [
      "Prime_Protéagineux_ha",
      "Prix_d'intervention_T_Céréales",
      "Quota_Sucre",
      "Taux_jachère_min"
     ]
    },
    {
     "title": "Sols et semences",
     "ids": [
      "SAU_Max",
      "Charges_fixes_jachère",
      "Culture_sans_labours",
      "Prix_Semances_Betteraves",
      "Prix_Semances_cop",
      "Coef_Infl_Terres_arables",
      "Durée_adaptation"
     ]
    },
    {
     "title": "Prix et coûts",
     "ids": [
      "Prix_initial_Betteravevs",
      "Prix_initial_Céréales",
      "Prix_initial_Oléo",
      "Option_influence_des_coûts_sur_les_prix_des_GC",
      "Prix_relatif_des_intrants_indus_vs_produits_fourragers"
     ]
    }
   ],
   "charts": [
    {
     "title": "Grandes cultures et jachère et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Grandes_cultures_et_jachère",
       "name": "Grandes cultures et jachère"
      },
      {
       "k": "Principal.Prairies_et_fourrages",
       "name": "Prairies et fourrages"
      },
      {
       "k": "Principal.SAU",
       "name": "SAU"
      }
     ]
    },
    {
     "title": "Superficie Betteraves alimentaires et autres",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Superficie_Betteraves_alimentaires",
       "name": "Superficie Betteraves alimentaires"
      },
      {
       "k": "Principal.Superficie_céréales_alimentaires",
       "name": "Superficie céréales alimentaires"
      },
      {
       "k": "Principal.Superficie_Oleoprotéagineux_alimentaires",
       "name": "Superficie Oleoprotéagineux alimentaires"
      }
     ]
    },
    {
     "title": "Millions ha (Grandes cultures et jachère)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Grandes_cultures_et_jachère",
       "name": "Grandes cultures et jachère"
      }
     ]
    },
    {
     "title": "Millions ha (Terres Arables)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Terres_Arables",
       "name": "Terres Arables"
      }
     ]
    },
    {
     "title": "Millions ha (SAU)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.SAU",
       "name": "SAU"
      }
     ]
    },
    {
     "title": "Part des terres arables",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Part_des_terres_arables",
       "name": "Part des terres arables"
      }
     ]
    },
    {
     "title": "Revenu ha Céréales Alim et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Revenu_ha_Céréales_Alim",
       "name": "Revenu ha Céréales Alim"
      },
      {
       "k": "Principal.Revenu_ha_Oleoprot_Alim",
       "name": "Revenu ha Oleoprot Alim"
      },
      {
       "k": "Principal.Revenu_ha_Betterave_Alim",
       "name": "Revenu ha Betterave Alim"
      }
     ]
    },
    {
     "title": "Revenu net par ha",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Revenu_net_par_ha_jachères_obligatoire",
       "name": "Revenu net par ha jachères obligatoire"
      }
     ]
    },
    {
     "title": "Grandes cultures",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Revenu_Net_global_pondéré_GC_par_ha",
       "name": "Revenu Net global pondéré GC par ha"
      }
     ]
    },
    {
     "title": "Part Céréales Alim",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Part_Céréales_Alim",
       "name": "Part Céréales Alim"
      }
     ]
    },
    {
     "title": "Millions de tonnes",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Production_globale_d'oléoprot",
       "name": "Production globale d'oléoprot"
      },
      {
       "k": "Principal.Production_globale_de_betteraves",
       "name": "Production globale de betteraves"
      },
      {
       "k": "Principal.Production_globale_de_céréales",
       "name": "Production globale de céréales"
      }
     ]
    },
    {
     "title": "Rendement Betteraves à l'ha et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Rendement_Betteraves_à_l'ha",
       "name": "Rendement Betteraves à l'ha"
      },
      {
       "k": "Principal.Rendement_Céréales_à_l'ha",
       "name": "Rendement Céréales à l'ha"
      },
      {
       "k": "Principal.Rendement_Oleoprot_à_l'ha",
       "name": "Rendement Oleoprot à l'ha"
      }
     ]
    },
    {
     "title": "Production de céréales Alim et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Production_de_céréales_Alim",
       "name": "Production de céréales Alim"
      },
      {
       "k": "Principal.Production_globale_de_céréales",
       "name": "Production globale de céréales"
      }
     ]
    },
    {
     "title": "Production globale d'oléoprot et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Production_globale_d'oléoprot",
       "name": "Production globale d'oléoprot"
      },
      {
       "k": "Principal.production_Oleoprot_alim",
       "name": "production Oleoprot alim"
      }
     ]
    },
    {
     "title": "Prix Betteraves et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Prix_Betteraves",
       "name": "Prix Betteraves"
      },
      {
       "k": "Principal.Prix_Céréales",
       "name": "Prix Céréales"
      },
      {
       "k": "Principal.Prix_Oléoprot",
       "name": "Prix Oléoprot"
      }
     ]
    },
    {
     "title": "rendement à l'ha",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Rendement_Céréales_à_l'ha",
       "name": "Rendement Céréales à l'ha"
      }
     ]
    },
    {
     "title": "Rendement à ha de la production de betteraves",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Rendement_Betteraves_à_l'ha",
       "name": "Rendement Betteraves à l'ha"
      }
     ]
    },
    {
     "title": "Attractivité théorique Superficie des céréales alim",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Attractivité_théorique_Superficie_des_céréales_alim",
       "name": "Attractivité théorique Superficie des céréales alim"
      }
     ]
    },
    {
     "title": "Var part Céréales",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Var_part_Céréales",
       "name": "Var part Céréales"
      }
     ]
    }
   ],
   "events": [
    0,
    1
   ]
  },
  {
   "id": "carbu",
   "label": "Biocarburants",
   "lead": "Ester (diester) et éthanol : prix, capacités, cultures énergétiques et leur concurrence avec les cultures alimentaires.",
   "card": "Ester, éthanol, cultures énergétiques.",
   "groups": [
    {
     "title": "Carburants",
     "ids": [
      "Influence_prix_baril",
      "Prise_en_compte_élasticité_prix_carburants",
      "Utilisation_Ester_Agricole",
      "Agro_carbu_:_pression_od_sur_prix_globaux"
     ]
    }
   ],
   "charts": [
    {
     "title": "SAU et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.SAU",
       "name": "SAU"
      },
      {
       "k": "Principal.Cultures_énergétiques_totales_souhaitées",
       "name": "Cultures énergétiques totales souhaitées"
      },
      {
       "k": "Principal.Jachères_&_cultures_énergétiques",
       "name": "Jachères & cultures énergétiques"
      }
     ]
    },
    {
     "title": "Millions d'ha",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Jachères_&_cultures_énergétiques",
       "name": "Jachères & cultures énergétiques"
      },
      {
       "k": "Principal.Superficies_alimentaires",
       "name": "Superficies alimentaires"
      }
     ]
    },
    {
     "title": "Part Betteraves Alim et autres",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Part_Betteraves_Alim",
       "name": "Part Betteraves Alim"
      },
      {
       "k": "Principal.Part_Céréales_Alim",
       "name": "Part Céréales Alim"
      },
      {
       "k": "Principal.Part_Oléoprot_Alim",
       "name": "Part Oléoprot Alim"
      },
      {
       "k": "Principal.Part_Jachère_&_énergétiques",
       "name": "Part Jachère & énergétiques"
      }
     ]
    },
    {
     "title": "Cultures Energétiques Betteraves et autres",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Cultures_Energétiques_Betteraves",
       "name": "Cultures Energétiques Betteraves"
      },
      {
       "k": "Principal.Cultures_énergétiques_céréales",
       "name": "Cultures énergétiques céréales"
      },
      {
       "k": "Principal.Cultures_énergétiques_en_Colza",
       "name": "Cultures énergétiques en Colza"
      }
     ]
    },
    {
     "title": "RNE Betteraves énergétiques et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.RNE_Betteraves_énergétiques",
       "name": "RNE Betteraves énergétiques"
      },
      {
       "k": "Principal.RNE_céréales_Energétiques",
       "name": "RNE céréales Energétiques"
      },
      {
       "k": "Principal.RNE_Oleo_Energétiques",
       "name": "RNE Oleo Energétiques"
      }
     ]
    },
    {
     "title": "Prix potentiel bio Diesel et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Prix_potentiel_bio_Diesel",
       "name": "Prix potentiel bio Diesel"
      },
      {
       "k": "Principal.Prix_potentiel_bio_essence",
       "name": "Prix potentiel bio essence"
      },
      {
       "k": "Principal.Prix_essence_Non_bio",
       "name": "Prix essence Non bio"
      },
      {
       "k": "Principal.Prix_gazole_non_bio",
       "name": "Prix gazole non bio"
      }
     ]
    },
    {
     "title": "Superficie Betteraves alimentaires et autres",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Superficie_Betteraves_alimentaires",
       "name": "Superficie Betteraves alimentaires"
      },
      {
       "k": "Principal.Cultures_Energétiques_Betteraves",
       "name": "Cultures Energétiques Betteraves"
      }
     ]
    },
    {
     "title": "Coût net de l'Ethanol C hl et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Coût_net_de_l'Ethanol_C_hl",
       "name": "Coût net de l'Ethanol C hl"
      },
      {
       "k": "Principal.Coût_net_Ester_hl",
       "name": "Coût net Ester hl"
      },
      {
       "k": "Principal.Coût_net_Ethanol_B_hl",
       "name": "Coût net Ethanol B hl"
      }
     ]
    },
    {
     "title": "Grandes cultures et jachère et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Grandes_cultures_et_jachère",
       "name": "Grandes cultures et jachère"
      },
      {
       "k": "Principal.Cultures_énergétiques_totales_souhaitées",
       "name": "Cultures énergétiques totales souhaitées"
      }
     ]
    },
    {
     "title": "Ester Tonnes et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ester_Tonnes",
       "name": "Ester Tonnes"
      },
      {
       "k": "Principal.Ethanol_Tonnes",
       "name": "Ethanol Tonnes"
      }
     ]
    },
    {
     "title": "Ester Tonnes",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ester_Tonnes",
       "name": "Ester Tonnes"
      }
     ]
    },
    {
     "title": "Attractivité Betteraves et autres",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Attractivité_Betteraves",
       "name": "Attractivité Betteraves"
      },
      {
       "k": "Principal.Attractivité_Céréales",
       "name": "Attractivité Céréales"
      },
      {
       "k": "Principal.Attractivité_Jachères_&_Energétiques",
       "name": "Attractivité Jachères & Energétiques"
      },
      {
       "k": "Principal.Attractivité_OleoProt",
       "name": "Attractivité OleoProt"
      }
     ]
    },
    {
     "title": "Superficies alimentaires et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Superficies_alimentaires",
       "name": "Superficies alimentaires"
      },
      {
       "k": "Principal.Jachères_&_cultures_énergétiques",
       "name": "Jachères & cultures énergétiques"
      },
      {
       "k": "Principal.Superficie_totale",
       "name": "Superficie totale"
      }
     ]
    },
    {
     "title": "Rapport OD ha Ener Bett et autres",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Rapport_OD_ha_Ener_Bett",
       "name": "Rapport OD ha Ener Bett"
      },
      {
       "k": "Principal.Rapport_OD_ha_ener_Céré",
       "name": "Rapport OD ha ener Céré"
      },
      {
       "k": "Principal.Rapport_OD_ha_Ener_Colza",
       "name": "Rapport OD ha Ener Colza"
      }
     ]
    },
    {
     "title": "Influence OD prix B et autres",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Influence_OD_prix_B",
       "name": "Influence OD prix B"
      },
      {
       "k": "Principal.Influence_OD_prix_C",
       "name": "Influence OD prix C"
      },
      {
       "k": "Principal.Influence_OD_prix_O",
       "name": "Influence OD prix O"
      }
     ]
    },
    {
     "title": "Production souhaitée Ester tonnes et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Production_souhaitée_Ester_tonnes",
       "name": "Production souhaitée Ester tonnes"
      },
      {
       "k": "Principal.production_potentielle_d'Ester_tonnes",
       "name": "production potentielle d'Ester tonnes"
      }
     ]
    },
    {
     "title": "Capacité production Ester et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Capacité_production_Ester",
       "name": "Capacité production Ester"
      },
      {
       "k": "Principal.Ester_Tonnes",
       "name": "Ester Tonnes"
      },
      {
       "k": "Principal.production_potentielle_d'Ester_tonnes",
       "name": "production potentielle d'Ester tonnes"
      },
      {
       "k": "Principal.Production_souhaitée_Ester_tonnes",
       "name": "Production souhaitée Ester tonnes"
      }
     ]
    },
    {
     "title": "Cultures énergétiques en Colza",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Cultures_énergétiques_en_Colza",
       "name": "Cultures énergétiques en Colza"
      }
     ]
    },
    {
     "title": "Ethanol Tonnes et autres (Ethanol Tonnes, Production souhaitée Ethanol Tonnes)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ethanol_Tonnes",
       "name": "Ethanol Tonnes"
      },
      {
       "k": "Principal.Production_souhaitée_Ethanol_Tonnes",
       "name": "Production souhaitée Ethanol Tonnes"
      },
      {
       "k": "Principal.Capacité_production_Ethanol",
       "name": "Capacité production Ethanol"
      }
     ]
    },
    {
     "title": "Matières premières Ester et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Matières_premières_Ester",
       "name": "Matières premières Ester"
      },
      {
       "k": "Principal.In_prod_ester",
       "name": "In prod ester"
      }
     ]
    },
    {
     "title": "Prix gazole non bio et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Prix_gazole_non_bio",
       "name": "Prix gazole non bio"
      },
      {
       "k": "Principal.Prix_potentiel_bio_Diesel",
       "name": "Prix potentiel bio Diesel"
      },
      {
       "k": "Principal.Coût_Ester_fiscalisé",
       "name": "Coût Ester fiscalisé"
      }
     ]
    },
    {
     "title": "Demande effective Gazole et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Demande_effective_Gazole",
       "name": "Demande effective Gazole"
      },
      {
       "k": "Principal.Ester_Tonnes",
       "name": "Ester Tonnes"
      }
     ]
    },
    {
     "title": "Ethanol Tonnes et autres (Ethanol Tonnes, Demande effective Essence)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ethanol_Tonnes",
       "name": "Ethanol Tonnes"
      },
      {
       "k": "Principal.Demande_effective_Essence",
       "name": "Demande effective Essence"
      }
     ]
    },
    {
     "title": "Cultures énergétiques totales souhaitées",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Cultures_énergétiques_totales_souhaitées",
       "name": "Cultures énergétiques totales souhaitées"
      }
     ]
    },
    {
     "title": "Cultures énergétiques totales souhaitées et autres",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Cultures_énergétiques_totales_souhaitées",
       "name": "Cultures énergétiques totales souhaitées"
      },
      {
       "k": "Principal.Superficie_totale",
       "name": "Superficie totale"
      },
      {
       "k": "Principal.Superficie_céréales_alimentaires",
       "name": "Superficie céréales alimentaires"
      }
     ]
    },
    {
     "title": "Revenus nets à l'ha",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.RNE_Betteraves_énergétiques",
       "name": "RNE Betteraves énergétiques"
      },
      {
       "k": "Principal.RNE_céréales_Energétiques",
       "name": "RNE céréales Energétiques"
      },
      {
       "k": "Principal.RNE_Oleo_Energétiques",
       "name": "RNE Oleo Energétiques"
      },
      {
       "k": "Principal.RNEA_Jachères_&_Ener",
       "name": "RNEA Jachères & Ener"
      }
     ]
    },
    {
     "title": "Attractivité des cultures énergétiques",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Attractivité_théorique_Jachères_et_cultures_énergétiques",
       "name": "Attractivité théorique Jachères et cultures énergétiques"
      },
      {
       "k": "Principal.Attractivité_Jachères_&_Energétiques",
       "name": "Attractivité Jachères & Energétiques"
      }
     ]
    },
    {
     "title": "Taux de mélange Max Gazole et autres",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Taux_de_mélange_Max_Gazole",
       "name": "Taux de mélange Max Gazole"
      },
      {
       "k": "Principal.Taux_mélange_Gazole",
       "name": "Taux mélange Gazole"
      }
     ]
    },
    {
     "title": "Ethanol (T)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ethanol_Tonnes",
       "name": "Ethanol Tonnes"
      }
     ]
    },
    {
     "title": "Marché max Ester",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Marché_max_Ester",
       "name": "Marché max Ester"
      }
     ]
    },
    {
     "title": "Marché Max Ethanol",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Marché_Max_Ethanol",
       "name": "Marché Max Ethanol"
      }
     ]
    },
    {
     "title": "Prix potentiel bio essence",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Prix_potentiel_bio_essence",
       "name": "Prix potentiel bio essence"
      }
     ]
    },
    {
     "title": "Prix potentiel bio Diesel",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Prix_potentiel_bio_Diesel",
       "name": "Prix potentiel bio Diesel"
      }
     ]
    },
    {
     "title": "Attractivité théorique Jachères et cultures énergétiques",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Attractivité_théorique_Jachères_et_cultures_énergétiques",
       "name": "Attractivité théorique Jachères et cultures énergétiques"
      }
     ]
    }
   ],
   "events": [
    2,
    3,
    4
   ]
  },
  {
   "id": "elevage",
   "label": "Élevage",
   "lead": "Bovins, porcs, ovins et caprins : cheptels, revenus nets et attractivité relative des productions.",
   "card": "Cheptels, revenus, attractivité.",
   "groups": [
    {
     "title": "Comportements et prix",
     "ids": [
      "Multiplicateur_Elevage",
      "Durée_adaptation_2",
      "prix_initial_de_la_viande_Ovine",
      "Tendance_marché_OC",
      "Prix_initial_du_porc_au_kg",
      "Tendance_marché_porc",
      "Effet_coût_sur_prix_du_porc"
     ]
    }
   ],
   "charts": [
    {
     "title": "Unités de gros bovins (UGB)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.UGB",
       "name": "UGB"
      }
     ]
    },
    {
     "title": "Revenus Bovins et coûts",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Revenu_net_Bovins",
       "name": "Revenu net Bovins"
      },
      {
       "k": "Principal.Coût_annuel_total_des_bovins",
       "name": "Coût annuel total des bovins"
      },
      {
       "k": "Principal.Recettes_Elevage_Bovin_totales",
       "name": "Recettes Elevage Bovin totales"
      }
     ]
    },
    {
     "title": "Elevage porcin compte de résultat",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Recettes_Porc",
       "name": "Recettes Porc"
      },
      {
       "k": "Principal.Coût_NPA_Porcins",
       "name": "Coût NPA Porcins"
      },
      {
       "k": "Principal.RNEA_Porcins",
       "name": "RNEA Porcins"
      },
      {
       "k": "Principal.autres_coûts_Porcins",
       "name": "autres coûts Porcins"
      }
     ]
    },
    {
     "title": "Ovins Caprins Lait et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ovins_Caprins_Lait",
       "name": "Ovins Caprins Lait"
      },
      {
       "k": "Principal.Ovins_Viande",
       "name": "Ovins Viande"
      }
     ]
    },
    {
     "title": "Recette lait OC et autres",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Recette_lait_OC",
       "name": "Recette lait OC"
      },
      {
       "k": "Principal.Recettes_vente_OC",
       "name": "Recettes vente OC"
      },
      {
       "k": "Principal.Recette_Totale_Ovins_Caprins",
       "name": "Recette Totale Ovins Caprins"
      },
      {
       "k": "Principal.Charges_OC",
       "name": "Charges OC"
      },
      {
       "k": "Principal.RNEA_Ovins_Caprins",
       "name": "RNEA Ovins Caprins"
      }
     ]
    },
    {
     "title": "Production de lait de brebis et de chèvres (en Hl)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Production_de_lait_Brebis_et_chèvres",
       "name": "Production de lait Brebis et chèvres"
      }
     ]
    },
    {
     "title": "Recettes de l'élevage Ovin et Caprin en EUR",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Recette_Totale_Ovins_Caprins",
       "name": "Recette Totale Ovins Caprins"
      },
      {
       "k": "Principal.Recette_lait_OC",
       "name": "Recette lait OC"
      },
      {
       "k": "Principal.Recettes_vente_OC",
       "name": "Recettes vente OC"
      }
     ]
    },
    {
     "title": "VACHES",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Vaches",
       "name": "Vaches"
      }
     ]
    },
    {
     "title": "Têtes",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Abattage_Porcs",
       "name": "Abattage Porcs"
      }
     ]
    },
    {
     "title": "Laitières",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Laitières",
       "name": "Laitières"
      }
     ]
    },
    {
     "title": "Prix du lait",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Prix_du_Lait",
       "name": "Prix du Lait"
      }
     ]
    },
    {
     "title": "Ovins Viande",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ovins_Viande",
       "name": "Ovins Viande"
      }
     ]
    },
    {
     "title": "Ovins Caprins Lait",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ovins_Caprins_Lait",
       "name": "Ovins Caprins Lait"
      }
     ]
    },
    {
     "title": "Taux de revenu Net de l'élevage des Bovins (ensemble)",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Taux_RNEA_Bovins",
       "name": "Taux RNEA Bovins"
      }
     ]
    },
    {
     "title": "Cheptel (quelques données de base) Têtes",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Ovins_Caprins_Lait",
       "name": "Ovins Caprins Lait"
      },
      {
       "k": "Principal.Ovins_Viande",
       "name": "Ovins Viande"
      },
      {
       "k": "Principal.Porcs",
       "name": "Porcs"
      },
      {
       "k": "Principal.Laitières",
       "name": "Laitières"
      },
      {
       "k": "Principal.Nourricières_et_autres",
       "name": "Nourricières et autres"
      }
     ]
    },
    {
     "title": "Attractivité (variation)",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Vart_attract_OC",
       "name": "Vart attract OC"
      },
      {
       "k": "Principal.Var_Attract_Bovins",
       "name": "Var Attract Bovins"
      },
      {
       "k": "Principal.Var_attract_Porcs",
       "name": "Var attract Porcs"
      }
     ]
    },
    {
     "title": "Revenus net de l'élevage",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.RNEA_Ovins_Caprins",
       "name": "RNEA Ovins Caprins"
      },
      {
       "k": "Principal.RNEA_Porcins",
       "name": "RNEA Porcins"
      },
      {
       "k": "Principal.RNEA_élevage",
       "name": "RNEA élevage"
      },
      {
       "k": "Principal.Revenu_net_Bovins",
       "name": "Revenu net Bovins"
      }
     ]
    },
    {
     "title": "Taux",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Taux_de_départ",
       "name": "Taux de départ"
      }
     ]
    },
    {
     "title": "HL",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Production_de_lait",
       "name": "Production de lait"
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
   "id": "aleas",
   "label": "Aléas climatiques",
   "lead": "Par défaut le modèle fonctionne sans aléa. Augmentez la probabilité pour introduire des aléas climatiques et observez leur effet sur les surfaces, les rendements et les revenus.",
   "card": "Probabilité et amplitude des aléas.",
   "groups": [
    {
     "title": "Aléas",
     "ids": [
      "Probabilité_des_aléas",
      "Forme_aléa",
      "Ecart_type_amplitude",
      "Aléa_%"
     ]
    }
   ],
   "charts": [
    {
     "title": "Aléa climatique",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Aléa_climatique",
       "name": "Aléa climatique"
      }
     ]
    },
    {
     "title": "Surface agricole utile (SAU)",
     "unit": "millions d’ha",
     "dig": 1,
     "series": [
      {
       "k": "Principal.SAU",
       "name": "SAU"
      }
     ]
    },
    {
     "title": "Rendements à l’hectare",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Rendement_Céréales_à_l'ha",
       "name": "Rendement Céréales à l'ha"
      },
      {
       "k": "Principal.Rendement_Betteraves_à_l'ha",
       "name": "Rendement Betteraves à l'ha"
      },
      {
       "k": "Principal.Rendement_Oleoprot_à_l'ha",
       "name": "Rendement Oleoprot à l'ha"
      }
     ]
    },
    {
     "title": "Revenu net global pondéré des grandes cultures, par ha",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Revenu_Net_global_pondéré_GC_par_ha",
       "name": "Revenu Net global pondéré GC par ha"
      }
     ]
    }
   ]
  },
  {
   "id": "co2",
   "label": "Émissions de CO2",
   "lead": "Émissions des carburants, de l’élevage, des engrais, des transports et de la traction ; économies permises par les biocarburants.",
   "card": "Carburants, élevage, engrais, transports.",
   "charts": [
    {
     "title": "Tonnes de Co2 pour la demande de carburant donnée",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Co2_Super_et_Ethanol",
       "name": "Co2 Super et Ethanol"
      },
      {
       "k": "Principal.Co2_Gazole_et_Ester",
       "name": "Co2 Gazole et Ester"
      },
      {
       "k": "Principal.Co2_TOTAL_carburants",
       "name": "Co2 TOTAL carburants"
      }
     ]
    },
    {
     "title": "Millions de tonnes de CO2 économisées grace aux bio-carburants.",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Economie_de_co2_carburants",
       "name": "Economie de co2 carburants"
      }
     ]
    },
    {
     "title": "Emissions du bétail en tonnes de c2",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Emissions_Ovins_Caprins",
       "name": "Emissions Ovins Caprins"
      },
      {
       "k": "Principal.Emissions_Co2_Porcins",
       "name": "Emissions Co2 Porcins"
      }
     ]
    },
    {
     "title": "Millions de tonnes (Besoin d'engrais)",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Besoin_d'engrais",
       "name": "Besoin d'engrais"
      }
     ]
    },
    {
     "title": "Millions de tonnes de CO2",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Emission_CO2_pour_la_fabrication_d'engrais",
       "name": "Emission CO2 pour la fabrication d'engrais"
      },
      {
       "k": "Principal.Emission_CO2_Traction_Grandes_cultures",
       "name": "Emission CO2 Traction Grandes cultures"
      }
     ]
    },
    {
     "title": "Millions de tonnes de co2 (Emissions Co2 ramasse lait, Emissions Co2 Transport Betteraves)",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Emissions_Co2_ramasse_lait",
       "name": "Emissions Co2 ramasse lait"
      },
      {
       "k": "Principal.Emissions_Co2_Transport_Betteraves",
       "name": "Emissions Co2 Transport Betteraves"
      },
      {
       "k": "Principal.Emissions_Co2_transport_Oléoprot",
       "name": "Emissions Co2 transport Oléoprot"
      },
      {
       "k": "Principal.Emissions_de_CO2_transport_céréales",
       "name": "Emissions de CO2 transport céréales"
      },
      {
       "k": "Principal.Emissions_de_co2_Transport_engrais",
       "name": "Emissions de co2 Transport engrais"
      }
     ]
    },
    {
     "title": "Millions de tonnes de co2 (Emissions CO2 transport Animaux)",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Emissions_CO2_transport_Animaux",
       "name": "Emissions CO2 transport Animaux"
      }
     ]
    },
    {
     "title": "Millions de tonnes de co2 (Emission CO2 maritime)",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Emission_CO2_maritime",
       "name": "Emission CO2 maritime"
      }
     ]
    },
    {
     "title": "Millions de tonnes de Co2",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Emissions_Co2_totales_SimPacTrans",
       "name": "Emissions Co2 totales SimPacTrans"
      },
      {
       "k": "Principal.pt_Emissions_Co2_France_SimPacTrans_&_Carburants",
       "name": "pt Emissions Co2 France SimPacTrans & Carburants"
      },
      {
       "k": "Principal.Co2_TOTAL_carburants",
       "name": "Co2 TOTAL carburants"
      }
     ]
    },
    {
     "title": "pt Millions de tonnes de C02 (Emissions Co2 totales SimPacTrans)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Emissions_Co2_totales_SimPacTrans",
       "name": "Emissions Co2 totales SimPacTrans"
      }
     ]
    },
    {
     "title": "pt Millions de tonnes de C02 (Co2 TOTAL carburants)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Co2_TOTAL_carburants",
       "name": "Co2 TOTAL carburants"
      }
     ]
    },
    {
     "title": "Ratio Emissions Transport sur total Simpactrans en %",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Ratio_EmissionsCO2_Transport_Simpactrans",
       "name": "Ratio EmissionsCO2 Transport Simpactrans"
      }
     ]
    },
    {
     "title": "Emissions totales SimPactrans et Carburants en millions de tonnes de Co2",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.pt_Emissions_Co2_France_SimPacTrans_&_Carburants",
       "name": "pt Emissions Co2 France SimPacTrans & Carburants"
      }
     ]
    },
    {
     "title": "Millions de tonnes km routières en France",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Transport_total_routier_tkm",
       "name": "Transport total routier tkm"
      }
     ]
    },
    {
     "title": "Incidence de la variation d'usage des sols (ratio)",
     "unit": "",
     "dig": 3,
     "series": [
      {
       "k": "Principal.Incidence_stockage_CO2",
       "name": "Incidence stockage CO2"
      }
     ]
    },
    {
     "title": "Millions de tonnes (Nourritures pour animaux, Tourteaux importés)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Nourritures_pour_animaux",
       "name": "Nourritures pour animaux"
      },
      {
       "k": "Principal.Tourteaux_importés",
       "name": "Tourteaux importés"
      }
     ]
    },
    {
     "title": "Millions de tonnes.km (Transport maritime total)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Transport_maritime_total",
       "name": "Transport maritime total"
      }
     ]
    },
    {
     "title": "Millions tonnes",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Tourteaux_importés",
       "name": "Tourteaux importés"
      }
     ]
    },
    {
     "title": "Millions de tonnes   (Simpactrans plus incidence usage Agro-carburants)",
     "unit": "",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Emissions_CO2_liées_à_SimPacTrans",
       "name": "Emissions CO2 liées à SimPacTrans"
      }
     ]
    },
    {
     "title": "Millions de tonnes.km (Transport intérieur routier d'engrais, Transport intérieur routier de céréales)",
     "unit": "",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Transport_intérieur_routier_d'engrais",
       "name": "Transport intérieur routier d'engrais"
      },
      {
       "k": "Principal.Transport_intérieur_routier_de_céréales",
       "name": "Transport intérieur routier de céréales"
      },
      {
       "k": "Principal.Transport_intérieur_routier_d'oléoprot",
       "name": "Transport intérieur routier d'oléoprot"
      }
     ]
    }
   ],
   "events": [
    9,
    10
   ]
  }
 ],
 "events": [
  {
   "label": "Surface agricole utile en 2027",
   "k": "Principal.SAU",
   "mode": "last",
   "dig": 1,
   "unit": "millions d’ha"
  },
  {
   "label": "Grandes cultures et jachère en 2027",
   "k": "Principal.Grandes_cultures_et_jachère",
   "mode": "last",
   "dig": 1,
   "unit": "millions d’ha"
  },
  {
   "label": "Cultures énergétiques souhaitées en 2027",
   "k": "Principal.Cultures_énergétiques_totales_souhaitées",
   "mode": "last",
   "dig": 2
  },
  {
   "label": "Production d’ester en 2027",
   "k": "Principal.Ester_Tonnes",
   "mode": "last",
   "dig": 0,
   "unit": "tonnes"
  },
  {
   "label": "Production d’éthanol en 2027",
   "k": "Principal.Ethanol_Tonnes",
   "mode": "last",
   "dig": 0,
   "unit": "tonnes"
  },
  {
   "label": "Cheptel bovin en 2027",
   "k": "Principal.UGB",
   "mode": "last",
   "dig": 0,
   "unit": "unités de gros bovins"
  },
  {
   "label": "Vaches laitières en 2027",
   "k": "Principal.Laitières",
   "mode": "last",
   "dig": 0,
   "unit": "têtes"
  },
  {
   "label": "Porcs en 2027",
   "k": "Principal.Porcs",
   "mode": "last",
   "dig": 0,
   "unit": "têtes"
  },
  {
   "label": "Ovins viande en 2027",
   "k": "Principal.Ovins_Viande",
   "mode": "last",
   "dig": 0,
   "unit": "têtes"
  },
  {
   "label": "Émissions totales de CO2 en 2027",
   "k": "Principal.Emissions_Co2_totales_SimPacTrans",
   "mode": "last",
   "dig": 2,
   "unit": "millions de tonnes"
  },
  {
   "label": "CO2 économisé par les biocarburants en 2027",
   "k": "Principal.Economie_de_co2_carburants",
   "mode": "last",
   "dig": 2,
   "unit": "millions de tonnes"
  }
 ],
 "home": {
  "title": "SimPacTrans : agriculture, biocarburants, élevage et émissions de CO2, 2006-2027",
  "paras": [
   "Ce simulateur reproduit le modèle de dynamique des systèmes « Simpactrans scénarisé » : l’usage des sols et les grandes cultures, les biocarburants (ester et éthanol), l’élevage (bovins, porcs, ovins et caprins) et les émissions de CO2 qui en résultent. La simulation va de 2006 à 2027, au pas d’un jour (1/360 d’année).",
   "Le calcul prend quelques secondes : modifiez vos leviers dans un onglet, puis cliquez sur « Calculer ». Le trait plein est votre scénario ; le pointillé, le scénario de référence."
  ],
  "hint": "(1) activer l’ester agricole dans l’onglet Biocarburants ; (2) augmenter la prime aux protéagineux ; (3) abaisser la surface agricole utile maximale ; (4) introduire des aléas climatiques (probabilité de 30 % par an) ; (5) désactiver la sensibilité des prix agricoles au prix du baril.",
  "source": "Simulation de 2006 à 2027. Dans les graphiques, les valeurs sont dans les unités du modèle ; les graduations utilisent k (millier), M (million) et Md (milliard)."
 },
 "limits": [
  "Pour que le modèle tourne, ce simulateur suppose qu’une division par zéro vaut 0 (le calcul initial divise les recettes porcines nulles). Je n’ai pas vérifié que Stella fait de même.",
  "Les aléas climatiques utilisent une suite pseudo-aléatoire fixe, la même à chaque calcul : les années d’aléa ne sont pas celles que Stella tirerait. Sans aléa (réglage par défaut), cela ne joue pas.",
  "Les tables graphiques de comportements (pages 2 et 3 de votre interface) ne sont pas reproduites : leur courbe par défaut est utilisée.",
  "Ce simulateur reproduit le calcul du modèle Stella ; sa fidélité est vérifiée contre un second calcul indépendant, pas contre l’exécution dans Stella."
 ]
};
