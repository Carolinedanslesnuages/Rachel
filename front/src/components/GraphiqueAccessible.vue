<script setup lang="ts">
import { computed } from 'vue'
import type { Serie } from '@/services/indicateurs'
import { nombre, periode } from '@/lib/format'
import CourbesSvg from '@/components/CourbesSvg.vue'

/**
 * Graphique en courbes et son alternative accessible : un résumé en texte et le tableau
 * des données (RGAA 1.6 : alternative à une image complexe).
 */
const props = withDefaults(defineProps<{ serie: Serie; identifiant: string; titreTag?: 'h2' | 'h3' }>(), { titreTag: 'h2' })

const resume = computed(() =>
  props.serie.courbes
    .map((courbe) => {
      const connues = courbe.valeurs.filter((valeur): valeur is number => valeur !== null)
      if (!connues.length) return `${courbe.nom} : aucune mesure`
      return `${courbe.nom} : de ${nombre(connues[0]!)} à ${nombre(connues[connues.length - 1]!)} ${props.serie.unite}, au plus haut ${nombre(Math.max(...connues))}`
    })
    .join(' ; '),
)
const entetes = computed(() => ['Période', ...props.serie.courbes.map((courbe) => `${courbe.nom} (${props.serie.unite})`)])
const lignes = computed(() =>
  props.serie.periodes.map((mois, rang) => [periode(mois), ...props.serie.courbes.map((courbe) => nombre(courbe.valeurs[rang] ?? null))]),
)
</script>

<template>
  <figure class="graphique-bloc" :aria-labelledby="`${identifiant}-titre`">
    <component :is="titreTag" :id="`${identifiant}-titre`">{{ serie.titre }}</component>
    <CourbesSvg :serie="serie" />
    <figcaption>{{ resume }}.</figcaption>
    <details class="donnees-tableau">
      <summary>Voir les données en tableau</summary>
      <table class="tableau-donnees">
        <caption>{{ serie.titre }} : données</caption>
        <thead>
          <tr>
            <th v-for="entete in entetes" :key="entete" scope="col">{{ entete }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ligne in lignes" :key="ligne[0]">
            <th scope="row">{{ ligne[0] }}</th>
            <td v-for="(cellule, rang) in ligne.slice(1)" :key="rang">{{ cellule }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </figure>
</template>
