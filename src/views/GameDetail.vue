<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BilibiliPlayer from '../components/BilibiliPlayer.vue'
import DetailBoard from '../components/DetailBoard.vue'
import MarkdownContent from '../components/MarkdownContent.vue'
import NotFound from './NotFound.vue'
import { getGameById, getGameContent } from '../services/games.js'

const route = useRoute()

const loading = ref(true)
const notFound = ref(false)
const game = ref(null)
const content = ref('')
let requestId = 0

async function loadGame(id) {
  const currentRequest = ++requestId

  loading.value = true
  notFound.value = false
  game.value = null
  content.value = ''

  try {
    const currentGame = await getGameById(id)

    if (currentRequest !== requestId) {
      return
    }

    if (!currentGame) {
      notFound.value = true
      document.title = '页面未找到 | Portfolio'
      return
    }

    const markdown = await getGameContent(currentGame.contentFile)

    if (currentRequest !== requestId) {
      return
    }

    game.value = currentGame
    content.value = markdown
    document.title = `${currentGame.title} | Portfolio`
  } catch {
    if (currentRequest !== requestId) {
      return
    }

    notFound.value = true
    document.title = '页面未找到 | Portfolio'
  } finally {
    if (currentRequest === requestId) {
      loading.value = false
    }
  }
}

watch(
  () => route.params.id,
  (id) => {
    loadGame(id)
  },
  { immediate: true }
)
</script>

<template>
  <NotFound v-if="!loading && notFound" />

  <div v-else class="page">
    <main class="page-main detail-main">
      <section v-if="game" class="detail-player-wrap">
        <div class="detail-player">
          <DetailBoard
            v-if="game.detailImage"
            :src="game.detailImage"
            :title="game.title"
          />
          <BilibiliPlayer v-else :video-url="game.videoUrl" />
        </div>
      </section>

      <section v-if="game" class="detail-content">
        <MarkdownContent :source="content" />
      </section>
    </main>
  </div>
</template>

<style scoped>
.detail-main {
  padding-bottom: clamp(40px, 6vw, 80px);
}

.detail-player-wrap {
  display: flex;
  justify-content: center;
  padding-top: var(--player-top-gap);
}

.detail-player {
  width: var(--player-width);
  max-width: 100%;
}

.detail-content {
  width: 100%;
  padding: var(--detail-text-top-gap) var(--detail-text-padding-x) 0;
}

@media (max-width: 767px) {
  .detail-player {
    width: 92%;
  }

  .detail-content {
    padding-left: 5%;
    padding-right: 5%;
  }
}
</style>
