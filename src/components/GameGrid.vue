<script setup>
import GameCard from './GameCard.vue'

defineProps({
  games: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Number,
    default: 3
  }
})
</script>

<template>
  <section
    class="game-grid"
    :class="{ 'game-grid-two': columns === 2 }"
    aria-label="游戏作品列表"
  >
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

.game-grid-two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 10.2%;
}

@media (max-width: 1023px) {
  .game-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 4%;
  }

  .game-grid-two {
    column-gap: 10.2%;
  }
}

@media (max-width: 767px) {
  .game-grid,
  .game-grid-two {
    grid-template-columns: minmax(0, 1fr);
    column-gap: 0;
    row-gap: 18px;
  }
}
</style>
