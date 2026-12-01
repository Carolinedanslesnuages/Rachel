<script setup lang="ts">
import { computed } from 'vue'
import type { Serie } from '@/services/indicateurs'
import { nombre, periode } from '@/lib/format'

/**
 * Courbes dessinées en SVG, sans bibliothèque. Chaque courbe se distingue par sa couleur, son
 * motif de trait et sa forme de point, et la légende la nomme : jamais la couleur seule (RGAA 3.1).
 * Le graphique est décoratif pour les lecteurs d'écran : son alternative est le résumé et le tableau.
 */
const props = defineProps<{ serie: Serie }>()

const LARGEUR = 640
const HAUTEUR = 300
const MARGE = { haut: 16, droite: 16, bas: 40, gauche: 64 }
const COULEURS = ['#0a4fb3', '#9a3d00', '#00695c', '#7b1fa2']
const MOTIFS = ['', '8 4', '2 4', '10 3 2 3']

const valeursConnues = computed(() =>
  props.serie.courbes.flatMap((courbe) => courbe.valeurs.filter((valeur): valeur is number => valeur !== null)),
)
const maximum = computed(() => Math.max(1, ...valeursConnues.value))
const abscisse = (rang: number) => {
  const dernier = Math.max(1, props.serie.periodes.length - 1)
  return MARGE.gauche + (rang / dernier) * (LARGEUR - MARGE.gauche - MARGE.droite)
}
const ordonnee = (valeur: number) => HAUTEUR - MARGE.bas - (valeur / maximum.value) * (HAUTEUR - MARGE.haut - MARGE.bas)

const graduations = computed(() => [0, 0.5, 1].map((part) => ({ valeur: maximum.value * part, y: ordonnee(maximum.value * part) })))
const etiquettesPeriodes = computed(() => props.serie.periodes.map((mois, rang) => ({ texte: periode(mois), x: abscisse(rang) })))

const courbes = computed(() =>
  props.serie.courbes.map((courbe, rang) => {
    const points = courbe.valeurs
      .map((valeur, position) => (valeur === null ? null : { x: abscisse(position), y: ordonnee(valeur) }))
    // Un trou dans les mesures interrompt le trait.
    const segments: string[] = []
    let courant: string[] = []
    for (const point of points) {
      if (point) courant.push(`${point.x},${point.y}`)
      else if (courant.length) {
        segments.push(courant.join(' '))
        courant = []
      }
    }
    if (courant.length) segments.push(courant.join(' '))
    return {
      nom: courbe.nom,
      couleur: COULEURS[rang % COULEURS.length]!,
      motif: MOTIFS[rang % MOTIFS.length]!,
      forme: rang % 2 === 0 ? 'cercle' : 'carre',
      segments,
      points: points.filter((point): point is { x: number; y: number } => point !== null),
    }
  }),
)
</script>

<template>
  <div class="courbes">
    <ul class="courbes__legende">
      <li v-for="courbe in courbes" :key="courbe.nom">
        <svg width="40" height="12" aria-hidden="true" focusable="false">
          <line x1="0" y1="6" x2="40" y2="6" :stroke="courbe.couleur" stroke-width="3" :stroke-dasharray="courbe.motif" />
        </svg>
        {{ courbe.nom }}
      </li>
    </ul>
    <svg :viewBox="`0 0 ${LARGEUR} ${HAUTEUR}`" class="courbes__dessin" aria-hidden="true" focusable="false">
      <g v-for="graduation in graduations" :key="graduation.y">
        <line :x1="MARGE.gauche" :x2="LARGEUR - MARGE.droite" :y1="graduation.y" :y2="graduation.y" stroke="#6b7280" stroke-width="0.5" />
        <text :x="MARGE.gauche - 6" :y="graduation.y + 4" text-anchor="end" font-size="12" fill="#1a1a1a">{{ nombre(Math.round(graduation.valeur)) }}</text>
      </g>
      <text v-for="etiquette in etiquettesPeriodes" :key="etiquette.texte" :x="etiquette.x" :y="HAUTEUR - 16" text-anchor="middle" font-size="12" fill="#1a1a1a">{{ etiquette.texte }}</text>
      <g v-for="courbe in courbes" :key="courbe.nom" :stroke="courbe.couleur" :fill="courbe.couleur">
        <polyline v-for="segment in courbe.segments" :key="segment" :points="segment" fill="none" stroke-width="3" :stroke-dasharray="courbe.motif" />
        <template v-for="point in courbe.points" :key="`${point.x}-${point.y}`">
          <circle v-if="courbe.forme === 'cercle'" :cx="point.x" :cy="point.y" r="5" />
          <rect v-else :x="point.x - 5" :y="point.y - 5" width="10" height="10" />
        </template>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.courbes__legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 0 0 0.5rem;
  padding: 0;
  list-style: none;
}
.courbes__dessin {
  display: block;
  width: 100%;
  height: auto;
}
</style>
