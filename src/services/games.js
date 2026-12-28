import { resolvePublicPath } from '../utils/assetPath.js'

/**
 * 作品数据读取层。
 * 页面不要直接 fetch JSON / Markdown，统一走这里，方便以后改成后端 API。
 */

let gamesCache = null
let gamesRequest = null
const contentCache = new Map()

function normalizeGame(raw) {
  if (!raw || typeof raw !== 'object') {
    return null
  }

  const id = String(raw.id || '').trim()
  if (!id) {
    return null
  }

  return {
    id,
    order: Number.isFinite(Number(raw.order)) ? Number(raw.order) : 0,
    title: raw.title ? String(raw.title) : '',
    cover: raw.cover ? String(raw.cover) : '',
    coverPosition: raw.coverPosition ? String(raw.coverPosition) : 'center',
    summary: raw.summary ? String(raw.summary) : '',
    tags: Array.isArray(raw.tags) ? raw.tags.map((tag) => String(tag)) : [],
    videoUrl: raw.videoUrl ? String(raw.videoUrl) : '',
    detailImage: raw.detailImage ? String(raw.detailImage) : '',
    contentFile: raw.contentFile ? String(raw.contentFile) : '',
    visible: raw.visible !== false,
    // 未标注分区的现有作品，默认归入「游戏策划与 AI 制作」
    section: raw.section ? String(raw.section) : 'design'
  }
}

async function requestJson(path) {
  const response = await fetch(resolvePublicPath(path), {
    cache: 'no-cache'
  })

  if (!response.ok) {
    throw new Error(`无法读取 ${path}`)
  }

  return response.json()
}

async function requestText(path) {
  const response = await fetch(resolvePublicPath(path), {
    cache: 'no-cache'
  })

  if (!response.ok) {
    throw new Error(`无法读取 ${path}`)
  }

  return response.text()
}

async function requestJsonOptional(path) {
  try {
    const data = await requestJson(path)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export async function getGames() {
  if (gamesCache) {
    return gamesCache
  }

  if (gamesRequest) {
    return gamesRequest
  }

  gamesRequest = Promise.all([
    requestJson('data/games.json'),
    requestJsonOptional('data/games-dev.json'),
    requestJsonOptional('data/games-other.json')
  ])
    .then(([mainData, devData, otherData]) => {
      const list = [
        ...(Array.isArray(mainData) ? mainData : []),
        ...devData,
        ...otherData
      ]
      gamesCache = list
        .map(normalizeGame)
        .filter(Boolean)
        .sort((a, b) => a.order - b.order)
      return gamesCache
    })
    .catch((error) => {
      gamesRequest = null
      throw error
    })

  return gamesRequest
}

export function getCachedVisibleGames() {
  if (!gamesCache) {
    return null
  }

  return gamesCache.filter((game) => game.visible)
}

export async function getVisibleGames() {
  const games = await getGames()
  return games.filter((game) => game.visible)
}

export async function getGameById(id) {
  if (!id) {
    return null
  }

  const games = await getGames()
  return games.find((game) => game.id === String(id)) || null
}

export async function getGameContent(contentFile) {
  if (!contentFile) {
    return ''
  }

  if (contentCache.has(contentFile)) {
    return contentCache.get(contentFile)
  }

  try {
    const text = await requestText(contentFile)
    contentCache.set(contentFile, text)
    return text
  } catch {
    // 单个介绍文件缺失时不影响其他作品访问
    return ''
  }
}
