# RACHEL2

**Objectif :** Observatoire national en temps réel Économie, Énergie & Écosystèmes (France Hexagone + Outre-mer).
**Type :** tableau de bord (indicateurs calculés côté serveur, graphiques accessibles dessinés en SVG)
**Stack :** Vue 3 + NestJS + PostgreSQL (modèle ADA `tableau-de-bord`)
**Indicateurs :** `api/src/indicateurs/indicateurs.ts`
**DSFR :** non
**Créé le :** 2026-11-27 par Carolinedanslesnuages

## Lancer le projet
| Action | Commande |
|---|---|
| Base de données | `docker compose up -d` |
| Lancer l'API | `cd api && npm run start:dev` |
| Lancer le front | `cd front && npm run dev` |

## Stories réalisées
- #3 — Indicateurs issus des images satellites (Copernicus)
- #2 — Structure de l'observatoire et choix du territoire : quatre domaines et filtre de territoire (Hexagone, Outre-mer, 18 régions) partagé via le store.
- #9 — Analyse de conformité à ADA et retrait du DSFR (réalisé hors story, en mode libre) : `revues/free-9-analyser-ce-projet-comme-s.md`
