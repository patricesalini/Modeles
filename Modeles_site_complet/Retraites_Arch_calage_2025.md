# Retraites_Arch : recalage pour un départ en 2025

Fichier produit : `Retraites_Arch_2025.stmx` (début de simulation 2025, fin inchangée 2060, `play_start` à 2025).
La structure du modèle (équations, flux, connecteurs, vues) n'est pas modifiée. Seules des valeurs numériques changent, plus le renommage des quatre variables « 2008 ».

## 1. Valeurs modifiées

| Variable | Avant (2010) | Après (2025) | Source / méthode |
|---|---|---|---|
| Stocks de population (14 conveyors) | pyramide au 1er janv. 2010 | pyramide au 1er janv. 2025 | Insee, population par sexe et âge au 1er janv. 2025 (68 605 616 hab.) |
| Tx naissances F2 à F6 | .032 / .127 / .13 / .063 / .007 | .0174 / .0818 / .1084 / .0663 / .0093 | Insee, Bilan démographique 2025, taux de fécondité 2025 |
| MF1 à MF8, MG 1 à MG 4 | taux 2010 | taux 2024 par tranche | décès 2024 par sexe et âge / population au 1er janv. 2025 |
| Femmes / Hommes Tx mortalité 75+ | .0495 / .0498 | .0580 / .0659 | idem |
| Tx Actif F 15-24 / F 25-54 / F 55+ | .319 / .80 / .24 | .372 / .862 / .335 | estimation (voir §3) |
| Tx Actif G 15-24 / G 25-59 / G 60+ | .39 / .84 / .24 | .455 / .907 / .197 | estimation (voir §3) |
| Init Tx chômage (6 groupes) | .19 / .191 / .07 / .055 / .048 / .051 | .198 / .198 / .064 / .064 / .05 / .05 | Insee, enquête Emploi 2025 |
| Pib 2008 → **Pib 2025** | 1,95 × 10¹² | 2,9911 × 10¹² | Insee, comptes nationaux 2025 |
| Tx retraite 2008 → **Tx retraite 2025** | 18 637 | 23 198 | 422,2 Md€ / 18,2 M de pensionnés |
| Cotisations Retraite 2008 → **… 2025** | 251 000 000 | 417 100 000 | COR 2026 : ressources 2025 |
| Retraites versées 2008 → **… 2025** | 257 000 000 | 422 200 000 | COR 2026 : dépenses 2025 |
| Coefficient F / Coefficient M | 1,41 / 1,35 | 1,2022 / 1,1510 | recalés pour obtenir 18,2 M de retraités |
| Tx cotisation Retraites | .238 | .2718 | cotisations = 417,1 Md€ |
| Tx Salaires et EBE ménages | .538 | .513 | rémunération des salariés / PIB 2025 |
| Tx Croissance PIB (table) | 2010-2110 | 2025-2110 : 0,8 % (2025), 0,4 % (2026), puis 1,9 % | Insee ; 1,9 % repris du modèle d'origine |
| Immigration annuelle (table) | 71 000 puis 100 000 | 176 000 (2025) puis 100 000 dès 2030 | solde migratoire Insee 2025 ; 100 000 repris du modèle d'origine |

Non modifiés : Tx de filles (.492), Coef (.0158), Tx de croissance du pouvoir d'achat des retraites (.005), Hommes Tx retraite des 55-59 (.5), Modulation chômage jeunes, Tx Taxe Add EBE, répartition par âge des immigrés.

## 2. Contrôle de l'état initial recalculé

| Grandeur | Modèle recalé | Référence |
|---|---|---|
| Population totale | 68 605 616 | Insee 68 605 616 |
| Naissances implicites | 659 933 | 645 000 (Insee 2025) |
| Population active | 31,70 M | 31,8 M (2 451 000 chômeurs / 7,7 %) |
| Retraités | 18 200 080 | 18,2 M (17,3 M droit direct + 0,9 M réversion seule, fin 2024, DREES) |
| Charges de retraites | 422,2 Md€ (14,1 % du PIB) | COR 2026 : 422,2 Md€, 14,1 % |
| Cotisations retraites | 417,1 Md€ | COR 2026 : 417 Md€ |
| Solde | -5,1 Md€ (-0,17 % du PIB) | COR 2026 : -5,1 Md€ |

## 3. Choix et limites à connaître

- **Ordre des listes dans les conveyors** : conservé tel qu'il était (âge croissant : premier chiffre = âge le plus bas de la tranche). Je l'ai déduit de la pyramide 2010 (chute des générations 1944-45 au 5e chiffre de « F 60 74 »).
- **Taux d'activité** : les taux par sexe et tranche d'âge exacts de vos groupes (F 25-54, G 25-59, 55+/60+) ne sont pas publiés tels quels. Je les ai estimés à partir des taux Insee 2025 par grande tranche (15-24 : 43,0 % ; 25-49 : 89,0 % ; 50-64 : 72,9 %), en gardant l'écart F/H du modèle d'origine pour les 15-24 ans. Le total obtenu (31,70 M) est proche de celui de l'enquête Emploi (31,8 M).
- **Taux d'activité des seniors** : G 60+ baisse (.24 → .197) car l'ancienne valeur était sans doute un paramètre d'ajustement. Elle intervient aussi dans le calcul des retraités, d'où le recalage des deux coefficients.
- **Chômage** : mêmes taux pour les deux sexes (taux par âge de l'Insee uniquement), moyenne annuelle 2025 ; la tranche 25-54/59 est une moyenne pondérée (6,4 %).
- **Fécondité 40-54** : le taux Insee porte sur 40-50 ans (0,93 %) ; repris tel quel, comme dans le calage 2010.
- **Mortalité** : décès 2024 rapportés à la population au 1er janvier 2025 (approximation d'un demi-an sur l'âge).
- **Croissance de long terme (1,9 %)** : reprise du modèle d'origine, nettement plus haute que les hypothèses actuelles du COR. À revoir si vous voulez des projections comparables.
- **Analyse de sensibilité** : la plage de Tx cotisation Retraites (0,22 à 0,28) est conservée ; la nouvelle valeur centrale (0,2718) est près du bord haut.

## 4. Anomalie repérée dans le modèle (non corrigée)

L'état initial de **CH G 15 24** est `Init_Tx_Chômage_G_15_24 * PA_F15_24` : il utilise la population active **féminine** des 15-24 ans. Avec PA_G_15_24, le chômage initial serait de 7,67 % (conforme à l'Insee) au lieu de 7,40 %.

## 5. Sources

- Insee, pyramide des âges au 1er janvier 2025 ; Bilan démographique 2025 (Insee Première n° 2087) ; Les décès en 2024 (Insee Focus n° 364)
- Insee, comptes nationaux annuels 2025 (PIB 2 991,1 Md€, +0,8 % en volume) ; note de conjoncture de septembre 2026 (croissance 2026 : 0,4 %)
- Insee, enquête Emploi 2025 (chômage et activité par âge)
- COR, rapport annuel de juin 2026 ; DREES, Les retraités et les retraites, édition 2026

## 6. Interface (deuxième version du fichier)

- **Nouvelle vue d'accueil « Tableau de bord »** : 12 curseurs à gauche, 6 graphiques fixes à droite (charges et cotisations ; retraites et cotisations en % du PIB ; solde en % du PIB ; retraités/actifs ; chômage ; population totale et retraités), boutons vers les anciennes vues.
- **Anciennes vues conservées** (courbes détaillées, mortalité, tableaux, immigration/croissance/PIB), avec un bouton « Tableau de bord » ajouté en haut à droite.
- **Curseurs du tableau de bord** : Tx cotisation Retraites, Tx de croissance du pouvoir d'achat des retraites, Tx Taxe Add EBE, Hommes Tx retraite des 55-59, Coef (gain de productivité), Indice fécondité, mortalité 75+ (F et H), Tx Actif F 25-54, Tx Actif G 25-59, Femmes Tx Actif 55+, Hommes Tx Actif 60+, plus l'interrupteur « Modulation chômage jeunes ».
- **Nouvelle variable « Indice fécondité »** (1 par défaut) : elle multiplie les cinq taux de fécondité dans « Naissances filles » (connecteur ajouté dans le diagramme). Environ 1,28 donne 2,0 enfants par femme.
- **Correction importante** : le fichier d'origine enregistrait des positions de curseurs (bloc `isee:controls`) qui écrasaient les constantes à l'ouverture (par exemple Hommes Tx Actif 60+ = 0,5961, Tx cotisation = 0,2968, Tx Taxe Add EBE = 0,265, Hommes Tx retraite 55-59 = 0). Elles sont remises aux valeurs calées : 0,197 / 0,2718 / 0 / 0,5.
