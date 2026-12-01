<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <!-- Liens d'évitement (RGAA 12.7) : premiers éléments atteints au clavier. -->
  <a class="lien-evitement" href="#contenu">Aller au contenu</a>
  <a class="lien-evitement" href="#pied-de-page">Aller au pied de page</a>
  <header class="entete">
    <p class="entete__titre"><RouterLink to="/" aria-label="RACHEL2 – retour à l’accueil">RACHEL2</RouterLink></p>
  </header>
  <main id="contenu" class="contenu" tabindex="-1">
    <RouterView />
  </main>
  <footer id="pied-de-page" class="pied-de-page">
    <p>RACHEL2 — Observatoire national Économie, Énergie &amp; Écosystèmes.</p>
  </footer>
</template>
