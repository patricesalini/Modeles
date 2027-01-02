const CFG={
 "title": "Retraites 2025-2060",
 "subtitle": "Simulateur du modèle de population, d’emploi et de retraites",
 "auto": true,
 "controls": [
  {
   "id": "Age_Légal_de_Départ_à_la_retraite",
   "key": "Principal.Age_Légal_de_Départ_à_la_retraite",
   "label": "Âge légal de départ à la retraite",
   "min": 50,
   "max": 80,
   "step": 1,
   "dig": 0,
   "def": 64.0,
   "unit": "ans",
   "note": "Le modèle mesure l’effet de la réforme par l’écart à l’âge légal de 2025 : ce qui change les taux d’activité des plus de 55 ans, sauf si vous les fixez vous-même (onglet Activité)."
  },
  {
   "id": "Durée_cotisation",
   "key": "Principal.Durée_cotisation",
   "label": "Durée de cotisation requise",
   "min": 35,
   "max": 50,
   "step": 1,
   "dig": 0,
   "def": 43.0,
   "unit": "ans",
   "note": "Compte pour moitié dans l’indice de réforme (effet de l’âge + 0,5 × effet de la durée)."
  },
  {
   "id": "Tx_cotisation_Retraites",
   "key": "Principal.Tx_cotisation_Retraites",
   "label": "Taux de cotisation retraites",
   "min": 20,
   "max": 35,
   "step": 0.1,
   "dig": 1,
   "def": 27.18,
   "unit": "%",
   "mul": 0.01,
   "note": "Taux ajusté dans le modèle pour retrouver le solde de 2025. Le Conseil d’orientation des retraites (COR) retient 28,8 % sur les revenus bruts ; le modèle l’applique aux salaires et à l’excédent brut d’exploitation (EBE) des ménages."
  },
  {
   "id": "Tx_de_croissance_Pouvoir_achat_retraites",
   "key": "Principal.Tx_de_croissance_Pouvoir_achat_retraites",
   "label": "Croissance annuelle du pouvoir d’achat des retraites",
   "min": -5,
   "max": 3,
   "step": 0.1,
   "dig": 1,
   "def": 0.5,
   "unit": "% par an",
   "mul": 0.01,
   "note": "Évolution annuelle de la pension moyenne en euros constants."
  },
  {
   "id": "Tx_Taxe_Add_EBE",
   "key": "Principal.Tx_Taxe_Add_EBE",
   "label": "Taxe additionnelle sur l’assiette hors travail",
   "min": 0,
   "max": 10,
   "step": 0.5,
   "dig": 1,
   "def": 0.0,
   "unit": "%",
   "mul": 0.01,
   "note": "Taxe = taux × PIB × (1 − part des salaires et de l’EBE des ménages dans le PIB) : une taxe sur les revenus autres que le travail."
  },
  {
   "id": "Hommes_Tx_retraite_des_55_59",
   "key": "Principal.Hommes_Tx_retraite_des_55_59",
   "label": "Part des hommes de 55-59 ans comptés comme retraités",
   "min": 0,
   "max": 100,
   "step": 5,
   "dig": 0,
   "def": 50.0,
   "unit": "%",
   "mul": 0.01,
   "note": "Entre dans le calcul des retraités hommes : taux × population masculine de 55 à 59 ans."
  },
  {
   "id": "Indice_fécondité",
   "key": "Principal.Indice_fécondité",
   "label": "Indice de fécondité (1 = niveau 2025)",
   "min": 0.5,
   "max": 1.5,
   "step": 0.01,
   "dig": 2,
   "def": 1.0,
   "note": "Multiplie les taux de fécondité par âge. 1 = niveau 2025 (indicateur conjoncturel de fécondité de 1,56). 1,28 correspond à environ 2,0 enfants par femme."
  },
  {
   "id": "Femmes_TX_mortalité_75_et_plus",
   "key": "Principal.Femmes_TX_mortalité_75_et_plus",
   "label": "Mortalité annuelle des femmes de 75 ans et plus",
   "min": 3,
   "max": 8,
   "step": 0.1,
   "dig": 1,
   "def": 5.800761,
   "unit": "%",
   "mul": 0.01,
   "note": "Taux annuel de décès appliqué à la population féminine de 75 ans et plus (stock sans classes d’âge)."
  },
  {
   "id": "Hommes_Tx_mortalité_75_et_plus",
   "key": "Principal.Hommes_Tx_mortalité_75_et_plus",
   "label": "Mortalité annuelle des hommes de 75 ans et plus",
   "min": 3,
   "max": 8,
   "step": 0.1,
   "dig": 1,
   "def": 6.585855,
   "unit": "%",
   "mul": 0.01,
   "note": "Taux annuel de décès appliqué à la population masculine de 75 ans et plus."
  },
  {
   "id": "Immigration_annuelle",
   "key": "Principal.Immigration_annuelle",
   "label": "Solde migratoire annuel à partir de 2030",
   "min": 0,
   "max": 300000,
   "step": 10000,
   "dig": 0,
   "def": 100000.0,
   "unit": "personnes par an",
   "gf": {
    "x": [
     2025.0,
     2030.0,
     2035.0,
     2040.0,
     2045.0,
     2050.0,
     2055.0,
     2060.0
    ],
    "y": [
     176000.0,
     100000.0,
     100000.0,
     100000.0,
     100000.0,
     100000.0,
     100000.0,
     100000.0
    ],
    "from": 2030
   },
   "note": "Dans le modèle la courbe vaut 176 000 en 2025 puis 100 000 par an ; ce curseur remplace le niveau à partir de 2030."
  },
  {
   "id": "Tx_Actif_F_25_54",
   "key": "Principal.Tx_Actif_F_25_54",
   "label": "Taux d’activité des femmes de 25 à 54 ans",
   "min": 70,
   "max": 100,
   "step": 0.5,
   "dig": 1,
   "def": 86.2,
   "unit": "%",
   "mul": 0.01,
   "note": ""
  },
  {
   "id": "Tx_Actif_G_25_59",
   "key": "Principal.Tx_Actif_G_25_59",
   "label": "Taux d’activité des hommes de 25 à 59 ans",
   "min": 70,
   "max": 100,
   "step": 0.5,
   "dig": 1,
   "def": 90.7,
   "unit": "%",
   "mul": 0.01,
   "note": ""
  },
  {
   "id": "Femmes_Tx_Actif_55_et_plus",
   "key": "Principal.Femmes_Tx_Actif_55_et_plus",
   "label": "Taux d’activité des femmes de 55 ans et plus",
   "min": 0,
   "max": 70,
   "step": 1,
   "dig": 1,
   "def": 33.5,
   "unit": "%",
   "mul": 0.01,
   "note": "Tant que vous ne touchez pas ce curseur, le taux suit l’indice de réforme (équation du modèle : 33,5 % + 3 points par point d’indice). Dès qu’il bouge, le taux devient constant."
  },
  {
   "id": "Hommes_Tx_Actif_60_et_plus",
   "key": "Principal.Hommes_Tx_Actif_60_et_plus",
   "label": "Taux d’activité des hommes de 60 ans et plus",
   "min": 0,
   "max": 70,
   "step": 1,
   "dig": 1,
   "def": 19.7,
   "unit": "%",
   "mul": 0.01,
   "note": "Tant que vous ne touchez pas ce curseur, le taux suit l’indice de réforme (équation du modèle : 19,7 % + 4 points par point d’indice). Dès qu’il bouge, le taux devient constant."
  },
  {
   "id": "Modulation_chômage_jeunes",
   "key": "Principal.Modulation_chômage_jeunes",
   "label": "Amplifier le chômage de transition (interrupteur du modèle)",
   "min": 0,
   "max": 1,
   "step": 1,
   "dig": 0,
   "def": 0.0,
   "type": "toggle",
   "note": "Interrupteur « Modulation chômage jeunes » du modèle : il double les variations de chômage des femmes de 15-24 et 25-54 ans et des hommes de 15-24 et 25-59 ans (facteur 1 ou 2). Activé, le modèle tel qu’il est écrit diverge pour les hommes de 15-24 ans : le simulateur le signale."
  },
  {
   "id": "Tx_Croissance_PIB",
   "key": "Principal.Tx_Croissance_PIB",
   "label": "Croissance annuelle du PIB à partir de 2027",
   "min": -1,
   "max": 4,
   "step": 0.1,
   "dig": 1,
   "def": 1.9,
   "unit": "% par an",
   "mul": 0.01,
   "gf": {
    "x": [
     2025.0,
     2026.0,
     2027.0,
     2028.0,
     2029.0,
     2030.0,
     2031.0,
     2032.0,
     2033.0,
     2034.0,
     2035.0,
     2036.0,
     2037.0,
     2038.0,
     2039.0,
     2040.0,
     2041.0,
     2042.0,
     2043.0,
     2044.0,
     2045.0,
     2046.0,
     2047.0,
     2048.0,
     2049.0,
     2050.0,
     2051.0,
     2052.0,
     2053.0,
     2054.0,
     2055.0,
     2056.0,
     2057.0,
     2058.0,
     2059.0,
     2060.0,
     2061.0,
     2062.0,
     2063.0,
     2064.0,
     2065.0,
     2066.0,
     2067.0,
     2068.0,
     2069.0,
     2070.0,
     2071.0,
     2072.0,
     2073.0,
     2074.0,
     2075.0,
     2076.0,
     2077.0,
     2078.0,
     2079.0,
     2080.0,
     2081.0,
     2082.0,
     2083.0,
     2084.0,
     2085.0,
     2086.0,
     2087.0,
     2088.0,
     2089.0,
     2090.0,
     2091.0,
     2092.0,
     2093.0,
     2094.0,
     2095.0,
     2096.0,
     2097.0,
     2098.0,
     2099.0,
     2100.0,
     2101.0,
     2102.0,
     2103.0,
     2104.0,
     2105.0,
     2106.0,
     2107.0,
     2108.0,
     2109.0,
     2110.0
    ],
    "y": [
     0.008,
     0.004,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019,
     0.019
    ],
    "from": 2027
   },
   "note": "Dans le modèle, la courbe vaut 0,8 % en 2025, 0,4 % en 2026 puis 1,9 % par an ; ce curseur remplace le taux à partir de 2027."
  },
  {
   "id": "Tx_Salaires_e_t_EBE_ménages",
   "key": "Principal.Tx_Salaires_e_t_EBE_ménages",
   "label": "Part des salaires et de l’EBE des ménages dans le PIB",
   "min": 40,
   "max": 65,
   "step": 0.5,
   "dig": 1,
   "def": 51.3,
   "unit": "%",
   "mul": 0.01,
   "gf": {
    "x": [
     2025.0,
     2030.0,
     2035.0,
     2040.0,
     2045.0,
     2050.0,
     2055.0,
     2060.0
    ],
    "y": [
     0.513,
     0.513,
     0.513,
     0.513,
     0.513,
     0.513,
     0.513,
     0.513
    ],
    "from": 2025
   },
   "note": "Constante de 51,3 % dans le modèle ; elle fixe la base des cotisations (salaires et EBE) et celle de la taxe additionnelle (le reste)."
  }
 ],
 "tabs": [
  {
   "id": "retraites",
   "label": "Retraites",
   "lead": "Le compte des retraites : charges, cotisations et solde, selon l’âge légal, la durée de cotisation, le taux de cotisation et la pension moyenne.",
   "card": "Âge, durée, cotisation, pension : le solde du compte.",
   "groups": [
    {
     "title": "Règles du régime",
     "ids": [
      "Age_Légal_de_Départ_à_la_retraite",
      "Durée_cotisation",
      "Tx_cotisation_Retraites",
      "Tx_de_croissance_Pouvoir_achat_retraites",
      "Tx_Taxe_Add_EBE",
      "Hommes_Tx_retraite_des_55_59"
     ]
    }
   ],
   "charts": [
    {
     "title": "Compte des retraites",
     "unit": "milliards d’euros",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Charges_de_Retraites",
       "name": "Charges de retraites"
      },
      {
       "k": "Principal.Cotisations_retraites",
       "name": "Cotisations"
      },
      {
       "k": "Principal.Solde_compte_retraites",
       "name": "Solde"
      }
     ]
    },
    {
     "title": "Solde du compte, en % du PIB",
     "unit": "%",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Solde_en_%_PIB",
       "name": "Solde en % du PIB"
      }
     ]
    },
    {
     "title": "Retraites et cotisations, en % du PIB",
     "unit": "%",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Retraites_en_%_du_PIB",
       "name": "Retraites en % du PIB"
      },
      {
       "k": "Principal.Cotisations_sur_PIB",
       "name": "Cotisations en % du PIB"
      }
     ]
    },
    {
     "title": "Solde cumulé depuis 2025",
     "unit": "milliards d’euros",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Solde_cumulé_depuis_2025",
       "name": "Solde cumulé"
      }
     ]
    },
    {
     "title": "Retraités",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Retraités",
       "name": "Retraités"
      },
      {
       "k": "Principal.Retraités_F",
       "name": "Femmes"
      },
      {
       "k": "Principal.Retraités_G",
       "name": "Hommes"
      }
     ]
    },
    {
     "title": "Ratio retraités sur actifs",
     "unit": "",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Ratio_Retraités_sur_actifs",
       "name": "Retraités / actifs"
      }
     ]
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
   "id": "demographie",
   "label": "Démographie",
   "lead": "Population par sexe et par âge : fécondité, mortalité aux grands âges et migrations.",
   "card": "Fécondité, mortalité, immigration : la population.",
   "groups": [
    {
     "title": "Fécondité et mortalité",
     "ids": [
      "Indice_fécondité",
      "Femmes_TX_mortalité_75_et_plus",
      "Hommes_Tx_mortalité_75_et_plus"
     ]
    },
    {
     "title": "Migrations",
     "ids": [
      "Immigration_annuelle"
     ]
    }
   ],
   "charts": [
    {
     "title": "Population par sexe",
     "unit": "millions de personnes",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Population_féminine",
       "name": "Femmes"
      },
      {
       "k": "Principal.Population_masculine",
       "name": "Hommes"
      },
      {
       "k": "Principal.Population_totale",
       "name": "Total"
      }
     ]
    },
    {
     "title": "Naissances et décès des femmes",
     "unit": "milliers par an",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Naissances_filles",
       "name": "Naissances de filles"
      },
      {
       "k": "Principal.Mortalité_annuelle_Féminine",
       "name": "Décès de femmes"
      }
     ]
    },
    {
     "title": "Naissances et décès des hommes",
     "unit": "milliers par an",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Naissances_hommes",
       "name": "Naissances de garçons"
      },
      {
       "k": "Principal.Mortalité_annuelle_masculine",
       "name": "Décès d’hommes"
      }
     ]
    },
    {
     "title": "Personnes de plus de 60 ans",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Femmes_Plus_de_60_ans",
       "name": "Femmes"
      },
      {
       "k": "Principal.Hommes_plus_de_60_ans",
       "name": "Hommes"
      }
     ]
    },
    {
     "title": "Part des plus de 60 ans dans la population",
     "unit": "%",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Part_de_la_population_de_plus_de_60_ans",
       "name": "Femmes"
      },
      {
       "k": "Principal.Part_population_masculine_plus_de_60_ans",
       "name": "Hommes"
      }
     ]
    }
   ],
   "events": [
    5,
    6
   ]
  },
  {
   "id": "activite",
   "label": "Activité et emploi",
   "lead": "Population active, emploi et chômage : les taux d’activité par sexe et par âge commandent le nombre d’actifs.",
   "card": "Taux d’activité, emploi, chômage.",
   "groups": [
    {
     "title": "Taux d’activité",
     "ids": [
      "Tx_Actif_F_25_54",
      "Tx_Actif_G_25_59",
      "Femmes_Tx_Actif_55_et_plus",
      "Hommes_Tx_Actif_60_et_plus"
     ]
    },
    {
     "title": "Chômage",
     "ids": [
      "Modulation_chômage_jeunes"
     ]
    }
   ],
   "charts": [
    {
     "title": "Population active féminine",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.PA_F15_24",
       "name": "15-24 ans"
      },
      {
       "k": "Principal.PA_F_25_54",
       "name": "25-54 ans"
      },
      {
       "k": "Principal.PA_F_plus_55",
       "name": "55 ans et plus"
      },
      {
       "k": "Principal.Population_active_féminine",
       "name": "Total"
      }
     ]
    },
    {
     "title": "Population active masculine",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.PA_G_15_24",
       "name": "15-24 ans"
      },
      {
       "k": "Principal.PA_G_25_59",
       "name": "25-59 ans"
      },
      {
       "k": "Principal.PA_G_60_et_plus",
       "name": "60 ans et plus"
      }
     ]
    },
    {
     "title": "Emploi et chômage des femmes",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Emploi_féminin",
       "name": "Emploi"
      },
      {
       "k": "Principal.Chômage_féminin",
       "name": "Chômage"
      }
     ]
    },
    {
     "title": "Emploi et chômage des hommes",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Emploi_masculin",
       "name": "Emploi"
      },
      {
       "k": "Principal.Chômage_Masculin",
       "name": "Chômage"
      }
     ]
    },
    {
     "title": "Chômage par catégorie",
     "unit": "milliers de personnes",
     "dig": 0,
     "series": [
      {
       "k": "Principal.CH_F_25_54",
       "name": "Femmes 25-54"
      },
      {
       "k": "Principal.CH_F_55_et_plus",
       "name": "Femmes 55+"
      },
      {
       "k": "Principal.CH_G_15_24",
       "name": "Hommes 15-24"
      },
      {
       "k": "Principal.CH_G_25_59",
       "name": "Hommes 25-59"
      },
      {
       "k": "Principal.CH_G_60_et_Plus",
       "name": "Hommes 60+"
      }
     ]
    },
    {
     "title": "Taux de chômage",
     "unit": "%",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Tx_de_chômage_global",
       "name": "Ensemble"
      },
      {
       "k": "Principal.Tx_Chomage_féminin",
       "name": "Femmes"
      },
      {
       "k": "Principal.Tx_Chômage_masculin",
       "name": "Hommes"
      }
     ]
    },
    {
     "title": "Emploi total",
     "unit": "millions de personnes",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Emploi_total",
       "name": "Emploi total"
      }
     ]
    }
   ],
   "events": [
    7,
    8
   ]
  },
  {
   "id": "economie",
   "label": "Économie",
   "lead": "Croissance du PIB, productivité et partage de la valeur ajoutée : ils fixent la masse des cotisations.",
   "card": "Croissance, productivité, partage du revenu.",
   "groups": [
    {
     "title": "Croissance et partage du revenu",
     "ids": [
      "Tx_Croissance_PIB",
      "Tx_Salaires_e_t_EBE_ménages"
     ]
    }
   ],
   "charts": [
    {
     "title": "Produit intérieur brut (PIB)",
     "unit": "milliards d’euros",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Pib_pt",
       "name": "PIB"
      }
     ]
    },
    {
     "title": "Productivité apparente par emploi",
     "unit": "euros par emploi",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Productivité_apparente_par_emploi",
       "name": "Productivité apparente"
      }
     ]
    },
    {
     "title": "Tendances de croissance",
     "unit": "% par an",
     "dig": 2,
     "series": [
      {
       "k": "Principal.Tendance_PIB_per_capita",
       "name": "PIB par habitant"
      },
      {
       "k": "Principal.Tendance_Productivité_travail",
       "name": "Productivité du travail"
      },
      {
       "k": "Principal.Tendance_revenu_par_emploi",
       "name": "Revenu par emploi"
      }
     ]
    },
    {
     "title": "Revenu direct des ménages actifs",
     "unit": "milliards d’euros",
     "dig": 0,
     "series": [
      {
       "k": "Principal.Revenu_direct_ménages_Actifs",
       "name": "Revenu direct des actifs"
      }
     ]
    },
    {
     "title": "Taxe additionnelle sur l’assiette hors travail",
     "unit": "milliards d’euros",
     "dig": 1,
     "series": [
      {
       "k": "Principal.Taxe_EBE",
       "name": "Taxe additionnelle"
      }
     ]
    }
   ],
   "events": [
    9,
    10
   ]
  },
  {
   "id": "tableau",
   "label": "Tableau",
   "lead": "Principaux résultats par période de cinq ans ; entre parenthèses, le scénario de référence lorsque vous avez modifié un levier.",
   "card": "Résultats principaux, de 2025 à 2060.",
   "charts": [],
   "tables": [
    {
     "title": "Résultats principaux",
     "years": [
      2025,
      2030,
      2035,
      2040,
      2045,
      2050,
      2055,
      2060
     ],
     "cols": [
      {
       "k": "Principal.Pib_pt",
       "label": "PIB (Md€)",
       "dig": 0
      },
      {
       "k": "Principal.Cotisations_retraites",
       "label": "Cotisations (Md€)",
       "dig": 0
      },
      {
       "k": "Principal.Charges_de_Retraites",
       "label": "Charges (Md€)",
       "dig": 0
      },
      {
       "k": "Principal.Solde_compte_retraites",
       "label": "Solde (Md€)",
       "dig": 1
      },
      {
       "k": "Principal.Solde_en_%_PIB",
       "label": "Solde (% PIB)",
       "dig": 2
      },
      {
       "k": "Principal.Retraites_en_%_du_PIB",
       "label": "Retraites (% PIB)",
       "dig": 2
      },
      {
       "k": "Principal.Population_totale",
       "label": "Population (M)",
       "dig": 2
      },
      {
       "k": "Principal.Retraités",
       "label": "Retraités (M)",
       "dig": 2
      },
      {
       "k": "Principal.Tx_Chomage_féminin",
       "label": "Chômage F (%)",
       "dig": 1
      },
      {
       "k": "Principal.Tx_Chômage_masculin",
       "label": "Chômage H (%)",
       "dig": 1
      }
     ]
    }
   ]
  }
 ],
 "events": [
  {
   "label": "Premier excédent du compte des retraites",
   "k": "Principal.Solde_compte_retraites",
   "mode": "first",
   "thr": 0,
   "year": true,
   "none": "aucun"
  },
  {
   "label": "Solde du compte en 2060",
   "k": "Principal.Solde_compte_retraites",
   "mode": "last",
   "dig": 1,
   "unit": "Md€"
  },
  {
   "label": "Retraites en % du PIB en 2060",
   "k": "Principal.Retraites_en_%_du_PIB",
   "mode": "last",
   "dig": 1,
   "unit": "%"
  },
  {
   "label": "Solde cumulé 2025-2060",
   "k": "Principal.Solde_cumulé_depuis_2025",
   "mode": "last",
   "dig": 0,
   "unit": "Md€"
  },
  {
   "label": "Retraités par actif en 2060",
   "k": "Principal.Ratio_Retraités_sur_actifs",
   "mode": "last",
   "dig": 2
  },
  {
   "label": "Population totale en 2060",
   "k": "Principal.Population_totale",
   "mode": "last",
   "dig": 1,
   "unit": "millions"
  },
  {
   "label": "Part des femmes de plus de 60 ans dans la population féminine en 2060",
   "k": "Principal.Part_de_la_population_de_plus_de_60_ans",
   "mode": "last",
   "dig": 1,
   "unit": "%"
  },
  {
   "label": "Emploi total en 2060",
   "k": "Principal.Emploi_total",
   "mode": "last",
   "dig": 1,
   "unit": "millions"
  },
  {
   "label": "Taux de chômage global en 2060",
   "k": "Principal.Tx_de_chômage_global",
   "mode": "last",
   "dig": 1,
   "unit": "%"
  },
  {
   "label": "PIB en 2060",
   "k": "Principal.Pib_pt",
   "mode": "last",
   "dig": 0,
   "unit": "Md€"
  },
  {
   "label": "Productivité apparente en 2060",
   "k": "Principal.Productivité_apparente_par_emploi",
   "mode": "last",
   "dig": 0,
   "unit": "€ par emploi"
  }
 ],
 "home": {
  "title": "Retraites : démographie, emploi et équilibre du compte, 2025-2060",
  "paras": [
   "Ce simulateur reproduit le modèle de dynamique des systèmes « Retraites » : la population par sexe et par classe d’âge (avec leur vieillissement année par année), les taux d’activité, l’emploi et le chômage, le PIB et le compte des retraites (charges, cotisations, solde). La simulation part de 2025 et va jusqu’en 2060, au pas de deux semaines.",
   "Chaque onglet regroupe les leviers du modèle et les graphiques qui leur répondent. Le trait plein est votre scénario ; le pointillé, le scénario de référence."
  ],
  "hint": "(1) relever l’âge légal à 66 ans ; (2) ramener la fécondité à 1,28 ; (3) doubler le solde migratoire ; (4) ramener la croissance du PIB à 1 % ; (5) augmenter le taux de cotisation de deux points.",
  "source": "Simulation de 2025 à 2060. Les montants sont en euros du modèle, affichés en milliards d’euros (Md€)."
 },
 "limits": [
  "Avec l’interrupteur « Modulation chômage jeunes » activé, le chômage des hommes de 15-24 ans diverge (le calcul se renforce à chaque pas) : c’est une propriété des équations telles qu’elles sont écrites, identique dans mes deux moteurs ; je ne sais pas si Stella donne la même chose.",
  "Dans le scénario de référence le chômage tombe à zéro vers 2050 : l’emploi demandé par la croissance du PIB dépasse alors la population active. C’est un résultat du modèle tel que je l’exécute, à comparer avec Stella avant toute citation.",
  "Les taux d’activité des femmes de 55 ans et plus et des hommes de 60 ans et plus sont des équations liées à l’indice de réforme ; dès que vous déplacez leur curseur, ils deviennent des constantes.",
  "Ce simulateur reproduit le calcul du modèle Stella « Retraites 2025 » ; sa fidélité est vérifiée contre un second calcul indépendant, pas contre l’exécution dans Stella."
 ],
 "div": {
  "Principal.Charges_de_Retraites": 1000000000.0,
  "Principal.Cotisations_retraites": 1000000000.0,
  "Principal.Solde_compte_retraites": 1000000000.0,
  "Principal.Solde_cumulé_depuis_2025": 1000000000.0,
  "Principal.Pib_pt": 1000000000.0,
  "Principal.Revenu_direct_ménages_Actifs": 1000000000.0,
  "Principal.Taxe_EBE": 1000000000.0,
  "Principal.Population_féminine": 1000000.0,
  "Principal.Population_masculine": 1000000.0,
  "Principal.Population_totale": 1000000.0,
  "Principal.Femmes_Plus_de_60_ans": 1000000.0,
  "Principal.Hommes_plus_de_60_ans": 1000000.0,
  "Principal.Population_active_féminine": 1000000.0,
  "Principal.PA_F15_24": 1000000.0,
  "Principal.PA_F_25_54": 1000000.0,
  "Principal.PA_F_plus_55": 1000000.0,
  "Principal.PA_G_15_24": 1000000.0,
  "Principal.PA_G_25_59": 1000000.0,
  "Principal.PA_G_60_et_plus": 1000000.0,
  "Principal.Emploi_féminin": 1000000.0,
  "Principal.Emploi_masculin": 1000000.0,
  "Principal.Emploi_total": 1000000.0,
  "Principal.Chômage_féminin": 1000000.0,
  "Principal.Chômage_Masculin": 1000000.0,
  "Principal.Retraités": 1000000.0,
  "Principal.Retraités_F": 1000000.0,
  "Principal.Retraités_G": 1000000.0,
  "Principal.Naissances_filles": 1000.0,
  "Principal.Naissances_hommes": 1000.0,
  "Principal.Mortalité_annuelle_Féminine": 1000.0,
  "Principal.Mortalité_annuelle_masculine": 1000.0,
  "Principal.CH_F_25_54": 1000.0,
  "Principal.CH_F_55_et_plus": 1000.0,
  "Principal.CH_G_15_24": 1000.0,
  "Principal.CH_G_25_59": 1000.0,
  "Principal.CH_G_60_et_Plus": 1000.0
 }
};
