<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { resolvePublicPath } from '../utils/assetPath.js'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: ''
  }
})

const open = ref(false)
const imageSrc = computed(() => resolvePublicPath(props.src))
const imageAlt = computed(() => (props.title ? `${props.title}作品集展板` : '作品集展板'))

function openViewer() {
  open.value = true
}

function closeViewer() {
  open.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeViewer()
  }
}

watch(open, (value) => {
  if (value) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
    return
  }

  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="detail-board">
    <button type="button" class="detail-board-button" aria-label="放大查看展板" @click="openViewer">
      <img class="detail-board-image" :src="imageSrc" :alt="imageAlt" />
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        class="detail-board-viewer"
        role="dialog"
        aria-modal="true"
        :aria-label="imageAlt"
        @click="closeViewer"
      >
        <button type="button" class="detail-board-close" aria-label="关闭" @click.stop="closeViewer">
          关闭
        </button>
        <img class="detail-board-viewer-image" :src="imageSrc" :alt="imageAlt" @click.stop />
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.detail-board,
.detail-board-button {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
}

.detail-board-button {
  cursor: zoom-in;
}

.detail-board-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  border: var(--player-border-width) solid var(--color-player-border);
  border-radius: var(--player-radius);
}

.detail-board-viewer {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(16px, 3vw, 40px);
  background: rgba(48, 42, 42, 0.88);
  cursor: zoom-out;
}

.detail-board-viewer-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  cursor: default;
}

.detail-board-close {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px 14px;
  border: 0;
  border-radius: 999px;
  background: #f5f2eb;
  color: #302a2a;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
</style>
