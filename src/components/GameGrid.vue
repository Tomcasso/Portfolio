<script setup>
import GameCard from './GameCard.vue'

defineProps({
  games: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="game-grid" aria-label="游戏作品列表">
    <GameCard
      v-for="(game, index) in games"
      :key="game.id"
      :game="game"
      :eager="index < 3"
    />
  </section>
</template>

<style scoped>
.game-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--grid-column-gap);
  row-gap: var(--grid-row-gap);
  align-items: stretch;
  width: 100%;
}

@media (max-width: 1023px) {
  .game-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 4%;
  }
}

@media (max-width: 767px) {
  .game-grid {
    grid-template-columns: minmax(0, 1fr);
    column-gap: 0;
    row-gap: 18px;
  }
}
</style>
