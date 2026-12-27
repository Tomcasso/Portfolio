<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  buildBilibiliPlayerUrl,
  buildBilibiliWatchUrl,
  isWeChatBrowser,
  parseBilibiliVideo
} from '../utils/bilibili.js'

const props = defineProps({
  videoUrl: {
    type: String,
    default: ''
  }
})

const iframeRef = ref(null)
const loadFailed = ref(false)
const wechatBrowser = isWeChatBrowser()

const videoInfo = computed(() => parseBilibiliVideo(props.videoUrl))
const playerSrc = computed(() => buildBilibiliPlayerUrl(props.videoUrl, { autoplay: false, danmaku: false }))
const watchUrl = computed(() => buildBilibiliWatchUrl(props.videoUrl))
const hasVideoId = computed(() => Boolean(videoInfo.value.bvid || videoInfo.value.aid))
const canEmbed = computed(() => Boolean(playerSrc.value) && !loadFailed.value && !wechatBrowser)

const fallbackMessage = computed(() => {
  if (!hasVideoId.value) {
    return '当前作品还没有可用的视频地址。'
  }

  if (wechatBrowser) {
    return '微信内置浏览器限制了页面内播放，请点击下方「在B站观看」。'
  }

  return '视频暂时无法在页面内播放，请点击下方「在B站观看」。'
})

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
  <div class="bilibili-player-shell">
    <div class="bilibili-player">
      <iframe
        v-if="canEmbed"
        :key="playerSrc"
        ref="iframeRef"
        class="bilibili-player-frame"
        :src="playerSrc"
        title="游戏演示视频"
        scrolling="no"
        frameborder="0"
        allow="fullscreen; picture-in-picture; encrypted-media"
        allowfullscreen="true"
        referrerpolicy="no-referrer-when-downgrade"
        @error="handleIframeError"
      ></iframe>

      <div v-else class="bilibili-player-fallback">
        <p>{{ fallbackMessage }}</p>
      </div>
    </div>

    <a
      v-if="watchUrl"
      class="bilibili-watch-link"
      :href="watchUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      在B站观看
    </a>
  </div>
</template>

<style scoped>
.bilibili-player-shell {
  width: 100%;
  max-width: 100%;
}

.bilibili-player {
  position: relative;
  width: 100%;
  max-width: 100%;
  aspect-ratio: 16 / 9;
  background: var(--color-player-bg);
  border: var(--player-border-width) solid var(--color-player-border);
  border-radius: var(--player-radius);
  overflow: hidden;
}

.bilibili-player-frame {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #000;
}

.bilibili-player-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  color: var(--color-text);
  text-align: center;
}

.bilibili-watch-link {
  display: inline-block;
  margin-top: 10px;
  color: var(--color-title);
  font-size: clamp(14px, 1.2vw, 16px);
  text-decoration: underline;
  cursor: pointer;
}
</style>
