<script setup>
import { onMounted, ref } from 'vue'
import GameGrid from '../components/GameGrid.vue'
import { getCachedVisibleGames, getVisibleGames } from '../services/games.js'

const cachedGames = getCachedVisibleGames()
const games = ref(cachedGames || [])
const loadError = ref('')

onMounted(async () => {
  if (cachedGames) {
    return
  }

  try {
    games.value = await getVisibleGames()
  } catch {
    loadError.value = '作品列表暂时无法加载。'
    games.value = []
  }
})
</script>

<template>
  <div class="page">
    <main class="page-main portfolio-main">
      <p v-if="loadError" class="portfolio-status">{{ loadError }}</p>
      <GameGrid v-else :games="games" />
    </main>
  </div>
</template>

<style scoped>
.portfolio-main {
  padding: var(--portfolio-padding-top) var(--page-padding-x) var(--portfolio-padding-bottom);
}

.portfolio-status {
  color: var(--color-text);
  font-size: 16px;
}

@media (max-width: 767px) {
  .portfolio-main {
    padding-left: 5%;
    padding-right: 5%;
  }
}
</style>
