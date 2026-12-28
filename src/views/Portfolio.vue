<script setup>
import { computed, onMounted, ref } from 'vue'
import GameGrid from '../components/GameGrid.vue'
import { getCachedVisibleGames, getVisibleGames } from '../services/games.js'

const cachedGames = getCachedVisibleGames()
const games = ref(cachedGames || [])
const loadError = ref('')

const devGames = computed(() =>
  games.value
    .filter((game) => game.section === 'dev')
    .sort((a, b) => a.order - b.order)
)

const designGames = computed(() =>
  games.value
    .filter((game) => game.section !== 'dev' && game.section !== 'other')
    .sort((a, b) => a.order - b.order)
)

const otherGames = computed(() =>
  games.value
    .filter((game) => game.section === 'other')
    .sort((a, b) => a.order - b.order)
)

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

      <template v-else>
        <section class="portfolio-section" aria-labelledby="section-dev-title">
          <h1 id="section-dev-title" class="portfolio-section-title">1 游戏开发</h1>
          <div class="portfolio-section-body portfolio-section-body-two">
            <GameGrid :games="devGames" :columns="2" />
          </div>
        </section>

        <section class="portfolio-section" aria-labelledby="section-design-title">
          <h1 id="section-design-title" class="portfolio-section-title">2 游戏策划与AI制作</h1>
          <div class="portfolio-section-body">
            <GameGrid :games="designGames" />
          </div>
        </section>

        <section class="portfolio-section" aria-labelledby="section-other-title">
          <h1 id="section-other-title" class="portfolio-section-title">3 其他项目</h1>
          <div class="portfolio-section-body portfolio-section-body-two">
            <GameGrid :games="otherGames" :columns="2" />
          </div>
        </section>
      </template>
    </main>
  </div>
</template>

<style scoped>
.portfolio-main {
  padding: var(--portfolio-padding-top) 0 var(--portfolio-padding-bottom);
}

.portfolio-status {
  padding: 0 var(--page-padding-x);
  color: var(--color-text);
  font-size: 16px;
}

.portfolio-section + .portfolio-section {
  margin-top: clamp(36px, 5.5vw, 72px);
}

.portfolio-section-title {
  width: 100%;
  margin: 0 0 clamp(20px, 2.8vw, 36px);
  padding: clamp(8px, 0.9vw, 12px) var(--page-padding-x);
  background: var(--color-section-bar);
  color: var(--color-title);
  font-size: clamp(18px, 2.1vw, 28px);
  font-weight: 700;
  line-height: 1.2;
}

.portfolio-section-body {
  padding: 0 var(--page-padding-x);
}

/* 两列卡片按设计稿收窄并居中，避免铺满内容区 */
.portfolio-section-body-two {
  padding-left: 11.7%;
  padding-right: 11.7%;
}

@media (max-width: 767px) {
  .portfolio-status,
  .portfolio-section-title,
  .portfolio-section-body,
  .portfolio-section-body-two {
    padding-left: 5%;
    padding-right: 5%;
  }
}
</style>
