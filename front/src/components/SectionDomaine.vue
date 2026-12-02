<script setup lang="ts">
import GraphiqueAccessible from '@/components/GraphiqueAccessible.vue'
import { evolution, nombre, periode } from '@/lib/format'
import type { Section } from '@/services/indicateurs'

/** Une section du tableau de bord : un domaine, ses chiffres clés et ses graphiques. */
defineProps<{ section: Section; identifiant: string }>()
</script>

<template>
  <section class="section-domaine" :aria-labelledby="`${identifiant}-titre`">
    <h2 :id="`${identifiant}-titre`">{{ section.domaine }}</h2>
    <p>{{ section.description }}</p>
    <p v-if="section.chiffres.length === 0">Aucun indicateur n’est encore suivi dans ce domaine.</p>
    <ul v-else class="chiffres">
      <li v-for="chiffre in section.chiffres" :key="chiffre.id">
        <div class="chiffres__carte">
          <template v-if="chiffre.valeur === null">
            <p class="chiffres__libelle">{{ chiffre.libelle }}</p>
            <p>Donnée non disponible pour ce territoire</p>
          </template>
          <template v-else>
            <p class="chiffres__valeur">{{ nombre(chiffre.valeur) }}</p>
            <p class="chiffres__libelle">{{ chiffre.libelle }} — {{ periode(chiffre.periode) }}</p>
            <p class="chiffres__evolution">{{ evolution(chiffre.evolution) }}</p>
          </template>
        </div>
      </li>
    </ul>
    <div>
      <GraphiqueAccessible
        v-for="(serie, rang) in section.series"
        :key="serie.titre"
        :serie="serie"
        :identifiant="`${identifiant}-serie-${rang}`"
        titre-tag="h3"
      />
    </div>
  </section>
</template>
