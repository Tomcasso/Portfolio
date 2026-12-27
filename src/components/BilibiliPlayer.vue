<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { buildBilibiliPlayerUrl, buildBilibiliWatchUrl, extractBvid } from '../utils/bilibili.js'

const props = defineProps({
  videoUrl: {
    type: String,
    default: ''
  }
})

const iframeRef = ref(null)
const loadFailed = ref(false)

const bvid = computed(() => extractBvid(props.videoUrl))
const playerSrc = computed(() => buildBilibiliPlayerUrl(props.videoUrl, { autoplay: false, danmaku: false }))
const watchUrl = computed(() => buildBilibiliWatchUrl(props.videoUrl))
const canPlay = computed(() => Boolean(playerSrc.value) && !loadFailed.value)

watch(
  () => props.videoUrl,
  () => {
    loadFailed.value = false
  }
)

function handleIframeError() {
  loadFailed.value = true
}

function destroyPlayer() {
  // 离开页面时清空 iframe，停止当前视频播放
  if (iframeRef.value) {
    iframeRef.value.src = 'about:blank'
  }
}

onBeforeUnmount(() => {
  destroyPlayer()
})
</script>

<template>
  <div class="bilibili-player">
    <iframe
      v-if="canPlay"
      :key="playerSrc"
      ref="iframeRef"
      class="bilibili-player-frame"
      :src="playerSrc"
      title="游戏演示视频"
      scrolling="no"
      frameborder="0"
      allow="fullscreen; picture-in-picture"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
      @error="handleIframeError"
    ></iframe>

    <div v-else class="bilibili-player-fallback">
      <p v-if="!bvid">当前作品还没有可用的视频地址。</p>
      <p v-else>视频暂时无法在页面内播放。</p>
      <a
        v-if="watchUrl"
        class="bilibili-player-link"
        :href="watchUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        前往 Bilibili 观看
      </a>
    </div>
  </div>
</template>

<style scoped>
.bilibili-player {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: var(--color-player-bg);
  overflow: hidden;
}

.bilibili-player-frame {
  width: 100%;
  height: 100%;
  border: 0;
  background: var(--color-player-bg);
}

.bilibili-player-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  color: var(--color-text);
  text-align: center;
}

.bilibili-player-link {
  color: var(--color-title);
  text-decoration: underline;
  cursor: pointer;
}
</style>
