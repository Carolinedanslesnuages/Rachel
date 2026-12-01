<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import GraphiqueAccessible from '@/components/GraphiqueAccessible.vue'
import { evolution, nombre, periode } from '@/lib/format'
import { useIndicateursStore } from '@/stores/indicateurs'

const magasin = useIndicateursStore()
const { tableau, erreur } = storeToRefs(magasin)
onMounted(() => magasin.charger())
</script>

<template>
  <h1>RACHEL2</h1>
  <p>Les indicateurs sont calculés à partir des mesures enregistrées (données fictives dans l’aperçu).</p>
  <div v-if="erreur" class="message-erreur" role="alert">
    <h2>Indicateurs indisponibles</h2>
    <p>{{ erreur }}</p>
  </div>
  <p v-else-if="!tableau" role="status">Chargement des indicateurs…</p>
  <template v-else>
    <h2>Chiffres clés</h2>
    <ul class="chiffres">
      <li v-for="chiffre in tableau.chiffres" :key="chiffre.id">
        <div class="chiffres__carte">
          <p class="chiffres__valeur">{{ nombre(chiffre.valeur) }}</p>
          <p class="chiffres__libelle">{{ chiffre.libelle }} — {{ periode(chiffre.periode) }}</p>
          <p class="chiffres__evolution">{{ evolution(chiffre.evolution) }}</p>
        </div>
      </li>
    </ul>
    <p v-if="tableau.series.length === 0">Aucune mesure enregistrée pour l’instant.</p>
    <div>
      <GraphiqueAccessible v-for="(serie, rang) in tableau.series" :key="serie.titre" :serie="serie" :identifiant="`serie-${rang}`" />
    </div>
  </template>
</template>
