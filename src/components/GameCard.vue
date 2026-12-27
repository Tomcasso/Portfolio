<script setup>
import { computed, ref, watch } from 'vue'
import { resolvePublicPath } from '../utils/assetPath.js'

const props = defineProps({
  game: {
    type: Object,
    required: true
  },
  eager: {
    type: Boolean,
    default: false
  }
})

const imageFailed = ref(false)

const coverSrc = computed(() => resolvePublicPath(props.game.cover))
const coverPosition = computed(() => props.game.coverPosition || 'center')
const showCover = computed(() => Boolean(coverSrc.value) && !imageFailed.value)

watch(
  () => props.game.cover,
  () => {
    imageFailed.value = false
  }
)

function handleImageError() {
  // 封面缺失或加载失败时，只保留白色封面区域
  imageFailed.value = true
}
</script>

<template>
  <!-- 整张卡片都是可点击区域；外层作为宽度容器，供内部 cqw 缩放 -->
  <router-link class="game-card-link" :to="`/game/${game.id}`">
    <div class="game-card">
      <div class="game-card-cover">
        <img
          v-if="showCover"
          class="game-card-image"
          :src="coverSrc"
          alt=""
          :style="{ objectPosition: coverPosition }"
          :loading="eager ? 'eager' : 'lazy'"
          decoding="async"
          @error="handleImageError"
        />
      </div>

      <div class="game-card-body">
        <h2 class="game-card-title">{{ game.title }}</h2>
        <p class="game-card-summary">{{ game.summary }}</p>
        <ul v-if="game.tags && game.tags.length" class="game-card-tags">
          <li v-for="tag in game.tags" :key="tag" class="game-card-tag">
            {{ tag }}
          </li>
        </ul>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
/* 外层链接负责点击和宽度容器；内部尺寸全部按卡片自身宽度缩放 */
.game-card-link {
  container-type: inline-size;
  display: block;
  width: 100%;
  height: 100%;
  color: inherit;
  cursor: pointer;
}

.game-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 1.54cqw 1.54cqw 0.77cqw;
  background: var(--color-card);
  border-radius: 1.93cqw;
  box-sizing: border-box;
}

.game-card-cover {
  position: relative;
  width: 100%;
  height: 50.34cqw;
  flex: 0 0 auto;
  box-sizing: border-box;
  background: var(--color-cover);
  border: 0.87cqw solid var(--color-cover-border);
  border-radius: 1.93cqw;
  overflow: hidden;
}

.game-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.game-card-body {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  padding: 1.45cqw 1.64cqw 0;
}

.game-card-title {
  flex-shrink: 0;
  color: var(--color-title);
  font-size: 4.44cqw;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.game-card-summary {
  flex-shrink: 0;
  margin-top: 0.85cqw;
  color: var(--color-text);
  font-size: 2.51cqw;
  font-weight: 400;
  line-height: 1.25;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}

.game-card-tags {
  display: flex;
  flex-wrap: nowrap;
  flex-shrink: 0;
  align-items: center;
  gap: 2.12cqw;
  margin-top: 0.7cqw;
}

.game-card-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 11.96cqw;
  height: 4.05cqw;
  box-sizing: border-box;
  padding: 0;
  border: 0.29cqw solid var(--color-tag);
  border-radius: 999px;
  color: var(--color-tag);
  font-size: 2.51cqw;
  font-weight: 400;
  line-height: 1;
  background: transparent;
  white-space: nowrap;
}
</style>
