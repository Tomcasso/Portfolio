/**
 * Bilibili 官方外链播放器地址处理。
 * 文档：https://player.bilibili.com/
 *
 * 支持：
 * - BV 号、AV 号
 * - 观看页链接
 * - 官方嵌入地址 player.bilibili.com/player.html
 * - bvid、aid、cid、p 参数
 *
 * 分 P 使用官方参数 p。B 站分享嵌入代码中的 page 仅作为输入兼容。
 */

const PLAYER_BASE = 'https://player.bilibili.com/player.html'
const BVID_PATTERN = /BV[0-9A-Za-z]+/i
const AID_PATTERN = /(?:^|[^\w])(?:av|aid=)(\d+)/i

function readSearchParams(text) {
  try {
    return new URL(text).searchParams
  } catch {
    const queryIndex = text.indexOf('?')
    if (queryIndex >= 0) {
      return new URLSearchParams(text.slice(queryIndex + 1))
    }
    return new URLSearchParams()
  }
}

function parsePositiveInt(value) {
  const number = Number.parseInt(value, 10)
  return Number.isFinite(number) && number > 0 ? number : 0
}

export function parseBilibiliVideo(input) {
  const empty = { bvid: '', aid: '', cid: '', p: 1 }

  if (!input) {
    return empty
  }

  const text = String(input).trim()
  const params = readSearchParams(text)
  const bvidMatch = text.match(BVID_PATTERN)
  const aidMatch = text.match(AID_PATTERN)
  const pageValue = params.get('p') || params.get('page')

  return {
    bvid: (params.get('bvid') || (bvidMatch ? bvidMatch[0] : '')).trim(),
    aid: String(params.get('aid') || (aidMatch ? aidMatch[1] : '')).trim(),
    cid: String(params.get('cid') || '').trim(),
    p: parsePositiveInt(pageValue) || 1
  }
}

export function extractBvid(input) {
  return parseBilibiliVideo(input).bvid
}

export function extractPage(input) {
  return parseBilibiliVideo(input).p
}

export function isWeChatBrowser(userAgent = '') {
  const ua = userAgent || (typeof navigator !== 'undefined' ? navigator.userAgent : '')
  return /MicroMessenger/i.test(ua)
}

export function buildBilibiliPlayerUrl(input, options = {}) {
  const video = parseBilibiliVideo(input)

  if (!video.bvid && !video.aid) {
    return ''
  }

  const params = new URLSearchParams()

  // 与 B 站分享嵌入代码保持一致，标记为站外播放
  params.set('isOutside', 'true')

  if (video.bvid) {
    params.set('bvid', video.bvid)
  }

  if (video.aid) {
    params.set('aid', video.aid)
  }

  if (video.cid) {
    params.set('cid', video.cid)
  }

  params.set('p', String(video.p))
  params.set('autoplay', options.autoplay ? '1' : '0')
  params.set('danmaku', options.danmaku ? '1' : '0')
  params.set('poster', '1')

  return `${PLAYER_BASE}?${params.toString()}`
}

export function buildBilibiliWatchUrl(input) {
  const video = parseBilibiliVideo(input)

  if (video.bvid) {
    return video.p > 1
      ? `https://www.bilibili.com/video/${video.bvid}?p=${video.p}`
      : `https://www.bilibili.com/video/${video.bvid}/`
  }

  if (video.aid) {
    return video.p > 1
      ? `https://www.bilibili.com/video/av${video.aid}?p=${video.p}`
      : `https://www.bilibili.com/video/av${video.aid}/`
  }

  return ''
}
