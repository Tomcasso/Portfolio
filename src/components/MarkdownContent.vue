<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import { resolvePublicPath } from '../utils/assetPath.js'

const props = defineProps({
  source: {
    type: String,
    default: ''
  }
})

const markdown = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: false
})

function rewriteAssetUrl(url) {
  if (!url) {
    return url
  }

  if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:') || url.startsWith('mailto:') || url.startsWith('#')) {
    return url
  }

  return resolvePublicPath(url)
}

const defaultImageRenderer = markdown.renderer.rules.image
markdown.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const srcIndex = token.attrIndex('src')

  if (srcIndex >= 0) {
    token.attrs[srcIndex][1] = rewriteAssetUrl(token.attrs[srcIndex][1])
  }

  if (defaultImageRenderer) {
    return defaultImageRenderer(tokens, idx, options, env, self)
  }

  return self.renderToken(tokens, idx, options)
}

const defaultLinkOpen = markdown.renderer.rules.link_open || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
markdown.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const hrefIndex = token.attrIndex('href')

  if (hrefIndex >= 0) {
    const href = token.attrs[hrefIndex][1]
    token.attrs[hrefIndex][1] = rewriteAssetUrl(href)

    if (/^https?:\/\//i.test(href)) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
    }
  }

  return defaultLinkOpen(tokens, idx, options, env, self)
}

function stripHtmlComments(source) {
  // Markdown 注释只给维护者看，不渲染到网页上
  return String(source || '').replace(/<!--[\s\S]*?-->/g, '')
}

const html = computed(() => markdown.render(stripHtmlComments(props.source)))
</script>

<template>
  <article class="markdown-body" v-html="html"></article>
</template>
