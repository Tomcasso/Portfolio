/**
 * Bilibili 视频地址处理。
 * 支持完整观看页链接、播放器链接，以及直接传入 BV 号。
 */

const BVID_PATTERN = /BV[0-9A-Za-z]+/i

export function extractBvid(input) {
  if (!input) {
    return ''
  }

  const text = String(input).trim()
  const matched = text.match(BVID_PATTERN)
  return matched ? matched[0] : ''
}

export function extractPage(input) {
  if (!input) {
    return 1
  }

  const text = String(input).trim()

  try {
    const url = new URL(text)
    const pageValue = url.searchParams.get('p') || url.searchParams.get('page')
    const pageNumber = Number.parseInt(pageValue, 10)
    return Number.isFinite(pageNumber) && pageNumber > 0 ? pageNumber : 1
  } catch {
    const matched = text.match(/[?&](?:p|page)=(\d+)/i)
    const pageNumber = matched ? Number.parseInt(matched[1], 10) : 1
    return Number.isFinite(pageNumber) && pageNumber > 0 ? pageNumber : 1
  }
}

export function buildBilibiliPlayerUrl(input, options = {}) {
  const bvid = extractBvid(input)

  if (!bvid) {
    return ''
  }

  const page = extractPage(input)
  const autoplay = options.autoplay ? 1 : 0
  const danmaku = options.danmaku ? 1 : 0

  return `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&page=${page}&autoplay=${autoplay}&danmaku=${danmaku}`
}

export function buildBilibiliWatchUrl(input) {
  const bvid = extractBvid(input)
  if (!bvid) {
    return ''
  }

  const page = extractPage(input)
  return page > 1
    ? `https://www.bilibili.com/video/${bvid}?p=${page}`
    : `https://www.bilibili.com/video/${bvid}/`
}
