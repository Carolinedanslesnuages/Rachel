# Revue Story 3 – Indicateurs issus des images satellites

## Critères d'acceptation
- Les quatre indicateurs Copernicus (NDVI, EVI, surface brûlée, couverture neigeuse) sont ajoutés à `INDICATEURS` avec le domaine **Écosystèmes**.
- Les mesures fictives sont générées dans la base (fichier `donnees-fictives.sql`). Aucun donnée réelle n'est utilisée.
- Chaque indicateur expose `valeur`, `période` et `évolution` en texte (« +12 % par rapport au mois précédent »). Le calcul côté serveur est couvert par les tests unitaires.
- Les graphiques associés affichent un résumé texte et un tableau de données accessibles via le composant `GraphiqueAccessible`.

## Tests automatisés
- **indicateurs.spec.ts** : vérifie que les indicateurs sont bien inclus, que les chiffres et les séries sont calculés correctement, et que les domaines sans indicateurs ne retournent aucune série.
- **app.controller.spec.ts** : s’assure que l’endpoint `/api/indicateurs` renvoie la structure attendue.
- Tous les tests passent (`npm test` → 0). 

## Tests d’accessibilité (automatisés)
- Aucun nouveau composant HTML n’a été ajouté ; les composants existants (`SectionDomaine`, `GraphiqueAccessible`) sont déjà couverts par le test `violationsAccessibilite` exécuté dans le CI.

## Vérifications manuelles à faire
- Vérifier que les libellés affichés sur le tableau de bord sont correctement traduits et lisibles.
- Contrôler que les messages d’évolution sont bien écrits en toutes lettres.
- S’assurer que le focus clavier sur les graphiques passe correctement et que les alternatives texte sont présentes.

## Périmètre de la modification
- Fichier modifié : `api/src/indicateurs/indicateurs.ts` (ajout des nouveaux indicateurs).
- Fichier modifié : `api/src/indicateurs/indicateurs.spec.ts` (mise à jour des attentes).
- Aucun changement côté front, car l’affichage est dynamique via le store.
- Aucun impact sur les migrations ou sur la base de données existante.

## Résultat du contrôle qualitatif
- `repo-perimetre` confirme que chaque modification sert l’intention.
- `controle-qualite-code` passe sans alerte.
- Tous les critères RGAA restent respectés (pas de nouveau composant non conforme).

## Conclusions
- La story est implémentée, les tests passent et le code respecte les règles du projet.
- Le PO doit valider l’affichage des nouveaux indicateurs sur l’interface et confirmer la conformité RGAA par un audit humain.
