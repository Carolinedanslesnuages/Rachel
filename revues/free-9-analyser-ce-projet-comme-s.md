Réalisé hors story, en mode libre

# Demande #9 — Analyser le projet selon les règles d'ADA et retirer le DSFR

## Rapport d'écarts
- Consignes, méthodes, contrôles automatiques, tests : conformes, rien à corriger.
- Seul écart avec la demande : le DSFR (en-tête, pied de page, message d'erreur, graphique, tableau, documents du projet). Corrigé.
- Non touché (réservé aux développeurs) : un commentaire du fichier de contrôle des dépendances dans `.github/` cite encore le DSFR.
- Non touché : les méthodes d'ADA (`.agents/`, `ressources/`) mentionnent le DSFR car elles servent à tous les projets.

## Critères et tests qui les prouvent
- Plus aucune trace du DSFR dans le code ni les dépendances : `src/__tests__/sansDsfr.spec.ts`.
- Accueil avec en-tête, contenu, pied de page et deux liens d'évitement : `src/__tests__/App.spec.ts`.
- Erreur de chargement annoncée (`role="alert"`) : `TableauDeBordView.spec.ts`, « explique simplement… ».
- Graphique : légende, résumé en texte et tableau avec titre et en-têtes : `TableauDeBordView.spec.ts`.
- Accessibilité automatique (axe-core) : sur l'accueil, le tableau de bord, le graphique et l'erreur.

## Accessibilité
Fait : langue, un seul h1, titres sans saut, lien d'évitement, tableau avec titre et en-têtes, courbes distinguées par couleur, motif de trait et forme de point, message d'erreur annoncé.

**À vérifier par un humain :**
- Contrastes réels dans le navigateur (3.2, 3.3) : non mesurables en test.
- Focus visible sur tous les liens et le résumé du tableau (10.7).
- Affichage à 320 px et à 200 % de zoom (10.4, 10.11).
- Lecture du graphique et du tableau au lecteur d'écran (1.6).

## Périmètre
- Retiré : bibliothèques DSFR et icônes associées (dépendances, import, configuration, règle de lint renommée).
- Ajouté : feuille de style simple, courbes SVG, tests ci-dessus.
- Mis à jour : fiche du projet, consignes, README, décision d'architecture (« DSFR : non »).
- Aucune donnée ni API modifiée.

## Contrôles
- Front : oxlint, eslint, types, tests (11), compilation : OK.
- API : lint, tests, e2e, compilation : OK.
